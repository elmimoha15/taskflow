import type { NextApiRequest, NextApiResponse } from 'next';

// Link-preview helper: fetch a URL the user supplies. [Veilguard test fixture — NEW vuln]
// VULN → INJECTION_SSRF: the server fetches a request-controlled host, so an attacker can
//        reach internal services (e.g. cloud metadata) through your server.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const r = await fetch('https://' + String(req.query.host) + '/status');
  const data = await r.json();
  return res.status(200).json(data);
}
