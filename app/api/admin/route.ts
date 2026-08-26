import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Admin: purge a user and all their data.
// FIXED → AUTH_MISSING_CHECK: authenticate the caller and verify they're an admin
// before any destructive action; 401/403 otherwise.
export async function DELETE(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '') || '';
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  // Only admins may purge users.
  const { data: me } = await supabase.from('profiles').select('is_admin').eq('id', user.id).maybeSingle();
  if (!me?.is_admin) return NextResponse.json({ error: 'forbidden' }, { status: 403 });

  const userId = new URL(req.url).searchParams.get('userId') || '';
  await supabaseAdmin.from('tasks').delete().eq('owner_id', userId);
  await supabaseAdmin.from('profiles').delete().eq('id', userId);
  return NextResponse.json({ ok: true });
}
