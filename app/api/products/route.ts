import { NextRequest, NextResponse } from "next/server";
import { productQuerySchema } from "@/lib/validations";
import { createServerSupabaseClient } from "@/lib/supabase";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rateLimit";

/**
 * GET /api/products
 * Returns a paginated, filtered list of products.
 * Supports: category, search, sort (newest|price_asc|price_desc), page, limit
 */
export async function GET(request: NextRequest) {
  // ── Rate Limiting ────────────────────────────────────────────────────────
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rateLimitResult = checkRateLimit(`products:${ip}`, RATE_LIMITS.products);

  if (!rateLimitResult.success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  // ── Parse & Validate Query Params ────────────────────────────────────────
  const { searchParams } = new URL(request.url);
  const rawParams = {
    category: searchParams.get("category") ?? undefined,
    search:   searchParams.get("search") ?? undefined,
    sort:     searchParams.get("sort") ?? undefined,
    page:     searchParams.get("page") ?? undefined,
    limit:    searchParams.get("limit") ?? undefined,
  };

  const parsed = productQuerySchema.safeParse(rawParams);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query parameters", details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { category, search, sort, page, limit } = parsed.data;
  const offset = (page - 1) * limit;

  try {
    const supabase = await createServerSupabaseClient();

    // ── Build Parameterized Query ─────────────────────────────────────────
    let query = supabase
      .from("products")
      .select("*", { count: "exact" });

    // Filter by category (parameterized .eq())
    if (category) {
      query = query.eq("category", category);
    }

    // Full-text search on name + description
    if (search) {
      // Use Supabase's ilike for case-insensitive substring match
      // Parameters are handled safely by the Supabase client
      query = query.or(
        `name.ilike.%${search.replace(/[%_]/g, "\\$&")}%,description.ilike.%${search.replace(/[%_]/g, "\\$&")}%`
      );
    }

    // Sort
    switch (sort) {
      case "price_asc":
        query = query.order("price", { ascending: true });
        break;
      case "price_desc":
        query = query.order("price", { ascending: false });
        break;
      case "newest":
      default:
        query = query.order("created_at", { ascending: false });
        break;
    }

    // Pagination
    query = query.range(offset, offset + limit - 1);

    const { data: products, count, error } = await query;

    if (error) {
      console.error("[Products API] Query error:", error.message);
      return NextResponse.json(
        { error: "Failed to fetch products" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        products: products ?? [],
        pagination: {
          page,
          limit,
          total: count ?? 0,
          totalPages: Math.ceil((count ?? 0) / limit),
        },
      },
      {
        status: 200,
        headers: {
          ...rateLimitResult.headers,
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (err) {
    console.error("[Products API] Unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
