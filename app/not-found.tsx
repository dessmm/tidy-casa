import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — 404",
  description: "Sorry, the page you are looking for could not be found.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center pt-16 px-4">
      <div className="text-center max-w-lg">
        <div className="font-display text-[120px] md:text-[160px] font-bold text-sage-200 leading-none mb-6 select-none" aria-hidden="true">
          404
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-500 text-lg mb-8">
          Oops! The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Go Home 🏠
          </Link>
          <Link href="/shop" className="btn-secondary">
            Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
