import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

// Update the current user's profile.
// FIXED → AUTH_MISSING_CHECK: authenticate the caller (getUser) and 401 if not signed in.
// FIXED → API_MASS_ASSIGNMENT: only an allowlist of user-editable fields is written;
//         privileged fields (role, plan, credits, is_admin) are never taken from the body.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return res.status(401).json({ error: 'unauthorized' });

  // Allowlist: only the display name is user-editable; scoped to the caller's own row.
  const updated = await supabase
    .from('profiles')
    .update({ display_name: req.body?.displayName })
    .eq('id', user.id);

  return res.status(200).json({ ok: true, updated });
}
