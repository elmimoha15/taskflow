import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// [Veilguard test fixture] Update the current user's profile.
// VULN → AUTH_MISSING_CHECK: no session/auth verification before a mutation.
// VULN → API_MASS_ASSIGNMENT: privileged fields (role, plan, credits, is_admin) taken
//        straight from the request body, letting a user escalate their own account.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' });

  const updated = await supabaseAdmin
    .from('profiles')
    .update({
      display_name: req.body.displayName,
      role: req.body.role,
      plan: req.body.plan,
      credits: req.body.credits,
      is_admin: req.body.isAdmin,
    })
    .eq('id', req.body.userId);

  return res.status(200).json({ ok: true, updated });
}
