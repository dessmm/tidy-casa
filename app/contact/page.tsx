import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have a question about our products, shipping, or returns? Get in touch with the TIDY CASA team. We typically reply within 24 hours.",
  openGraph: {
    title: "Contact TIDY CASA",
    description:
      "Get in touch with the TIDY CASA team. We typically reply within 24 hours on business days.",
  },
};

const contactInfo = [
  {
    icon: "📧",
    label: "Email",
    value: "hello@tidycasa.com",
    href: "mailto:hello@tidycasa.com",
  },
  {
    icon: "📱",
    label: "Facebook",
    value: "@tidycasa",
    href: "https://facebook.com/tidycasa",
  },
  {
    icon: "📸",
    label: "Instagram",
    value: "@tidycasa",
    href: "https://instagram.com/tidycasa",
  },
  {
    icon: "⏰",
    label: "Support Hours",
    value: "24/7 Online Support (Reply within 24 hours)",
    href: null,
  },
];

const faqs = [
  {
    q: "How long does shipping take?",
    a: "We ship worldwide! Orders to the US, UK, Canada, Australia, and Europe typically arrive in 5–12 business days. Real-time tracking is provided for every shipment.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a hassle-free 30-day money-back guarantee on all our products. Items must be in their original packaging and unused. Contact us to start a return.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards (Visa, Mastercard, American Express), Apple Pay, and Google Pay through our secure Stripe payment gateway.",
  },
  {
    q: "Do you have a physical store?",
    a: "We are an online-only store, which allows us to keep our overhead low and pass those savings directly to you!",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-beige-200 pt-24 pb-12">
        <div className="container-narrow">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Get in Touch
          </h1>
          <p className="text-gray-500 text-lg max-w-lg">
            Have a question about a product, an order, or just want to say hi?
            We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <div className="container-narrow py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left: Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-card p-8">
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                All fields are required. We typically reply within 24 hours on
                business days (Mon–Sat).
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Right: Info */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <h2 className="font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>
              <ul className="space-y-4" role="list">
                {contactInfo.map(({ icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0" aria-hidden="true">
                      {icon}
                    </span>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm font-medium text-sage-600 hover:text-sage-700 transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-gray-700">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="bg-beige-100 rounded-2xl p-6">
              <h2 className="font-semibold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map(({ q, a }) => (
                  <div key={q}>
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">{q}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
