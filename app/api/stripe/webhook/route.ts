import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceRoleClient, OrderItem } from "@/lib/supabase";
import { sendOrderConfirmationEmail } from "@/lib/brevo";
import Stripe from "stripe";

// Disable body parsing by Next.js so we can read the raw request body
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature");

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("[Stripe Webhook] Missing STRIPE_WEBHOOK_SECRET env variable.");
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
  }

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err) {
    const error = err as Error;
    console.error(`[Stripe Webhook] Signature verification failed: ${error.message}`);
    return NextResponse.json({ error: `Webhook Error: ${error.message}` }, { status: 400 });
  }

  // Handle checkout.session.completed event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.order_id;
    const cartId = session.metadata?.cart_id;
    const paymentIntentId = session.payment_intent as string;

    if (!orderId) {
      console.error("[Stripe Webhook] No order_id found in session metadata.");
      return NextResponse.json({ error: "No order metadata found" }, { status: 400 });
    }

    const supabase = createServiceRoleClient();

    // 1. Update order status to paid
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .update({
        status: "paid",
        stripe_payment_intent_id: paymentIntentId,
      })
      .eq("id", orderId)
      .select("*")
      .single();

    if (orderError || !order) {
      console.error(`[Stripe Webhook] Failed to update order status for order ${orderId}:`, orderError?.message);
      return NextResponse.json({ error: "Failed to update order status" }, { status: 500 });
    }

    // 2. Mark cart status as completed
    if (cartId) {
      const { error: cartError } = await supabase
        .from("carts")
        .update({ status: "completed" })
        .eq("id", cartId);

      if (cartError) {
        console.warn(`[Stripe Webhook] Failed to update cart status for cart ${cartId}:`, cartError.message);
      }
    }

    // 3. Decrement stock of purchased products
    if (Array.isArray(order.items)) {
      for (const item of order.items) {
        try {
          const { data: product, error: fetchErr } = await supabase
            .from("products")
            .select("stock")
            .eq("id", item.productId)
            .single();

          if (!fetchErr && product) {
            const newStock = Math.max(0, product.stock - (Number(item.quantity) || 1));
            await supabase
              .from("products")
              .update({ stock: newStock })
              .eq("id", item.productId);
          }
        } catch (stockErr) {
          console.error(`[Stripe Webhook] Stock update error for product ${item.productId}:`, stockErr);
        }
      }
    }

    // 4. Send Brevo confirmation email in English
    try {
      const emailResult = await sendOrderConfirmationEmail(
        order.customer_email,
        order.customer_name,
        order.id,
        Number(order.total),
        order.items as unknown as OrderItem[],
        order.shipping_address as Record<string, string>
      );

      if (!emailResult.success) {
        console.error(`[Stripe Webhook] Brevo confirmation mail send failed: ${emailResult.error}`);
      }
    } catch (emailErr) {
      console.error("[Stripe Webhook] Failed to trigger Brevo email:", emailErr);
    }
  }

  return NextResponse.json({ received: true });
}
