import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

// ─── Types ───────────────────────────────────────────────────────────────────

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compare_at_price: number | null;
  supplier_price: number;
  category: string;
  description: string;
  images: string[];
  stock: number;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnail: string | null;
  author: string;
  reading_time: number;
  published_at: string;
  created_at: string;
};

export type Subscriber = {
  id: string;
  email: string;
  name: string | null;
  subscribed_at: string;
  confirmed: boolean;
  source: string;
};

export type Cart = {
  id: string;
  email: string;
  items: OrderItem[];
  status: "active" | "completed" | "abandoned";
  created_at: string;
  updated_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  ip_address: string | null;
  created_at: string;
  read: boolean;
};

export type OrderItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

export type Order = {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  items: OrderItem[];
  subtotal: number;
  shipping_fee: number;
  total: number;
  status: string;
  payment_method: string;
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  shipping_address: Record<string, string> | null;
  shipping_method: string | null;
  supplier_cost: number;
  profit: number;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

// ─── Browser Client (public, anon key) ──────────────────────────────────────
// Safe to use in client components. Only has access to data permitted by RLS.

export function createBrowserSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn(
      "Warning: Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY env variables. Falling back to placeholder."
    );
  }

  return createClient(
    supabaseUrl || "https://placeholder-project.supabase.co",
    supabaseAnonKey || "placeholder-anon-key"
  );
}

// ─── Public Client (public, anon key, no cookies) ──────────────────────────
// Safe to use in both Server Components (static generation) and Client Components.
// Does not trigger dynamic rendering because it does not read request cookies.
export function getPublicSupabaseClient() {
  return createBrowserSupabaseClient();
}


// ─── Server Client (for Server Components + API Routes) ──────────────────────
// Uses the user's session cookie for auth context. RLS applies.

export async function createServerSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn(
      "Warning: Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY env variables. Falling back to placeholder."
    );
  }

  const cookieStore = await cookies();

  return createServerClient(
    supabaseUrl || "https://placeholder-project.supabase.co",
    supabaseAnonKey || "placeholder-anon-key",
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // setAll can be called from Server Components where cookies are read-only.
            // Safe to ignore in that context.
          }
        },
      },
    }
  );
}

// ─── Service Role Client (server-only, for admin writes) ─────────────────────
// NEVER expose this client to the browser. Use only in API routes.
// Bypasses RLS — use only when necessary.

export function createServiceRoleClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.warn(
      "Warning: Missing SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL. Falling back to placeholder."
    );
  }

  return createClient(
    supabaseUrl || "https://placeholder-project.supabase.co",
    supabaseServiceKey || "placeholder-service-key",
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
