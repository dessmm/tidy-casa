import type { Metadata } from "next";
import { getPublicSupabaseClient, BlogPost } from "@/lib/supabase";
import BlogCard from "@/components/BlogCard";
// SCROLL ANIMATION
import ScrollReveal from "@/components/ScrollReveal";
import { getStaggerDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "Blog — Home Organization Tips & Ideas",
  description:
    "Expert home organization tips, storage hacks, and decluttering ideas for Filipino homes. From small condos to family houses.",
  openGraph: {
    title: "Blog | TIDY CASA",
    description:
      "Home organization tips, storage hacks, and decluttering ideas for Filipino homes.",
  },
};

export default async function BlogPage() {
  const supabase = getPublicSupabaseClient();

  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });

  return (
    <>
      {/* Header */}
      {/* SCROLL ANIMATION */}
      <ScrollReveal direction="up">
        <div className="bg-beige-200 pt-24 pb-12">
          <div className="container-narrow">
            <span className="badge badge-sage mb-4">Organization Ideas</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              Home Organization Blog
            </h1>
            <p className="text-gray-500 text-lg max-w-xl">
              Practical tips, storage hacks, and step-by-step guides designed for
              Filipino homes — big or small.
            </p>
          </div>
        </div>
      </ScrollReveal>

      <div className="container-narrow py-12">
        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post: BlogPost, index: number) => (
              /* SCROLL ANIMATION */
              <ScrollReveal
                key={post.id}
                direction="up"
                delay={getStaggerDelay(index)}
              >
                <BlogCard post={post} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📝</div>
            <h2 className="font-display text-2xl font-semibold text-gray-900 mb-2">
              Coming Soon
            </h2>
            <p className="text-gray-500">
              We&apos;re working on some great articles. Check back soon!
            </p>
          </div>
        )}
      </div>
    </>
  );
}
