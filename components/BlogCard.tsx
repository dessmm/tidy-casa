import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/lib/supabase";

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  const {
    slug,
    title,
    excerpt,
    thumbnail,
    author,
    reading_time,
    published_at,
  } = post;

  const formattedDate = new Date(published_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const placeholderImage = "https://placehold.co/800x450/f5f0e8/87a878?text=TIDY+CASA";

  return (
    <article
      className="group bg-white rounded-2xl overflow-hidden shadow-card product-card"
      aria-label={title}
    >
      {/* Thumbnail */}
      <Link
        href={`/blog/${slug}`}
        className="block relative aspect-video overflow-hidden bg-beige-100"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={thumbnail ?? placeholderImage}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="product-image object-cover"
          loading="lazy"
        />
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-3 text-xs text-gray-400">
          <time dateTime={published_at}>{formattedDate}</time>
          <span>·</span>
          <span>{reading_time} min read</span>
          <span>·</span>
          <span>{author}</span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-semibold text-gray-900 leading-snug mb-2 line-clamp-2 group-hover:text-sage-600 transition-colors">
          <Link href={`/blog/${slug}`}>{title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">
          {excerpt}
        </p>

        {/* Read More */}
        <Link
          href={`/blog/${slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-600 hover:text-sage-700 transition-colors"
        >
          Read Article
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:translate-x-1 transition-transform"
            aria-hidden="true"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
