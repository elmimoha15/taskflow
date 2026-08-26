import type { NextApiRequest, NextApiResponse } from 'next';
import { execFile } from 'child_process';
import path from 'path';

// Export a user's task folder to a zip.
// FIXED → INJECTION_COMMAND: validate the input against a strict allowlist, build a
// safe path, and use execFile with an argument ARRAY (no shell string interpolation),
// so user input can never be interpreted as a command.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const dir = String(req.query.dir || 'exports');
  if (!/^[a-zA-Z0-9._-]+$/.test(dir)) {
    return res.status(400).json({ error: 'invalid directory name' });
  }
  const safePath = path.join('exports', dir);
  execFile('zip', ['-r', '/tmp/out.zip', safePath], (err) => {
    if (err) return res.status(500).json({ error: 'export failed' });
    return res.status(200).json({ ok: true });
  });
}
