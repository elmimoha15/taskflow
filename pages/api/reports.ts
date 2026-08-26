import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '@/lib/db';

// Audit report by actor. [Veilguard test fixture — NEW vuln for the email test]
// VULN → INJECTION_SQL: request value concatenated straight into the SQL string.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const actor = String(req.query.actor || '');
  const rows = await query('SELECT * FROM audit_logs WHERE actor = ' + actor);
  return res.status(200).json({ rows });
}
