import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Team membership management. [Veilguard test fixture]
// VULN → AUTH_MISSING_CHECK: these mutating handlers perform deletes/inserts with no
//        authentication or ownership check — anyone can remove or add team members.

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const memberId = searchParams.get('memberId') || '';
  await supabaseAdmin.from('team_members').delete().eq('id', memberId);
  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  await supabaseAdmin.from('team_members').insert({
    team_id: body.teamId,
    email: body.email,
    role: body.role,
  });
  return NextResponse.json({ ok: true });
}
