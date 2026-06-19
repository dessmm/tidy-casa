"use client";

import ScrollReveal from "@/components/ScrollReveal";

const badges = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#87A878]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.083-1.32c-.08-1.272-1.135-2.256-2.414-2.256H15.75V11.25M7.5 11.25h7.5m-7.5 3h7.5m-7.5-6h7.5M19.5 8.25v2.25m0 0a2.25 2.25 0 0 1-2.25 2.25h-3.75M19.5 8.25c-.244-.63-.764-1.118-1.402-1.302L15.75 6.223M19.5 8.25h-3.75M15.75 6.223V3.75a1.125 1.125 0 0 0-1.125-1.125h-9.75a1.125 1.125 0 0 0-1.125 1.125v10.5c0 .621.504 1.125 1.125 1.125h9.75a1.125 1.125 0 0 0 1.125-1.125V6.223Z" />
      </svg>
    ),
    title: "Worldwide Shipping",
    desc: "Fast & secure delivery globally",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#87A878]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025 10.321 10.321 0 0 1-2.164-2.04C1.843 15.352 1 13.758 1 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
      </svg>
    ),
    title: "24/7 Live Support",
    desc: "Dedicated organization experts",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#87A878]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
    title: "Secure Payments",
    desc: "100% protected checkout via Stripe",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#87A878]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.746 3.746 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>
    ),
    title: "Quality Guarantee",
    desc: "Love it or return it within 30 days",
  },
];

export default function TrustBadges() {
  return (
    <section className="bg-white border-y border-gray-100 py-10">
      <div className="container-narrow">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <ScrollReveal
              key={badge.title}
              direction="up"
              delay={index * 0.1}
              className="flex items-center gap-4 bg-[#F5F0E8]/40 p-5 rounded-2xl border border-[#F5F0E8] transition-all hover:bg-[#F5F0E8]/70 hover:shadow-sm"
            >
              <div className="flex-shrink-0 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                {badge.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{badge.title}</h3>
                <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{badge.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
