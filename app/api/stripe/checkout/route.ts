import { NextRequest, NextResponse } from "next/server";
import { checkoutSchema } from "@/lib/validations";
import { validateCsrfToken } from "@/lib/csrf";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/sanitize";
import { createServiceRoleClient } from "@/lib/supabase";
import { stripe } from "@/lib/stripe";
import { z } from "zod";

// Extend the basic checkout schema to include items and shipping rate
const checkoutBodySchema = checkoutSchema.extend({
  items: z.array(
    z.object({
      productId: z.string().uuid(),
      slug: z.string(),
      quantity: z.number().int().min(1).max(99),
      image: z.string().url().optional().nullable(),
    })
  ),
  shippingRate: z.object({
    id: z.string(),
    service: z.string(),
    carrier: z.string(),
    rate: z.string(),
    delivery_days: z.number().optional().nullable(),
  }),
  csrfToken: z.string(),
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  
  const rateLimitResult = checkRateLimit(`checkout:${ip}`, RATE_LIMITS.checkout);
  if (!rateLimitResult.success) {
    return NextResponse.json(
      { error: "Too many checkout attempts. Please wait a moment." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // ── CSRF Validation ──────────────────────────────────────────────────────
  const csrfResult = await validateCsrfToken(
    request,
    (body as Record<string, string>)?.csrfToken
  );
  if (!csrfResult.valid) {
    return NextResponse.json(
      { error: "Security validation failed. Please refresh and try again." },
      { status: 403 }
    );
  }

  // ── Zod Validation ───────────────────────────────────────────────────────
  const parsed = checkoutBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const {
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    shippingRate,
    items,
  } = parsed.data;

  // ── Sanitize ─────────────────────────────────────────────────────────────
  const bodyRecord = body as Record<string, unknown>;
  const sanitized = {
    customerName: sanitizeText(customerName),
    customerEmail: sanitizeText(customerEmail),
    customerPhone: customerPhone ? sanitizeText(customerPhone) : null,
    shippingAddress: {
      line1:   sanitizeText(shippingAddress.line1),
      line2:   shippingAddress.line2 ? sanitizeText(shippingAddress.line2) : "",
      city:    sanitizeText(shippingAddress.city),
      state:   sanitizeText(shippingAddress.state),
      zipCode: sanitizeText(shippingAddress.zipCode),
      country: sanitizeText(shippingAddress.country),
    },
    notes: typeof bodyRecord.notes === "string" ? sanitizeText(bodyRecord.notes) : null,
  };

  const supabase = createServiceRoleClient();
  const slugs = items.map((i) => i.slug).filter(Boolean);

  // Fetch products from DB to verify price and stock
  const { data: dbProducts, error: productError } = await supabase
    .from("products")
    .select("id, slug, name, price, supplier_price, stock")
    .in("slug", slugs);

  if (productError || !dbProducts) {
    return NextResponse.json({ error: "Failed to verify products" }, { status: 500 });
  }

  const productMap = new Map(dbProducts.map((p) => [p.slug, p]));
  let subtotal = 0;
  let totalSupplierCost = 0;
  const verifiedItems = [];

  for (const item of items) {
    const dbProduct = productMap.get(item.slug);

    if (!dbProduct) {
      return NextResponse.json(
        { error: `Product "${item.slug}" not found` },
        { status: 400 }
      );
    }

    const quantity = Math.max(1, Math.min(99, Number(item.quantity) || 1));

    if (dbProduct.stock < quantity) {
      return NextResponse.json(
        { error: `Insufficient stock for "${dbProduct.name}"` },
        { status: 400 }
      );
    }

    subtotal += dbProduct.price * quantity;
    totalSupplierCost += dbProduct.supplier_price * quantity;

    verifiedItems.push({
      productId: dbProduct.id,
      slug: dbProduct.slug,
      name: dbProduct.name,
      price: dbProduct.price,
      quantity,
      image: item.image ?? null,
    });
  }

  const shippingFee = Number(shippingRate.rate);
  const total = subtotal + shippingFee;
  const profit = total - totalSupplierCost - shippingFee;

  // ── Create Cart Record in Supabase for Abandonment Tracking ──────────────
  const { data: cart, error: cartError } = await supabase
    .from("carts")
    .insert({
      email: sanitized.customerEmail,
      items: verifiedItems,
      status: "active",
    })
    .select("id")
    .single();

  if (cartError || !cart) {
    console.error("[Checkout API] Cart creation failed:", cartError?.message);
    return NextResponse.json({ error: "Failed to initialize cart session" }, { status: 500 });
  }

  // ── Create Order Record in Supabase (Pending state) ─────────────────────
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      customer_name: sanitized.customerName,
      customer_email: sanitized.customerEmail,
      customer_phone: sanitized.customerPhone,
      items: verifiedItems,
      subtotal,
      shipping_fee: shippingFee,
      total,
      status: "pending",
      payment_method: "stripe",
      shipping_address: sanitized.shippingAddress,
      shipping_method: `${shippingRate.carrier} - ${shippingRate.service}`,
      supplier_cost: totalSupplierCost,
      profit,
      notes: sanitized.notes,
    })
    .select("id")
    .single();

  if (orderError || !order) {
    console.error("[Checkout API] Order creation failed:", orderError?.message);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }

  // ── Initiate Stripe Checkout Session ──────────────────────────────────────
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

    const stripeLineItems = verifiedItems.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.round(item.price * 100), // Stripe accepts cents/centavos
      },
      quantity: item.quantity,
    }));

    // Append shipping fee as a custom line item
    stripeLineItems.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: `Shipping (${shippingRate.carrier} - ${shippingRate.service})`,
          images: [],
        },
        unit_amount: Math.round(shippingFee * 100),
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: stripeLineItems,
      mode: "payment",
      customer_email: sanitized.customerEmail,
      success_url: `${siteUrl}/order-confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cart`,
      metadata: {
        order_id: order.id,
        cart_id: cart.id,
      },
    });

    // Update order with the stripe session ID
    await supabase
      .from("orders")
      .update({ stripe_session_id: session.id })
      .eq("id", order.id);

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });
  } catch (stripeErr) {
    const error = stripeErr as Error;
    console.error("[Checkout API] Stripe Session creation failed:", error);
    return NextResponse.json(
      { error: `Stripe initiation failed: ${error.message}` },
      { status: 500 }
    );
  }
}
