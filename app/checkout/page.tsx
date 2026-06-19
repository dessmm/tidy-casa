"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

type OrderState = "form" | "processing" | "redirecting" | "error";

type ShippingRate = {
  id: string;
  carrier: string;
  service: string;
  rate: string;
  delivery_days?: number | null;
};

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [csrfToken, setCsrfToken] = useState("");
  const [orderState, setOrderState] = useState<OrderState>("form");
  const [errorMsg, setErrorMsg] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    notes: "",
  });

  const [shippingRate, setShippingRate] = useState<ShippingRate | null>(null);

  // 1. Fetch CSRF token
  // 2. Prefill address and shipping rate from cart session storage
  useEffect(() => {
    fetch("/api/csrf")
      .then((r) => r.json())
      .then((d) => d.csrfToken && setCsrfToken(d.csrfToken));

    const savedShipping = sessionStorage.getItem("tidy_casa_shipping");
    if (savedShipping) {
      try {
        const { address, rate } = JSON.parse(savedShipping);
        setForm((prev) => ({
          ...prev,
          line1: address.line1 || "",
          line2: address.line2 || "",
          city: address.city || "",
          state: address.state || "",
          zipCode: address.zip || "",
          country: address.country || "US",
        }));
        setShippingRate(rate);
      } catch (e) {
        console.error("Failed to parse saved shipping details:", e);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!shippingRate) {
      setErrorMsg("Please calculate shipping rates on the cart page first.");
      return;
    }

    setOrderState("processing");
    setErrorMsg("");

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone || undefined,
          shippingAddress: {
            line1: form.line1,
            line2: form.line2 || undefined,
            city: form.city,
            state: form.state,
            zipCode: form.zipCode,
            country: form.country,
          },
          shippingRate,
          items: items.map((i) => ({
            productId: i.productId,
            slug: i.slug,
            quantity: i.quantity,
            image: i.image,
          })),
          paymentMethod: "stripe",
          notes: form.notes || undefined,
          csrfToken,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success && data.url) {
        setOrderState("redirecting");
        // Clear shipping session storage
        sessionStorage.removeItem("tidy_casa_shipping");
        // Redirect to Stripe Hosted Checkout
        window.location.href = data.url;
      } else {
        setErrorMsg(data.error ?? "Checkout initiation failed. Please try again.");
        setOrderState("form");
      }
    } catch {
      setErrorMsg("A network error occurred. Please verify your connection.");
      setOrderState("form");
    }
  };

  const setField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const shippingFee = shippingRate ? Number(shippingRate.rate) : 0;
  const total = subtotal + shippingFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-beige-100 flex items-center justify-center pt-16 px-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="font-display text-2xl font-bold text-gray-900 mb-3">
            Your Cart is Empty
          </h1>
          <p className="text-gray-500 mb-6">
            Add some products to your cart before checking out.
          </p>
          <Link href="/shop" className="btn-primary">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-100 pt-24 pb-16">
      <div className="container-narrow">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Shipping & Contact Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-semibold text-gray-900 text-lg mb-4">Contact Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="checkout-name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="checkout-name"
                      required
                      value={form.customerName}
                      onChange={(e) => setField("customerName", e.target.value)}
                      placeholder="Jane Doe"
                      className="form-input"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="checkout-email"
                      required
                      value={form.customerEmail}
                      onChange={(e) => setField("customerEmail", e.target.value)}
                      placeholder="jane@example.com"
                      className="form-input"
                      autoComplete="email"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="checkout-phone"
                      value={form.customerPhone}
                      onChange={(e) => setField("customerPhone", e.target.value)}
                      placeholder="+1 (555) 019-9234"
                      className="form-input"
                      autoComplete="tel"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address Review */}
              <div className="bg-white rounded-2xl shadow-card p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-semibold text-gray-900 text-lg">Shipping Address</h2>
                  <Link href="/cart" className="text-xs font-semibold text-sage-600 hover:text-sage-700">
                    Change Address
                  </Link>
                </div>
                
                {shippingRate ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="checkout-line1" className="form-label">Street Address *</label>
                      <input
                        type="text"
                        id="checkout-line1"
                        required
                        value={form.line1}
                        onChange={(e) => setField("line1", e.target.value)}
                        placeholder="123 Main St"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="checkout-line2" className="form-label">Apartment, Suite, etc. (optional)</label>
                      <input
                        type="text"
                        id="checkout-line2"
                        value={form.line2}
                        onChange={(e) => setField("line2", e.target.value)}
                        placeholder="Apt 4B"
                        className="form-input"
                      />
                    </div>
                    <div className="grid sm:grid-cols-4 gap-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="checkout-city" className="form-label">City *</label>
                        <input
                          type="text"
                          id="checkout-city"
                          required
                          value={form.city}
                          onChange={(e) => setField("city", e.target.value)}
                          placeholder="Los Angeles"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="checkout-state" className="form-label">State / Prov *</label>
                        <input
                          type="text"
                          id="checkout-state"
                          required
                          value={form.state}
                          onChange={(e) => setField("state", e.target.value)}
                          placeholder="CA"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="checkout-zip" className="form-label">ZIP Code *</label>
                        <input
                          type="text"
                          id="checkout-zip"
                          required
                          value={form.zipCode}
                          onChange={(e) => setField("zipCode", e.target.value)}
                          placeholder="90001"
                          className="form-input"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="checkout-country" className="form-label">Country Code (2 Letters) *</label>
                      <input
                        type="text"
                        id="checkout-country"
                        required
                        maxLength={2}
                        value={form.country}
                        onChange={(e) => setField("country", e.target.value.toUpperCase())}
                        placeholder="US"
                        className="form-input uppercase"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 bg-beige-50 border border-beige-200 rounded-xl">
                    <p className="text-sm text-gray-500 mb-3">No shipping rate estimated yet.</p>
                    <Link href="/cart" className="btn-secondary text-xs py-2 px-4">
                      Go Estimate Shipping
                    </Link>
                  </div>
                )}
              </div>

              {/* Order Notes */}
              <div className="bg-white rounded-2xl shadow-card p-6">
                <label htmlFor="checkout-notes" className="form-label text-base font-semibold text-gray-900 mb-2">Order Notes (optional)</label>
                <textarea
                  id="checkout-notes"
                  value={form.notes}
                  onChange={(e) => setField("notes", e.target.value)}
                  rows={3}
                  maxLength={500}
                  className="form-input resize-none"
                  placeholder="Notes about your delivery, e.g. code for gate."
                />
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
                <h2 className="font-semibold text-gray-900 text-lg mb-4">Order Summary</h2>

                <ul className="space-y-3 mb-4 max-h-48 overflow-y-auto" role="list">
                  {items.map((item) => (
                    <li key={item.productId} className="flex items-start gap-3">
                      {item.image && (
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-beige-100">
                          <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-gray-100 pt-4 space-y-2 mb-5">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-gray-900">
                      {shippingRate ? `$${shippingFee.toFixed(2)}` : "Not calculated"}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between font-bold text-gray-900 border-t border-gray-100 pt-4 mb-5 text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                {errorMsg && (
                  <div className="mb-4 bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-sm text-red-700" role="alert">
                    ⚠️ {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  id="place-order-button"
                  disabled={orderState === "processing" || orderState === "redirecting" || !csrfToken || !shippingRate}
                  className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed text-center"
                >
                  {orderState === "processing" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Creating Payment...
                    </span>
                  ) : orderState === "redirecting" ? (
                    "Redirecting to Stripe..."
                  ) : (
                    `Proceed to Stripe Payment — $${total.toFixed(2)}`
                  )}
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  Checkout is securely processed by Stripe
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
