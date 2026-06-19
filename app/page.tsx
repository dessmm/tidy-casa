import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSupabaseClient, Product, BlogPost } from "@/lib/supabase";
import BlogCard from "@/components/BlogCard";
import ScrollReveal from "@/components/ScrollReveal";

// Redesign Components
import HeroSection from "@/components/HeroSection";
import TrustBadges from "@/components/TrustBadges";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import FeatureBanner from "@/components/FeatureBanner";
import CollectionsGrid from "@/components/CollectionsGrid";
import EmailOptIn from "@/components/EmailOptIn";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com";

export const metadata: Metadata = {
  title: "Tidy Casa — Premium Home Organization Store",
  description:
    "Shop premium home organization products. Storage bins, kitchen organizers, closet solutions, and workspace organizers with global shipping.",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Tidy Casa — Premium Home Organization Store",
    description:
      "Transform your home with Tidy Casa. Premium storage and organization products designed to bring order and beauty to your spaces.",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

// Structured data for the homepage (Organization)
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tidy Casa",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@tidycasa.com",
    contactType: "customer service",
    areaServed: ["US", "GB", "CA", "AU", "EU"],
    availableLanguage: ["English"],
  },
  sameAs: [
    "https://facebook.com/tidycasa",
    "https://instagram.com/tidycasa",
  ],
};

export default async function HomePage() {
  const supabase = getPublicSupabaseClient();

  // Fetch featured products (up to 4)
  const { data: featuredProducts } = await supabase
    .from("products")
    .select("*")
    .eq("featured", true)
    .limit(4)
    .order("created_at", { ascending: false });

  // Fetch latest blog posts (3)
  const { data: latestPosts } = await supabase
    .from("blog_posts")
    .select("*")
    .limit(3)
    .order("published_at", { ascending: false });

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Badges Bar */}
      <TrustBadges />

      {/* 3. Category Grid */}
      <CategoryGrid />

      {/* 4. Featured Products (Best Sellers) */}
      <FeaturedProducts products={(featuredProducts as Product[]) ?? []} />

      {/* 5. Full Width Feature Banner */}
      <FeatureBanner />

      {/* 6. Collections Grid */}
      <CollectionsGrid />

      {/* 7. Latest Blog Posts */}
      {latestPosts && latestPosts.length > 0 && (
        <section className="section-padding bg-[#F5F0E8]/40" aria-labelledby="blog-heading">
          <div className="container-narrow">
            <ScrollReveal direction="up">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <span className="inline-block bg-[#87A878]/10 text-[#6a9160] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-3">
                    From the Blog
                  </span>
                  <h2
                    id="blog-heading"
                    className="font-display text-3xl md:text-4xl font-bold text-gray-900"
                  >
                    Serene Home Tips
                  </h2>
                  <p className="text-gray-500 mt-2">
                    Pro organization tips and decor ideas
                  </p>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-[#87A878] font-bold hover:text-[#6a9160] transition-colors"
                >
                  View All Posts
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestPosts.map((post: BlogPost, index: number) => (
                <ScrollReveal key={post.id} direction="up" delay={index * 0.15}>
                  <BlogCard post={post} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Email Opt-in Block */}
      <section className="section-padding bg-white">
        <div className="container-narrow">
          <ScrollReveal direction="up">
            <EmailOptIn
              heading="Get 10% Off Your First Order"
              subheading="Join our serenity mailing list and receive 10% off your purchase plus our free Home Organization Guide PDF."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 9. Final CTA Transform Banner */}
      <section className="relative bg-gray-900 overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-[#87A878] to-gray-900 opacity-90" aria-hidden="true" />
        <div className="container-narrow relative text-center">
          <ScrollReveal direction="up">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Calm the Clutter?
            </h2>
            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Explore our store for beautifully functional organization bins, trays, and organizers. Free delivery on orders over $50.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-10 py-4 bg-[#87A878] hover:bg-[#6a9160] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-base"
            >
              Shop the Serene Collection 🏠
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
