import Stripe from 'stripe';

// [Veilguard test fixture] VULN → SECRETS_STRIPE_SECRET_KEY: live secret key hardcoded in source.
const STRIPE_SECRET = 'sk_live_51NzQ8fK2aXbYcZdWeRfTgHjKmpQ7rStUvWx';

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
