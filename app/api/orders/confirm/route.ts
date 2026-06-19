import { NextRequest, NextResponse } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId || sessionId.length < 10 || !/^[a-zA-Z0-9_\\-]+$/.test(sessionId)) {
    return NextResponse.json({ error: "Invalid session ID format" }, { status: 400 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  const rateLimitResult = checkRateLimit(
    `order_confirm:${ip}`,
    RATE_LIMITS.products ?? { windowMs: 60 * 1000, max: 20 }
  );

  if (!rateLimitResult.success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const supabase = createServiceRoleClient();

  // Query order by stripe_session_id (parameterized)
  const { data: order, error } = await supabase
    .from("orders")
    .select(
      "id, customer_name, customer_email, items, subtotal, shipping_fee, total, status, shipping_address, shipping_method, created_at"
    )
    .eq("stripe_session_id", sessionId)
    .single();

  if (error || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order });
}
