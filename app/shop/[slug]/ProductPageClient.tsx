"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCart } from "@/components/CartContext";
import ProductCard from "@/components/ProductCard";
// SKELETON LOADER
import ProductPageSkeleton from "@/components/skeletons/ProductPageSkeleton";
import { Product } from "@/lib/supabase";

type ProductPageClientProps = {
  slug: string;
};

type ShippingRate = {
  id: string;
  carrier: string;
  service: string;
  rate: string;
  delivery_days?: number | null;
};

export default function ProductPageClient({ slug }: ProductPageClientProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem, isInCart } = useCart();

  const [estCountry, setEstCountry] = useState("US");
  const [estZip, setEstZip] = useState("");
  const [estCity, setEstCity] = useState("");
  const [estState, setEstState] = useState("");
  const [estRates, setEstRates] = useState<ShippingRate[] | null>(null);
  const [estLoading, setEstLoading] = useState(false);
  const [estError, setEstError] = useState("");

  const handleEstimateShipping = async () => {
    if (!product) return;
    if (!estZip || !estCity || !estState) {
      setEstError("Please enter city, state/province, and ZIP code.");
      return;
    }
    setEstLoading(true);
    setEstError("");
    setEstRates(null);
    try {
      const res = await fetch("/api/shipping/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: {
            street1: "1 Main St",
            city: estCity,
            state: estState,
            zip: estZip,
            country: estCountry,
          },
          items: [{ quantity, slug: product.slug }],
        }),
      });
      const data = await res.json();
      if (res.ok && data.rates) {
        setEstRates(data.rates);
      } else {
        setEstError(data.error ?? "Failed to calculate rates.");
      }
    } catch {
      setEstError("Network error calculating shipping rates.");
    } finally {
      setEstLoading(false);
    }
  };

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => {
        if (r.status === 404) {
          notFound();
        }
        return r.json();
      })
      .then((data) => {
        setProduct(data.product);
        setRelated(data.related ?? []);
      })
      .catch(() => notFound())
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images?.[0],
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  // SKELETON LOADER
  if (loading) {
    return <ProductPageSkeleton />;
  }

  if (!product) return null;

  const placeholderImage = "https://placehold.co/800x800/f5f0e8/87a878?text=TIDY+CASA";
  const images = product.images?.length ? product.images : [placeholderImage];
  const isOutOfStock = product.stock === 0;
  const alreadyInCart = isInCart(product.id);
  const discountPercent = product.compare_at_price && product.compare_at_price > product.price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : null;

  // JSON-LD for product
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: isOutOfStock
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com"}/shop/${product.slug}`,
    },
    brand: { "@type": "Brand", name: "TIDY CASA" },
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="bg-beige-100 border-b border-beige-200 py-3" aria-label="Breadcrumb">
        <ol className="container-narrow flex items-center gap-2 text-sm text-gray-500" role="list">
          <li><Link href="/" className="hover:text-sage-600 transition-colors">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link href="/shop" className="hover:text-sage-600 transition-colors">Shop</Link></li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-sage-600 transition-colors">
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li className="text-gray-900 font-medium truncate max-w-[200px]">{product.name}</li>
        </ol>
      </nav>

      <div className="container-narrow py-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-beige-100 shadow-card">
              <Image
                src={images[selectedImageIndex]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {discountPercent && (
                <div className="absolute top-4 left-4">
                  <span className="badge bg-sage-400 text-white">−{discountPercent}%</span>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImageIndex(i)}
                    className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      i === selectedImageIndex
                        ? "border-sage-400 shadow-sage"
                        : "border-transparent hover:border-sage-200"
                    }`}
                    aria-label={`View image ${i + 1}`}
                    aria-pressed={i === selectedImageIndex}
                  >
                    <Image src={img} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Category */}
            <p className="text-xs font-semibold text-sage-600 uppercase tracking-widest mb-2">
              {product.category}
            </p>

            {/* Name */}
            <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
              {product.compare_at_price && product.compare_at_price > product.price && (
                <span className="text-lg text-gray-400 line-through">
                  ${product.compare_at_price.toFixed(2)}
                </span>
              )}
              {discountPercent && (
                <span className="badge badge-sage">Save {discountPercent}%</span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              {isOutOfStock ? (
                <span className="flex items-center gap-2 text-sm font-medium text-red-600">
                  <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                  Out of Stock
                </span>
              ) : product.stock <= 5 ? (
                <span className="flex items-center gap-2 text-sm font-medium text-amber-600">
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                  Low Stock — Only {product.stock} left
                </span>
              ) : (
                <span className="flex items-center gap-2 text-sm font-medium text-green-700">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                  In Stock
                </span>
              )}
            </div>

            {/* Description */}
            <div className="text-gray-600 leading-relaxed mb-8 text-sm md:text-base">
              {product.description}
            </div>

            {/* Quantity + Actions */}
            {!isOutOfStock && (
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <label htmlFor="quantity" className="text-sm font-medium text-gray-700">
                    Quantity
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      id="quantity"
                      min={1}
                      max={Math.min(product.stock, 99)}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(
                          Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1))
                        )
                      }
                      className="w-14 text-center border-x border-gray-200 py-2 text-sm font-semibold focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity((q) => Math.min(product.stock, 99, q + 1))}
                      className="w-10 h-10 flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    id="add-to-cart-button"
                    onClick={handleAddToCart}
                    className={`flex-1 btn-primary py-3.5 text-base transition-all ${
                      addedToCart ? "bg-green-600 hover:bg-green-600" : ""
                    }`}
                  >
                    {addedToCart
                      ? "✓ Added to Cart!"
                      : alreadyInCart
                      ? "Add More to Cart"
                      : "Add to Cart 🛒"}
                  </button>
                  <Link
                    href="/cart"
                    id="buy-now-button"
                    onClick={handleAddToCart}
                    className="flex-1 btn-secondary py-3.5 text-base text-center"
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            )}

            {isOutOfStock && (
              <button disabled className="btn-primary py-3.5 opacity-50 cursor-not-allowed">
                Out of Stock
              </button>
            )}

            {/* Shipping Estimator Widget */}
            <div className="mt-8 pt-6 border-t border-gray-100 bg-beige-50 rounded-2xl p-4 border border-beige-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-1.5">
                <span>🚚</span> Estimate Shipping Cost
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label htmlFor="est-country" className="sr-only">Country</label>
                  <select
                    id="est-country"
                    value={estCountry}
                    onChange={(e) => setEstCountry(e.target.value)}
                    className="form-input text-xs py-2 bg-white border-gray-200"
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
                  <label htmlFor="est-zip" className="sr-only">ZIP / Postal Code</label>
                  <input
                    type="text"
                    id="est-zip"
                    placeholder="ZIP/Postal Code"
                    value={estZip}
                    onChange={(e) => setEstZip(e.target.value)}
                    className="form-input text-xs py-2 border-gray-200"
                  />
                </div>
                <div>
                  <label htmlFor="est-city" className="sr-only">City</label>
                  <input
                    type="text"
                    id="est-city"
                    placeholder="City"
                    value={estCity}
                    onChange={(e) => setEstCity(e.target.value)}
                    className="form-input text-xs py-2 border-gray-200"
                  />
                </div>
                <div>
                  <label htmlFor="est-state" className="sr-only">State / Province</label>
                  <input
                    type="text"
                    id="est-state"
                    placeholder="State/Province"
                    value={estState}
                    onChange={(e) => setEstState(e.target.value)}
                    className="form-input text-xs py-2 border-gray-200"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={handleEstimateShipping}
                disabled={estLoading}
                className="w-full btn-secondary text-xs py-2 text-center disabled:opacity-60"
              >
                {estLoading ? "Calculating..." : "Calculate Shipping"}
              </button>

              {estError && (
                <p className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded-lg" role="alert">
                  ⚠️ {estError}
                </p>
              )}

              {estRates && (
                <ul className="mt-3 space-y-2 border border-beige-200 rounded-xl p-3 bg-white max-h-32 overflow-y-auto">
                  {estRates.map((rate) => (
                    <li key={rate.id} className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-medium text-gray-700">{rate.carrier} - {rate.service}</span>
                        {rate.delivery_days && (
                          <span className="text-gray-400 block text-[10px]">Est. delivery: {rate.delivery_days} days</span>
                        )}
                      </div>
                      <span className="font-bold text-gray-900">${Number(rate.rate).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Reassurance */}
            <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-3 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <span>🚚</span> Free shipping on orders over $75
              </div>
              <div className="flex items-center gap-2">
                <span>🔄</span> 30-day money-back guarantee
              </div>
              <div className="flex items-center gap-2">
                <span>🔒</span> Secure checkout via Stripe
              </div>
              <div className="flex items-center gap-2">
                <span>🌍</span> 24/7 Global support
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading">
            <h2
              id="related-heading"
              className="font-display text-2xl font-bold text-gray-900 mb-6"
            >
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p: Product) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
