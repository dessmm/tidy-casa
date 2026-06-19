# 🏠 TIDY CASA — Home Organization Store Philippines

A production-ready, full-stack dropshipping e-commerce website built with **Next.js 14**, **Supabase**, **Tailwind CSS**, **Brevo email marketing**, and **PayMongo** payment processing.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS with custom brand tokens |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL + Row Level Security) |
| Auth | Supabase Auth |
| Email | Brevo (Sendinblue) REST API |
| Payments | PayMongo (GCash, Maya, Cards) |
| Hosting | Vercel |

---

## Quick Start

### 1. Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project (free tier works)
- A [Brevo](https://brevo.com) account (free tier: 300 emails/day)
- A [PayMongo](https://paymongo.com) account (optional — for live payments)

### 2. Clone & Install

```bash
git clone <your-repo>
cd web
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
# Edit .env.local and fill in your actual values
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase service role key (keep secret!)
- `CSRF_SECRET` — A random 32+ character secret (generate with `openssl rand -hex 32`)
- `BREVO_API_KEY` — Your Brevo API key
- `FREE_PDF_URL` — Public URL to your "10 Hacks" PDF

### 4. Set Up Supabase Database

In the [Supabase SQL Editor](https://supabase.com/dashboard), run these files in order:

```sql
-- 1. Create all tables with RLS
\i supabase/schema.sql

-- 2. Populate sample products and blog posts
\i supabase/seed.sql
```

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
/app
  /page.tsx              — Homepage
  /shop/page.tsx         — Product listing with filters
  /shop/[slug]/page.tsx  — Product detail with JSON-LD
  /blog/page.tsx         — Blog listing
  /blog/[slug]/page.tsx  — Blog post with Article JSON-LD
  /about/page.tsx        — About us
  /contact/page.tsx      — Contact form (rate-limited, CSRF-protected)
  /thank-you/page.tsx    — Email subscription confirmation
  /checkout/page.tsx     — Full checkout with PayMongo
  /api/csrf/route.ts     — CSRF token endpoint
  /api/contact/route.ts  — Contact form handler
  /api/subscribe/route.ts — Email opt-in handler
  /api/products/route.ts  — Products API with filters
  /api/products/[slug]/   — Single product API
  /api/checkout/route.ts  — Order creation + PayMongo
  /sitemap.ts            — Auto-generated sitemap.xml
  /robots.ts             — robots.txt

/components
  Navbar.tsx             — Sticky nav with cart dropdown
  Footer.tsx             — Dark footer with newsletter
  ProductCard.tsx        — Product card + skeleton loader
  BlogCard.tsx           — Blog post card
  EmailOptIn.tsx         — Subscribe form component
  ContactForm.tsx        — CSRF-protected contact form
  CartContext.tsx        — Cart state with localStorage

/lib
  supabase.ts            — Supabase client factory (browser/server/service)
  supabase-middleware.ts — Session refresh for middleware
  brevo.ts               — Brevo email REST API client
  validations.ts         — Zod schemas for all forms
  csrf.ts                — JWT-based CSRF token system
  rateLimit.ts           — In-memory sliding window rate limiter
  sanitize.ts            — XSS sanitization (DOMPurify)

/supabase
  schema.sql             — All tables, RLS policies, indexes
  seed.sql               — Sample products and blog posts

/middleware.ts           — Security headers + session refresh
```

---

## Security Features

- ✅ **CSRF Protection** — Signed JWT tokens (via `jose`) on all POST routes
- ✅ **Rate Limiting** — Sliding window limiter (5/min on contact, 3/min on subscribe)
- ✅ **Input Validation** — Zod schemas on every API route
- ✅ **XSS Prevention** — DOMPurify sanitizes all user input
- ✅ **SQL Injection** — Only parameterized Supabase queries
- ✅ **Row Level Security** — RLS enabled on all Supabase tables
- ✅ **Security Headers** — CSP, X-Frame-Options, X-XSS-Protection, HSTS
- ✅ **Env Variables** — No secrets in code; all in `.env.local`

---

## Deployment to Vercel

1. Push to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add all `.env.local` variables in Vercel's Environment Variables settings
4. Deploy! Vercel auto-detects Next.js

---

## PayMongo Integration

To enable GCash/Maya/card payments:

1. Sign up at [PayMongo Dashboard](https://dashboard.paymongo.com)
2. Get your test keys (start with `pk_test_` and `sk_test_`)
3. Add to `.env.local`:
   ```
   PAYMONGO_SECRET_KEY=sk_test_xxxx
   NEXT_PUBLIC_PAYMONGO_PUBLIC_KEY=pk_test_xxxx
   ```
4. Test with PayMongo's test GCash: use any GCash number in test mode

---

## Color Palette

| Token | Value | Use |
|---|---|---|
| `sage-400` | `#87A878` | Primary brand color |
| `beige-200` | `#F5F0E8` | Secondary / background |
| `gray-900` | `#111827` | Footer background |

---

## Support

- Email: hello@tidycasa.ph
- Facebook: @tidycasaph
- Instagram: @tidycasa.ph
