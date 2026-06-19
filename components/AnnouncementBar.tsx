"use client";

import React from "react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#87A878] text-white text-xs font-semibold py-2 overflow-hidden relative w-full z-[60] border-b border-white/10">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .marquee-inner {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
      `}} />
      <div className="marquee-inner">
        <div className="px-4 flex gap-16 whitespace-nowrap">
          <span>🚚 Free shipping on orders over $50 — Worldwide Delivery!</span>
          <span>✨ Curated Home Organization Essentials</span>
          <span>🔒 100% Secure Checkout via Stripe</span>
          <span>🔄 30-Day Hassle-Free Returns</span>
        </div>
        <div className="px-4 flex gap-16 whitespace-nowrap" aria-hidden="true">
          <span>🚚 Free shipping on orders over $50 — Worldwide Delivery!</span>
          <span>✨ Curated Home Organization Essentials</span>
          <span>🔒 100% Secure Checkout via Stripe</span>
          <span>🔄 30-Day Hassle-Free Returns</span>
        </div>
      </div>
    </div>
  );
}
