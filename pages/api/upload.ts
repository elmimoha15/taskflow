import type { NextApiRequest, NextApiResponse } from 'next';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Attachment upload.
// FIXED → BUSINESS_INSECURE_UPLOAD: allowlist MIME types AND enforce a max size.
export const config = { api: { bodyParser: false } };

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'application/pdf'];
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB size limit

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const contentType = String(req.headers['content-type'] || '');
  if (!ALLOWED_TYPES.includes(contentType)) {
    return res.status(415).json({ error: 'unsupported file type' });
  }

  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BYTES) return res.status(413).json({ error: 'file too large (max 5MB)' });
    chunks.push(chunk as Buffer);
  }
  const fileBuffer = Buffer.concat(chunks);

  const name = (req.headers['x-filename'] as string) || 'file';
  const key = `uploads/${Date.now()}-${name}`;
  const { data, error } = await supabaseAdmin.storage.from('attachments').upload(key, fileBuffer, { contentType });
  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json({ path: data?.path });
}
