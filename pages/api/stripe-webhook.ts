import type { NextApiRequest, NextApiResponse } from 'next';
import { stripe } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Stripe webhook receiver.
// FIXED → API_WEBHOOK_UNVERIFIED: the signature is verified with
//         stripe.webhooks.constructEvent before the payload is trusted.
// FIXED → API_WEBHOOK_NO_IDEMPOTENCY: each event.id is recorded in webhook_events and
//         a replayed event is skipped, so side effects apply at most once.
export const config = { api: { bodyParser: false } };

async function readRawBody(req: NextApiRequest): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const raw = await readRawBody(req);
  const sig = req.headers['stripe-signature'] as string;

  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET || '');
  } catch {
    return res.status(400).json({ error: 'invalid signature' });
  }

  // Idempotency guard: skip if we've already processed this event.id.
  const { data: seen } = await supabaseAdmin.from('webhook_events').select('id').eq('id', event.id).maybeSingle();
  if (seen) return res.status(200).json({ received: true, duplicate: true });
  await supabaseAdmin.from('webhook_events').insert({ id: event.id });

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as { client_reference_id?: string };
    await supabaseAdmin.from('subscriptions').upsert({ user_id: session.client_reference_id, status: 'active', plan: 'pro' });
    await supabaseAdmin.from('profiles').update({ plan: 'pro' }).eq('id', session.client_reference_id);
  }

  return res.status(200).json({ received: true });
}
