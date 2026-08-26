import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Attachment upload. [Veilguard test fixture]
// VULN → BUSINESS_INSECURE_UPLOAD: no file-type allowlist and no size limit — any file,
//        any size, is accepted and stored.
export const config = { api: { bodyParser: false } };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const fileBuffer = Buffer.concat(chunks);

  const name = (req.headers['x-filename'] as string) || 'file';
  const key = `uploads/${Date.now()}-${name}`;

  const { data, error } = await supabaseAdmin.storage.from('attachments').upload(key, fileBuffer);
  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json({ path: data?.path });
}
