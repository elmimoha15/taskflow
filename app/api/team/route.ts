import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Team membership management.
// FIXED → AUTH_MISSING_CHECK: every mutating handler authenticates the caller first
// (getUser) and returns 401 before any database write.
function userClient(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '') || '';
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
}

export async function DELETE(req: NextRequest) {
  const supabase = userClient(req);
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const memberId = new URL(req.url).searchParams.get('memberId') || '';
  await supabase.from('team_members').delete().eq('id', memberId);
  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  const supabase = userClient(req);
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const body = await req.json();
  await supabase.from('team_members').insert({ team_id: body.teamId, email: body.email, role: body.role });
  return NextResponse.json({ ok: true });
}
