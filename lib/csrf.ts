import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const CSRF_COOKIE_NAME = "tidy-casa-csrf";
const CSRF_HEADER_NAME = "x-csrf-token";
const CSRF_EXPIRY_SECONDS = 60 * 60; // 1 hour

function getSecret(): Uint8Array {
  const secret = process.env.CSRF_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "CSRF_SECRET environment variable must be set and at least 32 characters long."
    );
  }
  return new TextEncoder().encode(secret);
}

/**
 * Generate a signed CSRF token (JWT) and set it as an httpOnly cookie.
 * Call this in the GET /api/csrf route.
 */
export async function generateCsrfToken(): Promise<string> {
  const secret = getSecret();
  const token = await new SignJWT({ purpose: "csrf" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${CSRF_EXPIRY_SECONDS}s`)
    .setJti(crypto.randomUUID())
    .sign(secret);

  const cookieStore = await cookies();
  cookieStore.set(CSRF_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: CSRF_EXPIRY_SECONDS,
  });

  return token;
}

/**
 * Validate the CSRF token from the request.
 * Checks that:
 * 1. The token in the request header or body matches the cookie.
 * 2. The JWT signature is valid and not expired.
 */
export async function validateCsrfToken(
  request: NextRequest,
  tokenFromBody?: string
): Promise<{ valid: boolean; error?: string }> {
  try {
    const secret = getSecret();

    // Get token from header or body
    const headerToken = request.headers.get(CSRF_HEADER_NAME);
    const token = tokenFromBody ?? headerToken;

    if (!token) {
      return { valid: false, error: "Missing CSRF token" };
    }

    // Get token from cookie
    const cookieToken = request.cookies.get(CSRF_COOKIE_NAME)?.value;
    if (!cookieToken) {
      return { valid: false, error: "Missing CSRF cookie" };
    }

    // Both tokens must match
    if (token !== cookieToken) {
      return { valid: false, error: "CSRF token mismatch" };
    }

    // Verify JWT signature and expiry
    await jwtVerify(token, secret);

    return { valid: true };
  } catch {
    return { valid: false, error: "Invalid or expired CSRF token" };
  }
}
