import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase";

type Params = { params: Promise<{ slug: string }> };

/**
 * GET /api/products/[slug]
 * Returns a single product by slug, plus up to 4 related products
 * from the same category.
 */
export async function GET(request: NextRequest, { params }: Params) {
  const { slug } = await params;

  // Validate slug format to prevent injection attempts
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: "Invalid product slug" }, { status: 400 });
  }

  try {
    const supabase = await createServerSupabaseClient();

    // Fetch product by slug (parameterized .eq())
    const { data: product, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error || !product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Fetch related products from the same category (excluding current)
    const { data: related } = await supabase
      .from("products")
      .select("id, slug, name, price, compare_at_price, category, images, stock")
      .eq("category", product.category)
      .neq("slug", slug)
      .limit(4)
      .order("created_at", { ascending: false });

    return NextResponse.json(
      {
        product,
        related: related ?? [],
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (err) {
    console.error("[Product Detail API] Error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
