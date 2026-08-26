import { createClient } from '@supabase/supabase-js';

// Public browser client — anon key is safe to expose (protected by RLS). The scanner
// should correctly IGNORE these NEXT_PUBLIC_ anon values (no false positive).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(url, anonKey);
