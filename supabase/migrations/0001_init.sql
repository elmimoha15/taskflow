-- TaskFlow schema [Veilguard test fixture]
-- Run this in your throwaway Supabase project's SQL editor.

-- ── profiles ──────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  role text default 'member',
  plan text default 'free',
  credits int default 0,
  is_admin boolean default false,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
-- SEEDED VULN → DATABASE_RLS_PERMISSIVE_POLICY: `using (true)` lets ANY caller read
-- every profile row with the public anon key.
create policy "profiles_select" on public.profiles
  for select using (true);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- ── tasks (correct owner-scoped RLS — should NOT be flagged) ───────────────
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users (id) on delete cascade,
  title text not null,
  done boolean default false,
  note text,
  created_at timestamptz default now()
);
alter table public.tasks enable row level security;
create policy "tasks_owner_all" on public.tasks
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

-- ── team_members (scoped RLS) ─────────────────────────────────────────────
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  team_id uuid,
  email text,
  role text default 'member'
);
alter table public.team_members enable row level security;
create policy "team_members_scoped" on public.team_members
  for select using (email = auth.email());

-- ── subscriptions (correct RLS) ───────────────────────────────────────────
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  status text,
  plan text
);
alter table public.subscriptions enable row level security;
create policy "subs_own" on public.subscriptions
  for select using (auth.uid() = user_id);

-- ── audit_logs (FIXED → DATABASE_RLS_DISABLED: RLS enabled + owner-scoped) ──
create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor uuid references auth.users (id) on delete cascade,
  action text,
  created_at timestamptz default now()
);
alter table public.audit_logs enable row level security;
create policy "audit_logs_own" on public.audit_logs
  for select using (auth.uid() = actor);

-- ── view (FIXED → DATABASE_SECURITY_DEFINER_VIEW: runs with caller's RLS) ───
create view public.public_profiles with (security_invoker = true) as
  select id, display_name, plan from public.profiles;
