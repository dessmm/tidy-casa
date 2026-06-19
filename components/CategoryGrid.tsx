"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const categories = [
  {
    name: "Storage & Bins",
    slug: "Storage+%26+Bins",
    image: "https://images.unsplash.com/photo-1595079676601-f1adf5be5dee?w=500&auto=format&fit=crop&q=80",
    itemCount: "12 Products",
  },
  {
    name: "Kitchen Organizers",
    slug: "Kitchen+Organizers",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&auto=format&fit=crop&q=80",
    itemCount: "8 Products",
  },
  {
    name: "Closet & Wardrobe",
    slug: "Closet+%26+Wardrobe",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&auto=format&fit=crop&q=80",
    itemCount: "10 Products",
  },
  {
    name: "Desk & Workspace",
    slug: "Desk+%26+Cable+Management",
    image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=500&auto=format&fit=crop&q=80",
    itemCount: "6 Products",
  },
];

export default function CategoryGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="container-narrow">
        <ScrollReveal direction="up" className="text-center mb-12">
          <span className="inline-block bg-[#87A878]/10 text-[#6a9160] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-3">
            Shop by Space
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
            Browse Our Collections
          </h2>
          <p className="text-gray-500 mt-2 max-w-md mx-auto">
            Find the perfect storage and containment solutions tailored to every room.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <ScrollReveal
              key={cat.name}
              direction="up"
              delay={index * 0.1}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent group-hover:via-black/45 transition-colors duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">
                  {cat.itemCount}
                </span>
                <h3 className="font-display text-xl font-bold text-white mb-4">
                  {cat.name}
                </h3>
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="inline-flex items-center gap-1.5 text-white text-xs font-bold uppercase tracking-wider group-hover:underline underline-offset-4"
                >
                  Shop Now
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                    className="transform group-hover:translate-x-1 transition-transform"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
