import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

// Audit report by actor.
// FIXED → INJECTION_SQL: parameterized query — the request value is bound as $1.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const actor = String(req.query.actor || '');
  const rows = await query('SELECT * FROM audit_logs WHERE actor = $1', [actor]);
  return res.status(200).json({ rows });
}
