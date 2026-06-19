"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
// SKELETON LOADER
import ProductCardSkeleton from "@/components/skeletons/ProductCardSkeleton";
// SCROLL ANIMATION
import ScrollReveal from "@/components/ScrollReveal";
import { getStaggerDelay } from "@/lib/stagger";
import { Product } from "@/lib/supabase";

const CATEGORIES = [
  "Storage & Bins",
  "Kitchen Organizers",
  "Closet & Wardrobe",
  "Desk & Cable Management",
] as const;

const SORT_OPTIONS = [
  { value: "newest",     label: "Newest First"   },
  { value: "price_asc",  label: "Price: Low–High" },
  { value: "price_desc", label: "Price: High–Low" },
] as const;

type SortOption = "newest" | "price_asc" | "price_desc";

type ProductsResponse = {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [searchInput, setSearchInput] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [sort, setSort] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) ?? "newest"
  );
  const [page, setPage] = useState(1);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (search) params.set("search", search);
      params.set("sort", sort);
      params.set("page", String(page));
      params.set("limit", "12");

      const response = await fetch(`/api/products?${params}`);
      const data: ProductsResponse = await response.json();

      setProducts(data.products ?? []);
      setPagination(data.pagination ?? { page: 1, total: 0, totalPages: 1 });
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleCategoryChange = (cat: string) => {
    setCategory(cat === category ? "" : cat);
    setPage(1);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === category) {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.push(`/shop?${params}`, { scroll: false });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* ── Sidebar Filters ─────────────────────────────────────────────── */}
      <aside className="lg:w-56 flex-shrink-0" aria-label="Product filters">
        <div className="sticky top-20 space-y-6">
          {/* Category Filter */}
          <div>
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
              Category
            </h2>
            {/* SCROLL ANIMATION */}
            <ScrollReveal direction="up" delay={0.1}>
              <ul className="space-y-1" role="list">
                <li>
                  <button
                    onClick={() => handleCategoryChange("")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      !category
                        ? "bg-sage-50 text-sage-700 border border-sage-200"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                    aria-pressed={!category}
                  >
                    All Products
                  </button>
                </li>
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => handleCategoryChange(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        category === cat
                          ? "bg-sage-50 text-sage-700 border border-sage-200"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                      aria-pressed={category === cat}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </aside>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0">
        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <input
              type="search"
              id="shop-search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products..."
              className="form-input pl-10"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </div>

          <div>
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortOption);
                setPage(1);
              }}
              className="form-input bg-white pr-10"
            >
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-5">
          {loading
            ? "Loading..."
            : `${pagination.total} product${pagination.total !== 1 ? "s" : ""}${category ? ` in "${category}"` : ""}${search ? ` for "${search}"` : ""}`}
        </p>

        {/* Product Grid */}
        {/* SKELETON LOADER */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filter to find what you&apos;re looking for.
            </p>
            <button
              onClick={() => {
                setCategory("");
                setSearchInput("");
                setSearch("");
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product: Product, index: number) => (
                /* SCROLL ANIMATION */
                <ScrollReveal
                  key={product.id}
                  direction="up"
                  delay={getStaggerDelay(index % 12)}
                >
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <nav
                className="mt-10 flex items-center justify-center gap-2"
                aria-label="Product pagination"
              >
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-ghost disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  ← Previous
                </button>

                <span className="text-sm text-gray-600 px-4">
                  Page {page} of {pagination.totalPages}
                </span>

                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={page === pagination.totalPages}
                  className="btn-ghost disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <>
      {/* SCROLL ANIMATION */}
      <ScrollReveal direction="up">
        <div className="bg-beige-200 pt-24 pb-10">
          <div className="container-narrow">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              Shop
            </h1>
            <p className="text-gray-500 text-lg">
              Browse our full collection of home organization products
            </p>
          </div>
        </div>
      </ScrollReveal>

      <div className="container-narrow py-10">
        {/* SKELETON LOADER */}
        <Suspense fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        }>
          <ShopContent />
        </Suspense>
      </div>
    </>
  );
}
