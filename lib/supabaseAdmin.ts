import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://REPLACE_ME.supabase.co';

// [Veilguard test fixture] VULN → SECRETS_SUPABASE_SERVICE_ROLE_JWT: service_role key
// hardcoded in source. This bypasses Row Level Security — it must never ship to the client
// or be committed.
const SERVICE_ROLE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmbG93ZGVtb3JlZjAxIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoyMDAwMDAwMDAwfQ.fak3S1gNoTr34Ld0NotUse7hisT0k3nAnywh3reXyZ0123456789ab';

export const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
