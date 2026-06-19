import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { validateCsrfToken } from "@/lib/csrf";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";
import { sanitizeText } from "@/lib/sanitize";
import { createServiceRoleClient } from "@/lib/supabase";

/**
 * POST /api/contact
 * Accepts a contact form submission with CSRF validation,
 * rate limiting, Zod validation, XSS sanitization, and DB storage.
 */
export async function POST(request: NextRequest) {
  // ── Rate Limiting ────────────────────────────────────────────────────────
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  const rateLimitResult = checkRateLimit(`contact:${ip}`, RATE_LIMITS.contact);

  if (!rateLimitResult.success) {
    return NextResponse.json(
      {
        error:
          "Too many requests. Please wait a moment before submitting again.",
      },
      {
        status: 429,
        headers: rateLimitResult.headers,
      }
    );
  }

  // ── Parse Body ───────────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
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
  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, message } = parsed.data;

  // ── XSS Sanitization ─────────────────────────────────────────────────────
  const sanitizedName = sanitizeText(name);
  const sanitizedEmail = sanitizeText(email);
  const sanitizedMessage = sanitizeText(message);

  // ── Database Insert (parameterized via Supabase) ─────────────────────────
  try {
    const supabase = createServiceRoleClient();

    const { error: dbError } = await supabase.from("contact_messages").insert({
      name: sanitizedName,
      email: sanitizedEmail,
      message: sanitizedMessage,
      ip_address: ip !== "unknown" ? ip : null,
    });

    if (dbError) {
      console.error("[Contact API] Database error:", dbError.message);
      return NextResponse.json(
        { error: "Failed to save your message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Your message has been received. We'll get back to you within 24 hours!" },
      {
        status: 200,
        headers: rateLimitResult.headers,
      }
    );
  } catch (err) {
    console.error("[Contact API] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
