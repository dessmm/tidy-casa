import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tidycasa.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TIDY CASA — Premium Home Organization Store",
    template: "%s | TIDY CASA",
  },
  description:
    "Shop premium home organization products. Storage bins, kitchen organizers, closet solutions, and cable management — delivered worldwide.",
  keywords: [
    "home organization",
    "storage bins",
    "closet organizer",
    "kitchen organizer",
    "cable management",
    "tidy casa",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "TIDY CASA",
    title: "TIDY CASA — Premium Home Organization Store",
    description:
      "Premium home organization products. Clean, minimal, and beautifully designed.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "TIDY CASA — Home Organization Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TIDY CASA — Premium Home Organization Store",
    description:
      "Premium home organization products. Clean, minimal, and beautifully designed.",
    images: [`${siteUrl}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": `${siteUrl}`,
      "en-GB": `${siteUrl}?locale=en-gb`,
      "en-AU": `${siteUrl}?locale=en-au`,
      "en-CA": `${siteUrl}?locale=en-ca`,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-white text-gray-900 antialiased">
        <CartProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
