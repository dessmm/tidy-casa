import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/supabase";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const {
    slug,
    name,
    price,
    compare_at_price,
    category,
    images,
    stock,
  } = product;

  const primaryImage = images?.[0] ?? "https://placehold.co/400x400/f5f0e8/87a878?text=TIDY+CASA";
  const discountPercent =
    compare_at_price && compare_at_price > price
      ? Math.round(((compare_at_price - price) / compare_at_price) * 100)
      : null;

  const isLowStock = stock > 0 && stock <= 5;
  const isOutOfStock = stock === 0;

  return (
    <article
      className="product-card bg-white rounded-2xl overflow-hidden shadow-card group"
      aria-label={name}
    >
      <Link
        href={`/shop/${slug}`}
        className="block relative aspect-square overflow-hidden bg-beige-100"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={primaryImage}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="product-image object-cover"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discountPercent && (
            <span className="badge bg-sage-400 text-white text-xs">
              −{discountPercent}%
            </span>
          )}
          {isOutOfStock && (
            <span className="badge bg-gray-800 text-white text-xs">
              Sold Out
            </span>
          )}
          {isLowStock && !isOutOfStock && (
            <span className="badge bg-amber-500 text-white text-xs">
              Low Stock
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        {/* Category */}
        <p className="text-xs text-sage-600 font-medium uppercase tracking-wide mb-1.5">
          {category}
        </p>

        {/* Product Name */}
        <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-3 line-clamp-2">
          <Link
            href={`/shop/${slug}`}
            className="hover:text-sage-600 transition-colors focus-visible:underline"
          >
            {name}
          </Link>
        </h3>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-gray-900">
              ${price.toFixed(2)}
            </span>
            {compare_at_price && compare_at_price > price && (
              <span className="text-xs text-gray-400 line-through">
                ${compare_at_price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Quick Shop Button */}
          <Link
            href={`/shop/${slug}`}
            className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all ${
              isOutOfStock
                ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                : "bg-sage-50 text-sage-600 hover:bg-sage-400 hover:text-white"
            }`}
            aria-label={`View ${name}`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

// ─── Skeleton Variant ─────────────────────────────────────────────────────────

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-card">
      <div className="skeleton aspect-square" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-3 w-24 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="flex justify-between items-center">
          <div className="skeleton h-5 w-20 rounded" />
          <div className="skeleton w-9 h-9 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
