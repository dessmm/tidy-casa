import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicSupabaseClient } from "@/lib/supabase";
import { sanitizeHtml } from "@/lib/sanitize";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const supabase = getPublicSupabaseClient();

  const { data: post } = await supabase
    .from("blog_posts")
    .select("title, excerpt, thumbnail, published_at, author")
    .eq("slug", slug)
    .single();

  if (!post) {
    return { title: "Post Not Found" };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.ph";

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${slug}`,
      publishedTime: post.published_at,
      authors: [post.author],
      images: post.thumbnail
        ? [{ url: post.thumbnail, width: 1200, height: 630, alt: post.title }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.thumbnail ? [post.thumbnail] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = params;
  const supabase = getPublicSupabaseClient();

  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!post) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.ph";

  // Article JSON-LD
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: post.thumbnail,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "TIDY CASA",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    datePublished: post.published_at,
    dateModified: post.created_at,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${slug}`,
    },
  };

  const formattedDate = new Date(post.published_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Sanitize HTML content before rendering
  const safeContent = sanitizeHtml(post.content);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="bg-beige-100 border-b border-beige-200 pt-20 pb-3" aria-label="Breadcrumb">
        <ol className="container-narrow flex items-center gap-2 text-sm text-gray-500" role="list">
          <li><Link href="/" className="hover:text-sage-600 transition-colors">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link href="/blog" className="hover:text-sage-600 transition-colors">Blog</Link></li>
          <li aria-hidden="true">›</li>
          <li className="text-gray-900 font-medium truncate max-w-[250px]">{post.title}</li>
        </ol>
      </nav>

      <article className="bg-white" aria-label={post.title}>
        {/* Hero Thumbnail */}
        {post.thumbnail && (
          <div className="relative w-full aspect-video max-h-[480px] overflow-hidden">
            <Image
              src={post.thumbnail}
              alt={post.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        )}

        {/* Article Content */}
        <div className="container-narrow py-12">
          <div className="max-w-2xl mx-auto">
            {/* Meta */}
            <div className="flex items-center gap-3 mb-4 text-sm text-gray-400">
              <time dateTime={post.published_at}>{formattedDate}</time>
              <span>·</span>
              <span>{post.reading_time} min read</span>
              <span>·</span>
              <span>By {post.author}</span>
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Excerpt / Lead */}
            <p className="text-lg text-gray-600 leading-relaxed mb-8 font-medium border-l-4 border-sage-300 pl-5">
              {post.excerpt}
            </p>

            {/* Content */}
            <div
              className="prose-content"
              dangerouslySetInnerHTML={{ __html: safeContent }}
            />

            {/* CTA */}
            <div className="mt-12 bg-beige-200 rounded-2xl p-8 text-center">
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-3">
                Ready to get organized?
              </h2>
              <p className="text-gray-600 mb-5 text-sm">
                Shop our full collection of home organization products — designed
                for Filipino homes.
              </p>
              <Link href="/shop" className="btn-primary">
                Shop Now 🛍️
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
