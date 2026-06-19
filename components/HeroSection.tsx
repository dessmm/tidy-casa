"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-[#F5F0E8] overflow-hidden py-16 lg:py-24">
      {/* Background shapes */}
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-[#87A878] rounded-full opacity-10 blur-3xl translate-x-1/4" aria-hidden="true" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-[#87A878] rounded-full opacity-5 blur-2xl" aria-hidden="true" />

      <div className="container-narrow w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side: Content */}
        <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
          <ScrollReveal direction="up" delay={0.1}>
            <span className="inline-block bg-[#87A878]/15 text-[#6a9160] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
              Premium Home Organization
            </span>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.15] mb-6">
              Organize Your Space.<br />
              <span className="text-[#87A878] relative inline-block">
                Elevate Your Life.
                <span className="absolute bottom-1.5 left-0 w-full h-[6px] bg-[#87A878]/20 rounded-full -z-10" />
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              Discover our curated collection of home organization essentials — designed for modern, minimal living and serene homes.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/shop"
                className="btn-primary text-base py-4 px-8 shadow-md hover:shadow-lg transition-shadow bg-[#87A878] hover:bg-[#6a9160]"
              >
                Shop Now 🛍️
              </Link>
              <Link
                href="#collections"
                className="btn-secondary text-base py-4 px-8 border-[#87A878] text-[#87A878] hover:bg-[#87A878] hover:text-white"
              >
                View Collections
              </Link>
            </div>
          </ScrollReveal>

          {/* Micro social proof */}
          <ScrollReveal direction="up" delay={0.5}>
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-[#87A878]/25 border-2 border-[#F5F0E8] flex items-center justify-center text-xs"
                      aria-hidden="true"
                    >
                      {["👩", "👨", "🧑", "👩"][i - 1]}
                    </div>
                  ))}
                </div>
                <span>5,000+ Happy Customers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {"★★★★★".split("").map((star, i) => (
                    <span key={i} className="text-sm">{star}</span>
                  ))}
                </div>
                <span className="font-semibold text-gray-800">4.9/5 Rating</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Side: Image (Hidden on Mobile) */}
        <ScrollReveal direction="left" delay={0.3} className="hidden lg:block">
          <div className="relative w-full h-[520px] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white/60 bg-white group">
            <Image
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&auto=format&fit=crop&q=80"
              alt="Premium organized cabinet shelf"
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/40 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Featured Style</p>
                <p className="text-sm font-bold text-gray-800">Minimal Kitchen Cabinet Set</p>
              </div>
              <Link href="/shop" className="text-xs bg-[#87A878] text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-[#6a9160] transition-colors">
                Shop Look
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
