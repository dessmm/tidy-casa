"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";
import AnnouncementBar from "./AnnouncementBar";

const navLinks = [
  { href: "/",             label: "Home"        },
  { href: "/shop",         label: "Shop"        },
  { href: "/#collections",  label: "Collections" },
  { href: "/blog",         label: "Blog"        },
  { href: "/about",        label: "About"       },
  { href: "/contact",      label: "Contact"     },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, items, removeItem, subtotal } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [authTab, setAuthTab] = useState<"signin" | "signup">("signin");
  const [scrolled, setScrolled] = useState(false);

  const cartRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  // Detect scroll for backdrop blur and background transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close elements on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      if (cartRef.current && !cartRef.current.contains(target)) {
        setCartOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(target)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "translate-y-[-37px]" : "translate-y-0"
        }`}
      >
        {/* Announcement Bar Wrapper */}
        <AnnouncementBar />

        {/* Navbar */}
        <nav
          className={`w-full transition-all duration-300 ${
            scrolled
              ? "bg-white shadow-md py-3 border-b border-gray-100"
              : "bg-[#F5F0E8]/90 backdrop-blur-md py-5"
          }`}
          aria-label="Main navigation"
        >
          <div className="container-narrow flex items-center justify-between">
            {/* Logo Left */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="Tidy Casa — Home"
            >
              <div className="w-9 h-9 bg-[#87A878] rounded-xl flex items-center justify-center shadow-sm group-hover:bg-[#6a9160] transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9,22 9,12 15,12 15,22" />
                </svg>
              </div>
              <span className="font-display font-bold text-2xl text-gray-900 tracking-tight">
                Tidy <span className="text-[#87A878]">Casa</span>
              </span>
            </Link>

            {/* Navigation Links Center */}
            <ul className="hidden md:flex items-center gap-2" role="list">
              {navLinks.map(({ href, label }) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        isActive
                          ? "text-[#87A878] bg-[#87A878]/10"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search Toggle */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                  aria-label="Search site"
                  aria-expanded={searchOpen}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>

                {searchOpen && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-fade-in">
                    <form onSubmit={handleSearchSubmit} className="relative">
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="form-input pr-10 py-2"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                      </button>
                    </form>
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Popular Searches
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Bins", "Kitchen", "Closet", "Cable"].map((tag) => (
                          <Link
                            key={tag}
                            href={`/shop?search=${tag}`}
                            onClick={() => setSearchOpen(false)}
                            className="text-xs bg-gray-50 hover:bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md transition-colors"
                          >
                            {tag}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Account Profile Toggle */}
              <div className="relative" ref={accountRef}>
                <button
                  onClick={() => setAccountOpen(!accountOpen)}
                  className="flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                  aria-label="User Account"
                  aria-expanded={accountOpen}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </button>

                {accountOpen && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-5 z-50 animate-fade-in">
                    <div className="flex border-b border-gray-100 mb-4 pb-1">
                      <button
                        onClick={() => setAuthTab("signin")}
                        className={`flex-1 text-center pb-2 text-sm font-semibold transition-colors ${
                          authTab === "signin"
                            ? "text-[#87A878] border-b-2 border-[#87A878]"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => setAuthTab("signup")}
                        className={`flex-1 text-center pb-2 text-sm font-semibold transition-colors ${
                          authTab === "signup"
                            ? "text-[#87A878] border-b-2 border-[#87A878]"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        Sign Up
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        alert("Authentication coming soon!");
                        setAccountOpen(false);
                      }}
                      className="space-y-3"
                    >
                      {authTab === "signup" && (
                        <div>
                          <label className="form-label">Full Name</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            className="form-input py-1.5"
                            required
                          />
                        </div>
                      )}
                      <div>
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          className="form-input py-1.5"
                          required
                        />
                      </div>
                      <div>
                        <label className="form-label">Password</label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="form-input py-1.5"
                          required
                        />
                      </div>
                      <button type="submit" className="btn-primary w-full py-2 mt-2">
                        {authTab === "signin" ? "Sign In" : "Create Account"}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Cart Button */}
              <div className="relative" ref={cartRef}>
                <button
                  id="cart-button"
                  onClick={() => setCartOpen((o) => !o)}
                  className="relative flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                  aria-label={`Shopping cart — ${itemCount} item${
                    itemCount !== 1 ? "s" : ""
                  }`}
                  aria-expanded={cartOpen}
                  aria-haspopup="dialog"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 01-8 0" />
                  </svg>
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-[#87A878] text-white text-xs font-bold rounded-full flex items-center justify-center px-1 leading-none">
                      {itemCount > 99 ? "99+" : itemCount}
                    </span>
                  )}
                </button>

                {/* Cart Dropdown */}
                {cartOpen && (
                  <div
                    role="dialog"
                    aria-label="Shopping cart"
                    className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in"
                  >
                    <div className="p-4 border-b border-gray-100">
                      <h2 className="font-semibold text-gray-900">
                        Cart{" "}
                        <span className="text-gray-400 font-normal text-sm">
                          ({itemCount} {itemCount === 1 ? "item" : "items"})
                        </span>
                      </h2>
                    </div>

                    {items.length === 0 ? (
                      <div className="py-10 text-center">
                        <div className="text-4xl mb-3">🛒</div>
                        <p className="text-gray-500 text-sm">Your cart is empty</p>
                        <Link
                          href="/shop"
                          onClick={() => setCartOpen(false)}
                          className="mt-4 inline-block btn-primary text-sm py-2 px-5"
                        >
                          Shop Now
                        </Link>
                      </div>
                    ) : (
                      <>
                        <ul className="max-h-60 overflow-y-auto divide-y divide-gray-50">
                          {items.map((item) => (
                            <li
                              key={item.productId}
                              className="flex items-center gap-3 p-3 hover:bg-gray-50"
                            >
                              {item.image && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                                />
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {item.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  Qty: {item.quantity} × ${item.price.toFixed(2)}
                                </p>
                              </div>
                              <button
                                onClick={() => removeItem(item.productId)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                aria-label={`Remove ${item.name} from cart`}
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  aria-hidden="true"
                                >
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            </li>
                          ))}
                        </ul>

                        <div className="p-4 bg-[#F5F0E8] border-t border-gray-100">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm text-gray-600">Subtotal</span>
                            <span className="font-semibold text-gray-900">
                              ${subtotal.toFixed(2)}
                            </span>
                          </div>
                          <Link
                            href="/cart"
                            onClick={() => setCartOpen(false)}
                            className="btn-primary w-full text-center"
                          >
                            View Cart & Checkout
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-button"
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav
            id="mobile-menu"
            className="md:hidden bg-white border-t border-gray-100 px-4 py-4 shadow-lg"
            aria-label="Mobile navigation"
          >
            <ul className="flex flex-col gap-1" role="list">
              {navLinks.map(({ href, label }) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[#87A878] bg-[#87A878]/5"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Spacer to push content down below the sticky header when not scrolled */}
      <div className="h-[105px] md:h-[113px] bg-[#F5F0E8]" />
    </>
  );
}
