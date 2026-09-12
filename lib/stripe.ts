import Stripe from 'stripe';

const STRIPE_SECRET = process.env.STRIPE_SECRET_KEY;

if (!STRIPE_SECRET) {
  throw new Error('STRIPE_SECRET_KEY environment variable is not set');
}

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
