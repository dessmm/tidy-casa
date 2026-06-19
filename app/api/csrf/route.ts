import { NextResponse } from "next/server";
import { generateCsrfToken } from "@/lib/csrf";

/**
 * GET /api/csrf
 * Generates a signed CSRF token, sets it as an httpOnly cookie,
 * and returns the token value for the client to embed in forms.
 */
export async function GET() {
  try {
    const token = await generateCsrfToken();
    return NextResponse.json({ csrfToken: token });
  } catch (error) {
    console.error("[CSRF] Token generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate security token" },
      { status: 500 }
    );
  }
}
