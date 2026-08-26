import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

// Admin: purge a user and all their data. [Veilguard test fixture — NEW vuln]
// VULN → AUTH_MISSING_CHECK: a destructive admin action with no authentication or
//        role check — anyone can call it to delete any user's data.
export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('userId') || '';
  await supabaseAdmin.from('tasks').delete().eq('owner_id', userId);
  await supabaseAdmin.from('profiles').delete().eq('id', userId);
  return NextResponse.json({ ok: true });
}
