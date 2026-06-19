import Link from "next/link";

export default function ShippingReturnsPage() {
  return (
    <div className="min-h-screen bg-beige-100 pt-24 pb-16">
      <div className="container-narrow max-w-3xl">
        <div className="bg-white rounded-3xl shadow-card p-8 md:p-12 space-y-10">
          
          {/* Header */}
          <div className="text-center">
            <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
              Shipping & Returns Policy
            </h1>
            <p className="text-gray-500 text-base">
              Everything you need to know about our global delivery and return processes.
            </p>
          </div>

          <hr className="border-gray-100" />

          {/* Section: Shipping Info */}
          <section id="shipping" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span>🚚</span> Shipping Information
            </h2>
            <p className="text-gray-600 leading-relaxed">
              At TIDY CASA, we strive to deliver your home organization essentials quickly and safely. We partner with reliable global carriers to fulfill dropshipping orders directly to your doorstep.
            </p>
            
            <div className="bg-beige-50 rounded-2xl p-6 border border-beige-200 space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Shipping Regions & Rates</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex justify-between border-b border-gray-100/50 pb-2">
                  <strong>United States & Canada</strong>
                  <span>$4.99 standard (Free over $75)</span>
                </li>
                <li className="flex justify-between border-b border-gray-100/50 pb-2">
                  <strong>United Kingdom & Europe</strong>
                  <span>$9.99 standard (Free over $75)</span>
                </li>
                <li className="flex justify-between pb-1">
                  <strong>Australia & New Zealand</strong>
                  <span>$9.99 standard (Free over $75)</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <h3 className="font-semibold text-gray-900">Processing & Delivery Times</h3>
              <p>
                - <strong>Order Processing:</strong> All orders are verified, approved, and dispatched within 1–2 business days.
              </p>
              <p>
                - <strong>Delivery Window:</strong> Standard international shipping typically takes 5–12 business days depending on the destination.
              </p>
              <p>
                - <strong>Tracking:</strong> Once your package is shipped, you will receive a tracking link via email to monitor your delivery in real-time.
              </p>
            </div>
          </section>

          <hr className="border-gray-100" />

          {/* Section: Returns Policy */}
          <section id="returns" className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span>🔄</span> Returns & Exchanges
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We stand by the quality of our organization products. If you are not completely satisfied with your purchase, we offer a hassle-free <strong>30-day money-back guarantee</strong>.
            </p>

            <div className="space-y-2 text-sm text-gray-600">
              <h3 className="font-semibold text-gray-900">Return Eligibility</h3>
              <p>- Items must be returned in their original packaging and in unused condition.</p>
              <p>- Returns must be initiated within 30 days of the delivery date shown on your tracking link.</p>
              <p>- Promotional items sold as final clearance are not eligible for returns.</p>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <h3 className="font-semibold text-gray-900">How to Initiate a Return</h3>
              <ol className="list-decimal list-inside space-y-1.5">
                <li>Contact us at <a href="mailto:hello@tidycasa.com" className="text-sage-600 hover:underline">hello@tidycasa.com</a> with your Order ID and reason for return.</li>
                <li>Our support team will send you a prepaid return shipping label and instructions.</li>
                <li>Package the item securely and drop it off at the designated carrier location.</li>
                <li>Once we receive and inspect the return, we will issue a full refund to your original payment card (typically processed within 3–5 business days).</li>
              </ol>
            </div>
          </section>

          <hr className="border-gray-100" />

          {/* Contact Support */}
          <div className="text-center bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <p className="text-sm text-gray-500 mb-3">
              Have questions about your package or need help with a return?
            </p>
            <Link href="/contact" className="btn-primary text-xs py-2 px-6">
              Contact Support ✉️
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
