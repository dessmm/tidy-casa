"use client";

import { useState, useEffect } from "react";
// SCROLL ANIMATION
import ScrollReveal from "@/components/ScrollReveal";
import { getStaggerDelay } from "@/lib/stagger";

type ContactFormProps = {
  onSuccess?: () => void;
};

type FormErrors = {
  name?: string[];
  email?: string[];
  message?: string[];
  general?: string;
};

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [csrfToken, setCsrfToken] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  // Fetch CSRF token on mount
  useEffect(() => {
    fetch("/api/csrf")
      .then((r) => r.json())
      .then((data) => {
        if (data.csrfToken) setCsrfToken(data.csrfToken);
      })
      .catch(() => {
        // CSRF fetch failed — user will get an error on submit
      });
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = ["Name must be at least 2 characters"];
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = ["Please enter a valid email address"];
    }
    if (!message.trim() || message.trim().length < 10) {
      newErrors.message = ["Message must be at least 10 characters"];
    }
    if (message.trim().length > 2000) {
      newErrors.message = ["Message must be under 2000 characters"];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus("loading");
    setErrors({});
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          message: message.trim(),
          csrfToken,
        }),
      });

      const data = await response.json();

      if (response.status === 429) {
        setStatus("error");
        setServerMessage("Too many requests. Please wait a minute before trying again.");
        return;
      }

      if (response.ok && data.success) {
        setStatus("success");
        setServerMessage(data.message ?? "Your message has been sent!");
        setName("");
        setEmail("");
        setMessage("");
        onSuccess?.();
        // Refresh CSRF token
        fetch("/api/csrf")
          .then((r) => r.json())
          .then((d) => d.csrfToken && setCsrfToken(d.csrfToken));
      } else if (data.details) {
        setStatus("error");
        setErrors(data.details);
      } else {
        setStatus("error");
        setServerMessage(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error. Please check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-16 px-8">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">
          Message Sent!
        </h3>
        <p className="text-gray-600 mb-6">
          {serverMessage}
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setServerMessage("");
          }}
          className="btn-secondary"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
      className="space-y-5"
    >
      {/* Name */}
      {/* SCROLL ANIMATION */}
      <ScrollReveal direction="up" delay={getStaggerDelay(0)}>
        <div>
          <label htmlFor="contact-name" className="form-label">
            Full Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Juan dela Cruz"
            required
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`form-input ${errors.name ? "error" : ""}`}
          />
          {errors.name && (
            <p id="contact-name-error" className="form-error" role="alert">
              {errors.name[0]}
            </p>
          )}
        </div>
      </ScrollReveal>

      {/* Email */}
      {/* SCROLL ANIMATION */}
      <ScrollReveal direction="up" delay={getStaggerDelay(1)}>
        <div>
          <label htmlFor="contact-email" className="form-label">
            Email Address <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="juan@example.com"
            required
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`form-input ${errors.email ? "error" : ""}`}
          />
          {errors.email && (
            <p id="contact-email-error" className="form-error" role="alert">
              {errors.email[0]}
            </p>
          )}
        </div>
      </ScrollReveal>

      {/* Message */}
      {/* SCROLL ANIMATION */}
      <ScrollReveal direction="up" delay={getStaggerDelay(2)}>
        <div>
          <label htmlFor="contact-message" className="form-label">
            Message <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder="How can we help you? Ask us anything about our products, shipping, or returns."
            required
            rows={5}
            maxLength={2000}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : "contact-message-count"}
            className={`form-input resize-none ${errors.message ? "error" : ""}`}
          />
          <div className="flex justify-between mt-1">
            {errors.message ? (
              <p id="contact-message-error" className="form-error" role="alert">
                {errors.message[0]}
              </p>
            ) : (
              <span />
            )}
            <p
              id="contact-message-count"
              className={`text-xs ${message.length > 1800 ? "text-amber-600" : "text-gray-400"}`}
            >
              {message.length}/2000
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* General Server Error */}
      {status === "error" && serverMessage && (
        <div
          className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          ⚠️ {serverMessage}
        </div>
      )}

      {/* Submit */}
      {/* SCROLL ANIMATION */}
      <ScrollReveal direction="up" delay={getStaggerDelay(3)}>
        <button
          type="submit"
          id="contact-submit"
          disabled={status === "loading" || !csrfToken}
          className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </span>
          ) : (
            "Send Message 📨"
          )}
        </button>
      </ScrollReveal>

      <p className="text-xs text-gray-400 text-center">
        We typically reply within 24 hours on business days.
      </p>
    </form>
  );
}
