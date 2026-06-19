/**
 * In-memory sliding window rate limiter for Next.js API routes.
 * 
 * NOTE: This is suitable for Vercel serverless functions with a single
 * instance. For high-traffic production, upgrade to Redis-backed rate
 * limiting (e.g., Upstash Redis with @upstash/ratelimit).
 */

type RateLimitEntry = {
  count: number;
  windowStart: number;
};

// In-memory store: Map<ip:route, RateLimitEntry>
const store = new Map<string, RateLimitEntry>();

// Clean up stale entries every 5 minutes to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  Array.from(store.entries()).forEach(([key, entry]) => {
    if (now - entry.windowStart > 5 * 60 * 1000) {
      store.delete(key);
    }
  });
}, 5 * 60 * 1000);

type RateLimitConfig = {
  /** Maximum number of requests allowed in the window */
  limit: number;
  /** Window duration in milliseconds */
  windowMs: number;
};

type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: number;
  headers: Record<string, string>;
};

/**
 * Check rate limit for a given identifier (usually IP + route).
 * Returns success: false if the limit has been exceeded.
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = { limit: 10, windowMs: 60_000 }
): RateLimitResult {
  const now = Date.now();
  const key = identifier;
  const existing = store.get(key);

  if (!existing || now - existing.windowStart >= config.windowMs) {
    // New window
    store.set(key, { count: 1, windowStart: now });
    const resetAt = now + config.windowMs;
    return {
      success: true,
      remaining: config.limit - 1,
      resetAt,
      headers: buildHeaders(config.limit - 1, config.limit, resetAt),
    };
  }

  const newCount = existing.count + 1;
  const resetAt = existing.windowStart + config.windowMs;

  if (newCount > config.limit) {
    return {
      success: false,
      remaining: 0,
      resetAt,
      headers: buildHeaders(0, config.limit, resetAt),
    };
  }

  store.set(key, { count: newCount, windowStart: existing.windowStart });
  return {
    success: true,
    remaining: config.limit - newCount,
    resetAt,
    headers: buildHeaders(config.limit - newCount, config.limit, resetAt),
  };
}

function buildHeaders(
  remaining: number,
  limit: number,
  resetAt: number
): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(limit),
    "X-RateLimit-Remaining": String(Math.max(0, remaining)),
    "X-RateLimit-Reset": String(Math.ceil(resetAt / 1000)),
    "Retry-After": String(Math.ceil((resetAt - Date.now()) / 1000)),
  };
}

// ─── Route-specific configurations ──────────────────────────────────────────

export const RATE_LIMITS = {
  contact: { limit: 5, windowMs: 60_000 },       // 5 per minute
  subscribe: { limit: 3, windowMs: 60_000 },     // 3 per minute
  products: { limit: 60, windowMs: 60_000 },     // 60 per minute (generous for browsing)
  checkout: { limit: 10, windowMs: 60_000 },     // 10 per minute
} as const;
