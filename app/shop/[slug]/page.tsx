import type { Metadata } from "next";
import { getPublicSupabaseClient } from "@/lib/supabase";
import ProductPageClient from "./ProductPageClient";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const supabase = getPublicSupabaseClient();

  const { data: product } = await supabase
    .from("products")
    .select("name, description, images, price, category")
    .eq("slug", slug)
    .single();

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.ph";
  const description = product.description.slice(0, 160);

  return {
    title: `${product.name} | TIDY CASA`,
    description,
    openGraph: {
      title: product.name,
      description,
      url: `${siteUrl}/shop/${slug}`,
      images: product.images?.[0]
        ? [{ url: product.images[0], width: 800, height: 800, alt: product.name }]
        : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: product.images?.[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = params;
  return <ProductPageClient slug={slug} />;
}
