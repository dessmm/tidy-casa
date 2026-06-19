import { NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase-middleware";

// Use Node.js runtime (not Edge) — required for Supabase client
export const runtime = "nodejs";

/**
 * TIDY CASA — Next.js Middleware
 *
 * Responsibilities:
 * 1. Refresh Supabase auth sessions on every request
 * 2. Inject security headers on all responses
 * 3. Block obviously malicious request patterns
 */

// Security headers applied to every response
const SECURITY_HEADERS: Record<string, string> = {
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block common attack paths / scanners
  const blockedPaths = [
    "/wp-admin",
    "/wp-login.php",
    "/.env",
    "/phpinfo",
    "/config.php",
    "/.git",
  ];
  if (blockedPaths.some((p) => pathname.startsWith(p))) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // Refresh Supabase auth session and get response
  const response = await updateSession(request);

  // Apply security headers to every response
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  return response;
}

export const config = {
  matcher: [
    /*
     * Run middleware on all routes EXCEPT:
     * - Static files (_next/static, _next/image, favicon.ico)
     * - Public assets (images, fonts etc.)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
  ],
};
