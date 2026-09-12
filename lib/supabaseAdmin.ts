import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';

// SEEDED VULN → SECRETS_SUPABASE_SERVICE_ROLE_JWT: service-role key hardcoded in source
// (test-only fake JWT). This key bypasses all RLS and must never live in the codebase.
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicmVmIjoid2l0emxmZmVncmxmdHZqZHRkcHoiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjIwMDAwMDAwMDB9.FAKESIGNATUREnotarealkeyFORtestingONLY0000';

export const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
