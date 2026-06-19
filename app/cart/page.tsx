"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";

type ShippingRate = {
  id: string;
  carrier: string;
  service: string;
  rate: string;
  delivery_days?: number | null;
};

export default function CartPage() {
  const router = useRouter();
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  // Shipping Estimation State
  const [country, setCountry] = useState("US");
  const [zip, setZip] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [rates, setRates] = useState<ShippingRate[] | null>(null);
  const [selectedRate, setSelectedRate] = useState<ShippingRate | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEstimateShipping = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!zip || !city || !state) {
      setError("Please enter city, state/province, and ZIP code.");
      return;
    }
    setLoading(true);
    setError("");
    setRates(null);
    setSelectedRate(null);

    try {
      const res = await fetch("/api/shipping/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: {
            street1: "1 Main St",
            city,
            state,
            zip,
            country,
          },
          items: items.map((i) => ({ quantity: i.quantity, slug: i.slug })),
        }),
      });
      const data = await res.json();
      if (res.ok && data.rates) {
        setRates(data.rates);
        // Default select the first rate if available
        if (data.rates.length > 0) {
          setSelectedRate(data.rates[0]);
        }
      } else {
        setError(data.error ?? "Failed to calculate rates.");
      }
    } catch {
      setError("Network error calculating shipping rates.");
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToCheckout = () => {
    if (!selectedRate) return;
    
    // Save address and selected shipping rate to session storage
    const shippingDetails = {
      address: { city, state, zip, country },
      rate: selectedRate,
    };
    sessionStorage.setItem("tidy_casa_shipping", JSON.stringify(shippingDetails));
    router.push("/checkout");
  };

  const shippingFee = selectedRate ? Number(selectedRate.rate) : 0;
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
            Browse our catalog to discover premium organization products.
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
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
              <ul className="divide-y divide-gray-100" role="list">
                {items.map((item) => (
                  <li key={item.productId} className="p-6 flex items-start gap-4">
                    {item.image && (
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-beige-100 flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h2 className="font-semibold text-gray-900 truncate text-base mb-1">
                        {item.name}
                      </h2>
                      <p className="text-sm text-sage-600 font-bold mb-3">
                        ${item.price.toFixed(2)}
                      </p>
                      
                      {/* Quantity Controller */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Qty:</span>
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="w-10 text-center text-xs font-semibold text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-xs text-red-500 hover:text-red-700 transition-colors ml-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 text-sm">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dynamic Shipping Calculator */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <h2 className="font-semibold text-gray-900 text-lg mb-4 flex items-center gap-1.5">
                <span>🚚</span> Estimate International Shipping
              </h2>
              <form onSubmit={handleEstimateShipping} className="grid sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="country" className="form-label text-xs">Country</label>
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="form-input text-sm bg-white"
                  >
                    <option value="US">United States</option>
                    <option value="GB">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="state" className="form-label text-xs">State / Province</label>
                  <input
                    type="text"
                    id="state"
                    required
                    placeholder="e.g. CA"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="form-input text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="city" className="form-label text-xs">City</label>
                  <input
                    type="text"
                    id="city"
                    required
                    placeholder="e.g. Los Angeles"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="form-input text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="zip" className="form-label text-xs">ZIP / Postal Code</label>
                  <input
                    type="text"
                    id="zip"
                    required
                    placeholder="e.g. 90001"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="form-input text-sm"
                  />
                </div>
                <div className="sm:col-span-4 mt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-secondary text-sm py-2.5 text-center disabled:opacity-60"
                  >
                    {loading ? "Calculating shipping options..." : "Estimate Shipping"}
                  </button>
                </div>
              </form>

              {error && (
                <p className="mt-3 text-sm text-red-600 bg-red-50 p-3 rounded-xl" role="alert">
                  ⚠️ {error}
                </p>
              )}

              {rates && rates.length > 0 && (
                <div className="mt-4 space-y-3">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                    Select Shipping Method
                  </h3>
                  <div className="grid gap-2">
                    {rates.map((rate) => (
                      <label
                        key={rate.id}
                        className={`flex justify-between items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedRate?.id === rate.id
                            ? "border-sage-400 bg-sage-50"
                            : "border-gray-100 hover:border-sage-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping_rate"
                            value={rate.id}
                            checked={selectedRate?.id === rate.id}
                            onChange={() => setSelectedRate(rate)}
                            className="sr-only"
                          />
                          <div>
                            <span className="font-semibold text-sm text-gray-900">
                              {rate.carrier} - {rate.service}
                            </span>
                            {rate.delivery_days && (
                              <span className="text-gray-400 block text-xs">
                                Est. delivery: {rate.delivery_days} business days
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="font-bold text-gray-900 text-sm">
                          ${Number(rate.rate).toFixed(2)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Checkout Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
              <h2 className="font-semibold text-gray-900 text-lg mb-4">Summary</h2>
              <div className="space-y-3 pb-4 border-b border-gray-100">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>
                    {selectedRate ? `$${shippingFee.toFixed(2)}` : "Estimated at next step"}
                  </span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-gray-900 text-lg py-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                onClick={handleProceedToCheckout}
                disabled={!selectedRate}
                className="w-full btn-primary text-center py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {selectedRate ? "Proceed to Checkout" : "Enter Shipping Info to Checkout"}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                Secure payments processed by Stripe
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
