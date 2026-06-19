import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
// SCROLL ANIMATION
import ScrollReveal from "@/components/ScrollReveal";
import { getStaggerDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "About Us — Our Story & Mission",
  description:
    "Learn about TIDY CASA — a Filipino-owned home organization store on a mission to help every Filipino home become cleaner, calmer, and more beautiful.",
  openGraph: {
    title: "About TIDY CASA",
    description:
      "We're a Filipino-owned home organization store on a mission to transform Filipino homes one product at a time.",
  },
};

const teamValues = [
  {
    icon: "❤️",
    title: "Made for Filipino Homes",
    description:
      "We understand the unique layout and storage challenges of Filipino homes — from small condominiums in BGC to family homes in the provinces.",
  },
  {
    icon: "🌱",
    title: "Sustainability First",
    description:
      "We actively source eco-friendly, bamboo-based, and sustainably made products. Organizing your home shouldn't cost the earth.",
  },
  {
    icon: "🤝",
    title: "Community-Driven",
    description:
      "We listen to our customers. The products in our shop are chosen based on real feedback from real Filipino homemakers like you.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-hero-gradient pt-24 pb-16">
        {/* SCROLL ANIMATION */}
        <ScrollReveal direction="left" className="container-narrow">
          <span className="badge badge-sage mb-4">Our Story</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 max-w-2xl">
            We Believe Every Filipino Home Deserves to Be Tidy
          </h1>
          <p className="text-gray-600 text-lg max-w-xl leading-relaxed">
            TIDY CASA was born out of frustration — and a deep love for organized
            spaces. We&apos;re a small team of Filipino homemakers who couldn&apos;t find
            the right storage products locally. So we built the store we wished
            existed.
          </p>
        </ScrollReveal>
      </div>

      {/* Story Section */}
      <section className="section-padding bg-white" aria-labelledby="story-heading">
        <div className="container-narrow grid lg:grid-cols-2 gap-12 items-center">
          {/* SCROLL ANIMATION */}
          <ScrollReveal direction="left">
            <div>
              <h2
                id="story-heading"
                className="font-display text-3xl font-bold text-gray-900 mb-5"
              >
                How It Started
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  It started with a closet. A very messy, overflowing closet in a
                  31 sqm condo unit in Mandaluyong. Our founder, Maria, had just
                  moved into her first home and was drowning in clutter with no
                  good solutions in sight.
                </p>
                <p>
                  The local options were either too cheap and flimsy, or
                  prohibitively expensive. International shipping was slow and
                  expensive. She wanted quality products at fair prices, delivered
                  fast, with local customer support.
                </p>
                <p>
                  So in 2022, TIDY CASA was born — with a small collection of
                  closet organizers and a Facebook page. The response was
                  overwhelming. Thousands of Filipinos were hungry for exactly
                  what we were offering.
                </p>
                <p>
                  Today, we stock hundreds of products across four categories,
                  serve customers across all 7,000+ islands of the Philippines,
                  and have helped thousands of Filipino families transform their
                  homes into peaceful, organized sanctuaries.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* SCROLL ANIMATION */}
          <ScrollReveal direction="right" className="relative">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-card-hover">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800"
                alt="A beautifully organized Filipino home"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card p-5 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center text-2xl">
                  🏠
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">5,000+</p>
                  <p className="text-sm text-gray-500">Happy Customers</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-sage-50" aria-labelledby="mission-heading">
        {/* SCROLL ANIMATION */}
        <ScrollReveal direction="left" className="container-narrow text-center">
          <h2
            id="mission-heading"
            className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-6"
          >
            Our Mission
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            &ldquo;To make every Filipino home cleaner, calmer, and more beautiful —
            by making premium home organization products accessible,
            affordable, and delivered fast to your doorstep.&rdquo;
          </p>
        </ScrollReveal>
      </section>

      {/* What We Sell */}
      <section className="section-padding bg-white" aria-labelledby="products-heading">
        <div className="container-narrow">
          {/* SCROLL ANIMATION */}
          <ScrollReveal direction="left" className="text-center mb-12">
            <h2
              id="products-heading"
              className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-3"
            >
              What We Sell
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Four carefully curated product categories designed to solve the most
              common organization challenges in Filipino homes.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                emoji: "📦",
                category: "Storage & Bins",
                desc: "Stackable bins, baskets, floating shelves, and under-bed storage solutions for every room.",
                href: "/shop?category=Storage+%26+Bins",
              },
              {
                emoji: "🍳",
                category: "Kitchen Organizers",
                desc: "Fridge bins, drawer dividers, spice racks, turntables, and everything to tame your kitchen chaos.",
                href: "/shop?category=Kitchen+Organizers",
              },
              {
                emoji: "👗",
                category: "Closet & Wardrobe",
                desc: "Slim hangers, hanging shelves, shoe organizers, and packing cubes for a wardrobe that works.",
                href: "/shop?category=Closet+%26+Wardrobe",
              },
              {
                emoji: "💻",
                category: "Desk & Cable Management",
                desc: "Cable boxes, management clips, desktop organizers, and monitor stands for a clean workspace.",
                href: "/shop?category=Desk+%26+Cable+Management",
              },
            ].map(({ emoji, category, desc, href }, index) => (
              /* SCROLL ANIMATION */
              <ScrollReveal
                key={category}
                direction="left"
                delay={getStaggerDelay(index)}
              >
                <Link
                  href={href}
                  className="group flex gap-5 bg-beige-100 hover:bg-sage-50 rounded-2xl p-6 transition-colors border border-beige-200 hover:border-sage-200 h-full animate-fade-in"
                >
                  <div className="text-3xl flex-shrink-0" aria-hidden="true">{emoji}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-sage-700 transition-colors">
                      {category}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-beige-200" aria-labelledby="values-heading">
        <div className="container-narrow">
          {/* SCROLL ANIMATION */}
          <ScrollReveal direction="left" className="text-center mb-12">
            <h2
              id="values-heading"
              className="font-display text-3xl md:text-4xl font-bold text-gray-900"
            >
              What We Stand For
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamValues.map(({ icon, title, description }, index) => (
              /* SCROLL ANIMATION */
              <ScrollReveal
                key={title}
                direction="left"
                delay={getStaggerDelay(index)}
              >
                <div className="bg-white rounded-2xl p-7 shadow-card text-center h-full">
                  <div className="text-4xl mb-4" aria-hidden="true">{icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        {/* SCROLL ANIMATION */}
        <ScrollReveal direction="left" className="container-narrow text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Organized?
          </h2>
          <p className="text-gray-500 mb-8 text-lg">
            Browse our collection and find the perfect organization solution for
            your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-primary text-base py-3.5 px-8">
              Shop Now 🛍️
            </Link>
            <Link href="/contact" className="btn-secondary text-base py-3.5 px-8">
              Contact Us
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
