"use client";

import Link from "next/link";
import EmailOptIn from "./EmailOptIn";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

const policyLinks = [
  { href: "/shipping-returns#shipping", label: "Shipping Policy" },
  { href: "/shipping-returns#returns", label: "Returns & Exchanges" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-700 pt-20 pb-10 border-t border-gray-100">
      <div className="container-narrow">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-gray-100">
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="Tidy Casa — Home"
            >
              <div className="w-8 h-8 bg-[#87A878] rounded-xl flex items-center justify-center group-hover:bg-[#6a9160] transition-colors">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9,22 9,12 15,12 15,22" />
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-gray-900 tracking-tight">
                Tidy <span className="text-[#87A878]">Casa</span>
              </span>
            </Link>

            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Serene storage and clean design elements designed for modern spaces. Elevate your organizing routines.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tidy Casa on Facebook"
                className="w-9 h-9 rounded-xl bg-gray-50 hover:bg-[#87A878]/10 hover:text-[#87A878] flex items-center justify-center transition-all text-gray-400"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tidy Casa on Instagram"
                className="w-9 h-9 rounded-xl bg-gray-50 hover:bg-[#87A878]/10 hover:text-[#87A878] flex items-center justify-center transition-all text-gray-400"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tidy Casa on Pinterest"
                className="w-9 h-9 rounded-xl bg-gray-50 hover:bg-[#87A878]/10 hover:text-[#87A878] flex items-center justify-center transition-all text-gray-400"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-[#87A878] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div>
            <h3 className="font-display text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">
              Customer Care
            </h3>
            <ul className="space-y-3.5">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-[#87A878] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter opt-in */}
          <div>
            <EmailOptIn
              variant="footer"
              heading="Let's Stay In Touch"
              subheading="Subscribe to receive organizing tips and 10% off your first order."
            />
          </div>
        </div>

        {/* Bottom copyright and payment indicators */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            © {currentYear} Tidy Casa. All rights reserved. Designed for serene spaces.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-gray-400 font-semibold mr-1">Payment Providers:</span>
            {["Visa", "Mastercard", "PayPal", "Apple Pay", "Google Pay", "Stripe"].map((provider) => (
              <span
                key={provider}
                className="bg-gray-50 text-gray-500 border border-gray-150 px-2 py-1 rounded-md font-medium"
              >
                {provider}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
