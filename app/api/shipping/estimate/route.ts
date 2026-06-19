import { NextRequest, NextResponse } from "next/server";
import { getShippingRates, ShippingRatesInput } from "@/lib/easypost";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  
  // Use products rate limit as fallback or generic threshold
  const rateLimitResult = checkRateLimit(
    `shipping_estimate:${ip}`,
    RATE_LIMITS.products ?? { windowMs: 60 * 1000, max: 20 }
  );

  if (!rateLimitResult.success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  try {
    const body = await request.json();
    const { address, items } = body;

    if (!address || !address.country || !address.city || !address.zip || !address.state) {
      return NextResponse.json(
        { error: "Invalid address details. State/Province, City, ZIP and Country are required." },
        { status: 400 }
      );
    }

    // Estimate total package weight based on items (default to 16 ounces per item)
    let totalWeightOz = 16;
    if (Array.isArray(items)) {
      totalWeightOz = items.reduce(
        (acc, item) => acc + (Number(item.quantity) || 1) * 16,
        0
      );
    }

    const rates = await getShippingRates(address as ShippingRatesInput, totalWeightOz);
    return NextResponse.json({ rates });
  } catch (error) {
    console.error("[Shipping Estimate API] Error:", error);
    return NextResponse.json(
      { error: "Failed to calculate shipping rates" },
      { status: 500 }
    );
  }
}
