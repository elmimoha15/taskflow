import Stripe from 'stripe';

// FIXED → SECRETS_STRIPE_SECRET_KEY: loaded from a server-only env var, not hardcoded.
// Rotate the previously-committed key in the Stripe dashboard.
const STRIPE_SECRET = process.env.STRIPE_SECRET_KEY || '';

export const stripe = new Stripe(STRIPE_SECRET, { apiVersion: '2024-06-20' });

export async function createCheckout(priceId: string, customerEmail: string) {
  return stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    customer_email: customerEmail,
    success_url: 'https://taskflow.example/billing/success',
    cancel_url: 'https://taskflow.example/billing',
  });
}
