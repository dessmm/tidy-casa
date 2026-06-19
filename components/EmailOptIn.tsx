"use client";

import { useState } from "react";

type EmailOptInProps = {
  variant?: "hero" | "inline" | "footer";
  heading?: string;
  subheading?: string;
};

export default function EmailOptIn({
  variant = "inline",
  heading = "Get 10% Off Your First Order",
  subheading = "Subscribe and receive our free Home Organization Guide PDF.",
}: EmailOptInProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() || undefined, email: email.trim() }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setMessage(data.message ?? "Welcome! Check your inbox for your 10% discount and free PDF.");
        setName("");
        setEmail("");
        // Redirect to thank you page after 2 seconds
        setTimeout(() => {
          window.location.href = "/thank-you";
        }, 2000);
      } else {
        setStatus("error");
        setMessage(
          data.error ?? "Something went wrong. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  };

  if (variant === "footer") {
    return (
      <div className="space-y-4">
        <h3 className="font-display text-lg font-bold text-gray-900">{heading}</h3>
        <p className="text-gray-500 text-sm">{subheading}</p>
        <form onSubmit={handleSubmit} className="space-y-2" noValidate>
          <input
            type="email"
            id="footer-optin-email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="form-input text-sm py-2 px-3 bg-white"
            required
            autoComplete="email"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary w-full text-xs font-semibold py-2.5 bg-[#87A878] hover:bg-[#6a9160] transition-colors"
          >
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
          {status === "error" && (
            <p className="text-xs text-red-600">⚠️ {message}</p>
          )}
          {status === "success" && (
            <p className="text-xs text-[#6a9160] font-semibold">🎉 Welcome! Check email.</p>
          )}
        </form>
      </div>
    );
  }

  return (
    <section
      className="bg-[#F5F0E8] rounded-3xl p-8 md:p-16 border border-[#87A878]/15"
      aria-labelledby="optin-heading"
    >
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block bg-[#87A878]/15 text-[#6a9160] text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
          Newsletter Club
        </span>
        <h2
          id="optin-heading"
          className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4"
        >
          {heading}
        </h2>
        <p className="text-gray-600 mb-8 text-base md:text-lg max-w-lg mx-auto">
          {subheading}
        </p>

        {status === "success" ? (
          <div className="text-center py-4">
            <div className="text-4xl mb-3">🎉</div>
            <p className="text-[#6a9160] font-bold text-lg">{message}</p>
            <p className="text-gray-500 text-sm mt-1">Redirecting to your download page...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <label htmlFor="optin-email" className="sr-only">
                  Email address
                </label>
                <input
                  type="email"
                  id="optin-email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="form-input text-base py-3.5 px-4 bg-white"
                  required
                  autoComplete="email"
                />
              </div>

              <button
                type="submit"
                id="optin-submit"
                disabled={status === "loading"}
                className="btn-primary py-3.5 px-8 text-base font-bold bg-[#87A878] hover:bg-[#6a9160] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex-shrink-0"
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Subscribing...
                  </span>
                ) : (
                  "Subscribe Now"
                )}
              </button>
            </div>

            {status === "error" && (
              <p className="mt-3 text-sm text-red-600 text-center" role="alert">
                ⚠️ {message}
              </p>
            )}

            <p className="text-xs text-gray-400 mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
