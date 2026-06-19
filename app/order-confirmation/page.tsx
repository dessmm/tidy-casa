"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

type OrderData = {
  id: string;
  customer_name: string;
  customer_email: string;
  items: OrderItem[];
  subtotal: number;
  shipping_fee: number;
  total: number;
  status: string;
  shipping_address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  shipping_method: string;
  created_at: string;
};

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID found.");
      setLoading(false);
      return;
    }

    fetch(`/api/orders/confirm?session_id=${sessionId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Order not found");
        return res.json();
      })
      .then((data) => {
        setOrder(data.order);
      })
      .catch((err) => {
        setError(err.message || "Failed to load order details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-beige-100 flex items-center justify-center pt-16">
        <div className="text-center space-y-4">
          <svg className="animate-spin w-8 h-8 text-sage-500 mx-auto" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 text-sm">Retrieving your order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-beige-100 flex items-center justify-center pt-16 px-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="font-display text-2xl font-bold text-gray-900 mb-3">
            Failed to Find Order
          </h1>
          <p className="text-gray-500 mb-6">
            We couldn&apos;t retrieve the order details. If this is a mistake, please contact support.
          </p>
          <Link href="/shop" className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const orderDate = new Date(order.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-beige-100 pt-24 pb-16">
      <div className="container-narrow max-w-2xl">
        <div className="bg-white rounded-3xl shadow-card overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-br from-sage-400 to-sage-600 p-8 text-center text-white">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-white/80 text-sm">
              Thank you for shopping with TIDY CASA. Your payment was successful.
            </p>
          </div>

          <div className="p-8 space-y-6">
            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 text-sm border-b border-gray-100 pb-6">
              <div>
                <span className="text-gray-400 block mb-1">Order ID</span>
                <span className="font-mono font-bold text-gray-900 uppercase">
                  #{order.id.slice(0, 8)}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1">Date</span>
                <span className="font-medium text-gray-900">{orderDate}</span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1">Shipping Method</span>
                <span className="font-medium text-gray-900">{order.shipping_method}</span>
              </div>
              <div>
                <span className="text-gray-400 block mb-1">Status</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 capitalize">
                  {order.status}
                </span>
              </div>
            </div>

            {/* Address */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="font-semibold text-gray-900 mb-2">Shipping Address</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {order.shipping_address.line1}<br />
                {order.shipping_address.line2 && `${order.shipping_address.line2}, `}
                {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zipCode}<br />
                {order.shipping_address.country}
              </p>
            </div>

            {/* Items Receipt */}
            <div className="border-b border-gray-100 pb-6">
              <h2 className="font-semibold text-gray-900 mb-3">Items Purchased</h2>
              <ul className="space-y-3" role="list">
                {order.items.map((item) => (
                  <li key={item.productId} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      {item.image && (
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-beige-100 flex-shrink-0">
                          <Image src={item.image} alt={item.name} fill sizes="40px" className="object-cover" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <span className="font-medium text-gray-900 truncate block">{item.name}</span>
                        <span className="text-gray-400 text-xs">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm border-b border-gray-100 pb-6">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>${Number(order.subtotal).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping Fee</span>
                <span>${Number(order.shipping_fee).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-base pt-2">
                <span>Total Paid</span>
                <span>${Number(order.total).toFixed(2)}</span>
              </div>
            </div>

            {/* ETA Reassurance */}
            <div className="bg-sage-50 rounded-2xl p-4 border border-sage-100 text-center text-xs text-sage-800">
              <p className="font-semibold mb-1">📅 Estimated Delivery Window</p>
              <p>
                Your package is expected to arrive within 5–10 business days. We will email tracking details to <strong>{order.customer_email}</strong> as soon as the package ships.
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <Link href="/shop" className="flex-1 btn-primary text-center">
                Continue Shopping
              </Link>
              <Link href="/" className="flex-1 btn-secondary text-center">
                Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-beige-100 flex items-center justify-center pt-16">
        <div className="text-center">Loading page...</div>
      </div>
    }>
      <OrderConfirmationContent />
    </Suspense>
  );
}
