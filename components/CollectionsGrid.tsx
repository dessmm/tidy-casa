"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const collections = [
  {
    title: "The Kitchen Edit",
    desc: "Maximize pantry space & countertops",
    image: "https://images.unsplash.com/photo-1590311825124-73ec5233bc0b?w=500&auto=format&fit=crop&q=80",
    link: "/shop?category=Kitchen+Organizers",
  },
  {
    title: "Closet Makeover",
    desc: "Bespoke wardrobe storage options",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500&auto=format&fit=crop&q=80",
    link: "/shop?category=Closet+%26+Wardrobe",
  },
  {
    title: "Smart Workspaces",
    desc: "De-clutter desk and cable setups",
    image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=500&auto=format&fit=crop&q=80",
    link: "/shop?category=Desk+%26+Cable+Management",
  },
];

export default function CollectionsGrid() {
  return (
    <section id="collections" className="section-padding bg-white scroll-mt-24">
      <div className="container-narrow">
        <ScrollReveal direction="up">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-block bg-[#87A878]/10 text-[#6a9160] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-3">
                Curated Series
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
                Shop Our Collections
              </h2>
              <p className="text-gray-500 mt-2">
                Handcrafted ranges to fit every aesthetic and storage requirement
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((col, index) => (
            <ScrollReveal
              key={col.title}
              direction="up"
              delay={index * 0.1}
              className="group relative h-[420px] rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition-all"
            >
              <Image
                src={col.image}
                alt={col.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent group-hover:via-black/40 transition-colors" />

              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  {col.title}
                </h3>
                <p className="text-white/80 text-sm mb-6 leading-relaxed">
                  {col.desc}
                </p>
                <Link
                  href={col.link}
                  className="inline-flex items-center gap-2 bg-[#87A878] text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#6a9160] transition-colors self-start"
                >
                  Explore Collection
                  <svg
                    width="14"
                    height="14"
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
          ))}
        </div>
      </div>
    </section>
  );
}
