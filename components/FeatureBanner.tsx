"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function FeatureBanner() {
  return (
    <section className="bg-[#87A878] text-white overflow-hidden py-16 lg:py-0">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 items-center">
        {/* Left Side: Image */}
        <div className="relative w-full h-[320px] sm:h-[450px] lg:h-[600px]">
          <Image
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1000&auto=format&fit=crop&q=80"
            alt="Neat shelves home organization"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Right Side: Content */}
        <div className="px-6 py-12 sm:px-12 lg:px-20">
          <ScrollReveal direction="left" delay={0.1}>
            <span className="inline-block bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
              Serene Living
            </span>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2}>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Transform Every Room
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.3}>
            <p className="text-white/95 text-base sm:text-lg leading-relaxed mb-6">
              A clean space leads to a clear mind. Our premium organizer systems help you eliminate clutter, declutter your surfaces, and establish functional routines that stick.
            </p>
            <p className="text-white/80 text-sm leading-relaxed mb-8">
              Crafted from high-grade durable plastics, premium natural bamboo, and reinforced metals, our products are as long-lasting as they are beautiful.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.4}>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-[#87A878] transition-all shadow-sm"
            >
              Shop Now 🛍️
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
