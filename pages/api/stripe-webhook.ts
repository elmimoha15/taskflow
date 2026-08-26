import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Stripe webhook receiver. [Veilguard test fixture]
// VULN → API_WEBHOOK_UNVERIFIED: the Stripe signature is never checked with
//        stripe.webhooks.constructEvent — the raw payload is trusted as-is.
// VULN → API_WEBHOOK_NO_IDEMPOTENCY: grants a paid plan with no event-dedupe guard,
//        so a replayed webhook re-applies the side effect.
export const config = { api: { bodyParser: false } };

async function readRawBody(req: NextApiRequest): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString('utf8');
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const raw = await readRawBody(req);
  const event = JSON.parse(raw); // no signature verification

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    await supabaseAdmin.from('subscriptions').upsert({
      user_id: session.client_reference_id,
      status: 'active',
      plan: 'pro',
    });
    await supabaseAdmin
      .from('profiles')
      .update({ plan: 'pro', credits: 1000 })
      .eq('id', session.client_reference_id);
  }

  return res.status(200).json({ received: true });
}
