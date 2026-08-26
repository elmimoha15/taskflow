import type { NextApiRequest, NextApiResponse } from 'next';
import { exec } from 'child_process';

// Export a user's task folder to a zip. [Veilguard test fixture — NEW vuln]
// VULN → INJECTION_COMMAND: a request value is concatenated into a shell command,
//        so an attacker can run arbitrary commands on the server.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const dir = String(req.query.dir || 'exports');
  exec('zip -r /tmp/out.zip ' + dir, (err) => {
    if (err) return res.status(500).json({ error: 'export failed' });
    return res.status(200).json({ ok: true });
  });
}
