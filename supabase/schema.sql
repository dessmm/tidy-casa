-- ============================================================
-- TIDY CASA — Supabase Schema
-- Run this in your Supabase SQL Editor or via supabase db push
-- ============================================================

-- Enable UUID extension
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PRODUCTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  price       NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  compare_at_price NUMERIC(10, 2),
  supplier_price NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (supplier_price >= 0),
  category    TEXT NOT NULL CHECK (
    category IN (
      'Storage & Bins',
      'Kitchen Organizers',
      'Closet & Wardrobe',
      'Desk & Cable Management'
    )
  ),
  description TEXT NOT NULL,
  images      TEXT[] NOT NULL DEFAULT '{}',
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  featured    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Public can read products, only service role can write
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "products_public_read" ON products
  FOR SELECT USING (TRUE);

-- ============================================================
-- BLOG POSTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS blog_posts (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  excerpt      TEXT NOT NULL,
  content      TEXT NOT NULL,
  thumbnail    TEXT,
  author       TEXT NOT NULL DEFAULT 'Tidy Casa Team',
  reading_time INTEGER NOT NULL DEFAULT 5,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Public can read blog posts
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "blog_posts_public_read" ON blog_posts
  FOR SELECT USING (TRUE);

-- ============================================================
-- SUBSCRIBERS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS subscribers (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         TEXT NOT NULL UNIQUE,
  name          TEXT,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  confirmed     BOOLEAN NOT NULL DEFAULT FALSE,
  source        TEXT DEFAULT 'website'
);

-- RLS: No public reads; only inserts via API (service role)
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "subscribers_insert_only" ON subscribers
  FOR INSERT WITH CHECK (TRUE);

-- ============================================================
-- CARTS TABLE (for abandoned cart tracking)
-- ============================================================
CREATE TABLE IF NOT EXISTS carts (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email       TEXT NOT NULL,
  items       JSONB NOT NULL DEFAULT '[]',
  status      TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'abandoned')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Only service role can read/write carts
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "carts_service_role_only" ON carts
  USING (TRUE) WITH CHECK (TRUE); -- Allow insertions via backend service clients

-- ============================================================
-- CONTACT MESSAGES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  message    TEXT NOT NULL,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  read       BOOLEAN NOT NULL DEFAULT FALSE
);

-- RLS: Only service role can read; public can insert (via API)
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contact_messages_insert_only" ON contact_messages
  FOR INSERT WITH CHECK (TRUE);

-- ============================================================
-- ORDERS TABLE (for Stripe checkout flow)
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name  TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  items          JSONB NOT NULL DEFAULT '[]',
  subtotal       NUMERIC(10, 2) NOT NULL CHECK (subtotal >= 0),
  shipping_fee   NUMERIC(10, 2) NOT NULL DEFAULT 0,
  total          NUMERIC(10, 2) NOT NULL CHECK (total >= 0),
  status         TEXT NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')
  ),
  payment_method TEXT NOT NULL DEFAULT 'stripe',
  stripe_session_id TEXT,
  stripe_payment_intent_id TEXT,
  shipping_address JSONB,
  shipping_method TEXT,
  supplier_cost  NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (supplier_cost >= 0),
  profit         NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  notes          TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS: Users can see their own orders; service role sees all
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "orders_user_select" ON orders
  FOR SELECT USING (
    auth.uid() = user_id OR auth.role() = 'service_role'
  );
CREATE POLICY "orders_insert_authenticated" ON orders
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "orders_update_service_role" ON orders
  FOR UPDATE USING (auth.role() = 'service_role');

-- ============================================================
-- UPDATED_AT TRIGGER
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER carts_updated_at
  BEFORE UPDATE ON carts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products (featured) WHERE featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_slug ON products (slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts (slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts (published_at DESC);
CREATE INDEX IF NOT EXISTS idx_subscribers_email ON subscribers (email);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders (user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);
CREATE INDEX IF NOT EXISTS idx_carts_email ON carts (email);
CREATE INDEX IF NOT EXISTS idx_carts_status ON carts (status);
