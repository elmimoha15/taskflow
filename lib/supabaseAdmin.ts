import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';

// FIXED → SECRETS_SUPABASE_SERVICE_ROLE_JWT: the service-role key is loaded from a
// server-only env var (never hardcoded, never shipped to the client). Rotate the
// previously-committed key in the Supabase dashboard.
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
