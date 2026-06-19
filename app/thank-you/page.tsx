import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You — Your Free PDF is Ready!",
  description:
    "Thank you for subscribing to TIDY CASA! Your free guide '10 Home Organization Hacks' has been sent to your inbox.",
  robots: { index: false }, // Don't index this page
};

export default function ThankYouPage() {
  const pdfUrl = process.env.FREE_PDF_URL ?? "#";

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center pt-16 px-4">
      <div className="max-w-lg w-full mx-auto text-center">
        {/* Success Icon */}
        <div className="w-24 h-24 bg-sage-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sage animate-fade-up">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-up">
          You&apos;re in! 🎉
        </h1>
        <p className="text-gray-600 text-lg mb-2 animate-fade-up">
          Welcome to the TIDY CASA family!
        </p>
        <p className="text-gray-500 mb-8 animate-fade-up">
          We&apos;ve sent your <strong>free PDF guide</strong> to your inbox. Check
          your spam folder if you don&apos;t see it within a few minutes.
        </p>

        {/* PDF Download Card */}
        <div className="bg-white rounded-2xl shadow-card p-6 mb-8 border-2 border-sage-200 animate-fade-up">
          <div className="text-4xl mb-3" aria-hidden="true">📥</div>
          <h2 className="font-display text-xl font-bold text-gray-900 mb-2">
            10 Home Organization Hacks
          </h2>
          <p className="text-sm text-gray-500 mb-5">
            Your free guide to transforming any Filipino home into a
            clutter-free sanctuary — no renovation required.
          </p>
          <a
            href={pdfUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            id="download-pdf-button"
            className="btn-primary w-full justify-center"
          >
            Download PDF Now 📄
          </a>
        </div>

        {/* Next Steps */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 text-left mb-8">
          <h2 className="font-semibold text-gray-900 mb-4">
            What&apos;s Next?
          </h2>
          <ul className="space-y-3">
            {[
              { icon: "📧", text: "Check your inbox for your free PDF (and a welcome email from us!)" },
              { icon: "🛍️", text: "Browse our shop and find the perfect organization tools for your home" },
              { icon: "📱", text: "Follow us on Facebook & Instagram for weekly organization tips and new arrivals" },
            ].map(({ icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-gray-600">
                <span className="text-lg flex-shrink-0" aria-hidden="true">{icon}</span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/shop" className="btn-primary">
            Shop Now 🛍️
          </Link>
          <Link href="/" className="btn-secondary">
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
