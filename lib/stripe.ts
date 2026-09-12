import Stripe from 'stripe';

// SEEDED VULN → SECRETS_STRIPE_SECRET_KEY: live secret key hardcoded in source (test-only fake value).
const STRIPE_SECRET = 'sk_live_51Qx7RtGmFAKE00abc123def456ghi789jkl012mno345pqr678stu';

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
