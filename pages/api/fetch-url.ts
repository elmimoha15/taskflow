import type { NextApiRequest, NextApiResponse } from 'next';

// Link-preview helper.
// FIXED → INJECTION_SSRF: only fetch from an explicit allowlist of trusted hosts —
// user input selects a key, never the URL. Blocks link-local/private ranges by
// construction (nothing outside the allowlist is reachable).
const ALLOWED: Record<string, string> = {
  status: 'https://status.taskflow.example',
  docs: 'https://docs.taskflow.example',
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const key = String(req.query.host || '');
  const base = ALLOWED[key];
  if (!base) return res.status(400).json({ error: 'unknown host' });
  const r = await fetch(`${base}/status`);
  const data = await r.json();
  return res.status(200).json(data);
}
