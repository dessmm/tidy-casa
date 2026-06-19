import { z } from "zod";

// ─── Contact Form ────────────────────────────────────────────────────────────

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .regex(/^[a-zA-Z\s\-'.ÑñÁáÉéÍíÓóÚú]+$/, "Name contains invalid characters"),

  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long")
    .toLowerCase(),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be under 2000 characters"),

  csrfToken: z
    .string()
    .min(1, "Invalid request — please refresh the page"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// ─── Email Opt-In / Subscribe ────────────────────────────────────────────────

export const subscribeSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be under 100 characters")
    .optional(),

  email: z
    .string()
    .email("Please enter a valid email address")
    .max(254, "Email address is too long")
    .toLowerCase(),
});

export type SubscribeData = z.infer<typeof subscribeSchema>;

// ─── Product Filters / Query Params ─────────────────────────────────────────

export const productQuerySchema = z.object({
  category: z
    .enum([
      "Storage & Bins",
      "Kitchen Organizers",
      "Closet & Wardrobe",
      "Desk & Cable Management",
    ])
    .optional(),

  search: z
    .string()
    .max(200, "Search query too long")
    .optional()
    .transform((val) => val?.trim()),

  sort: z
    .enum(["newest", "price_asc", "price_desc"])
    .optional()
    .default("newest"),

  page: z
    .string()
    .optional()
    .transform((val) => (val ? Math.max(1, parseInt(val, 10)) : 1)),

  limit: z
    .string()
    .optional()
    .transform((val) => Math.min(48, Math.max(1, parseInt(val ?? "12", 10)))),
});

export type ProductQuery = z.infer<typeof productQuerySchema>;

// ─── Checkout / Order ────────────────────────────────────────────────────────

export const checkoutSchema = z.object({
  customerName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(150),

  customerEmail: z
    .string()
    .email("Please enter a valid email")
    .max(254)
    .toLowerCase(),

  customerPhone: z
    .string()
    .min(5, "Phone number is too short")
    .max(25, "Phone number is too long")
    .optional(),

  shippingAddress: z.object({
    line1:    z.string().min(5, "Street address required").max(200),
    line2:    z.string().max(200).optional(),
    city:     z.string().min(2, "City required").max(100),
    state:    z.string().min(2, "State/Province required").max(100),
    zipCode:  z.string().min(3, "Postal code must be at least 3 characters").max(15),
    country:  z.string().length(2, "Country code must be a 2-character ISO code"),
  }),

  paymentMethod: z.enum(["card", "stripe"]),

  notes: z.string().max(500).optional(),
});

export type CheckoutData = z.infer<typeof checkoutSchema>;

// ─── Cart Item ───────────────────────────────────────────────────────────────

export const cartItemSchema = z.object({
  productId: z.string().uuid(),
  slug:      z.string().min(1),
  name:      z.string().min(1).max(200),
  price:     z.number().nonnegative(),
  quantity:  z.number().int().min(1).max(99),
  image:     z.string().url().optional(),
});

export type CartItem = z.infer<typeof cartItemSchema>;
