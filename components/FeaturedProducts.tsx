"use client";

import Link from "next/link";
import { Product } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";

type FeaturedProductsProps = {
  products: Product[];
};

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="section-padding bg-[#F5F0E8]/30">
      <div className="container-narrow">
        <ScrollReveal direction="up">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-block bg-[#87A878]/10 text-[#6a9160] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-3">
                Top Rated
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
                Best Sellers
              </h2>
              <p className="text-gray-500 mt-2">
                Our most loved home organization picks
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-[#87A878] font-bold hover:text-[#6a9160] transition-colors"
            >
              View All
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product: Product, index: number) => (
              <ScrollReveal
                key={product.id}
                direction="up"
                delay={index * 0.1}
              >
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-4">🏠</div>
            <p>Products coming soon! Check back later.</p>
          </div>
        )}
      </div>
    </section>
  );
}
