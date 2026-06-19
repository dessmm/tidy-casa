import { NextRequest, NextResponse } from "next/server";
import { subscribeSchema } from "@/lib/validations";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/sanitize";
import { createServiceRoleClient } from "@/lib/supabase";
import { addSubscriberToBrevo, sendWelcomeEmail } from "@/lib/brevo";

/**
 * POST /api/subscribe
 * Email opt-in endpoint with rate limiting, Zod validation,
 * Brevo integration, and Supabase deduplication.
 */
export async function POST(request: NextRequest) {
  // ── Rate Limiting ────────────────────────────────────────────────────────
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  const rateLimitResult = checkRateLimit(
    `subscribe:${ip}`,
    RATE_LIMITS.subscribe
  );

  if (!rateLimitResult.success) {
    return NextResponse.json(
      { error: "Too many subscription attempts. Please try again later." },
      { status: 429, headers: rateLimitResult.headers }
    );
  }

  // ── Parse Body ───────────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // ── Zod Validation ───────────────────────────────────────────────────────
  const parsed = subscribeSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { email, name } = parsed.data;
  const sanitizedEmail = sanitizeText(email);
  const sanitizedName = name ? sanitizeText(name) : undefined;

  // ── Supabase: Check for existing subscriber & insert ────────────────────
  try {
    const supabase = createServiceRoleClient();

    const { data: existing } = await supabase
      .from("subscribers")
      .select("id, confirmed")
      .eq("email", sanitizedEmail)
      .maybeSingle();

    if (existing?.confirmed) {
      // Already subscribed — return success silently (don't reveal DB state)
      return NextResponse.json(
        {
          success: true,
          message:
            "You're already subscribed! Check your inbox for your free PDF.",
        },
        { status: 200 }
      );
    }

    if (!existing) {
      const { error: insertError } = await supabase
        .from("subscribers")
        .insert({
          email: sanitizedEmail,
          name: sanitizedName ?? null,
          confirmed: true,
          source: "website",
        });

      if (insertError) {
        // Handle race condition duplicates gracefully
        if (!insertError.message.includes("duplicate")) {
          console.error("[Subscribe API] DB insert error:", insertError.message);
          return NextResponse.json(
            { error: "Subscription failed. Please try again." },
            { status: 500 }
          );
        }
      }
    } else {
      // Update existing unconfirmed subscriber
      await supabase
        .from("subscribers")
        .update({ confirmed: true, name: sanitizedName ?? null })
        .eq("email", sanitizedEmail);
    }

    // ── Brevo: Add to list + Send Welcome Email ────────────────────────────
    // Run both in parallel — don't block on email failure
    const [brevoResult, emailResult] = await Promise.allSettled([
      addSubscriberToBrevo(sanitizedEmail, sanitizedName),
      sendWelcomeEmail(sanitizedEmail, sanitizedName),
    ]);

    if (brevoResult.status === "rejected") {
      console.error("[Subscribe API] Brevo add failed:", brevoResult.reason);
    }
    if (emailResult.status === "rejected") {
      console.error("[Subscribe API] Welcome email failed:", emailResult.reason);
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Welcome to TIDY CASA! Your free PDF has been sent to your inbox.",
      },
      { status: 200, headers: rateLimitResult.headers }
    );
  } catch (err) {
    console.error("[Subscribe API] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
