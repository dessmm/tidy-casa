import Stripe from "stripe";

// Initialize Stripe backend client
const stripeSecretKey = process.env.STRIPE_SECRET_KEY || "sk_test_placeholder_key";

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: "2024-04-10" as unknown as never,
  typescript: true,
});
