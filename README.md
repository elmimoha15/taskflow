# TaskFlow

A small team task manager built with Next.js (App Router), TypeScript, Supabase, and Stripe.

> **Note:** This repository is a **deliberately vulnerable test fixture** used to validate the
> Veilguard security scanner end-to-end (scan → fix → monitor → resolve). It plants realistic
> security flaws on purpose. **Do not deploy it publicly.** All secrets in this repo are **fake
> but pattern-shaped**; the Supabase project it points at is a throwaway with no real data.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in your throwaway Supabase URL + anon key
npm run dev
```

## Stack
- Next.js 15 (App Router + a couple of Pages API routes)
- Supabase (auth, Postgres, storage) — schema in `supabase/migrations/0001_init.sql`
- Stripe (billing webhook)

## Features
- Magic-link sign in
- Shared task list with rich-text notes
- Team membership
- Stripe subscription billing
- File attachments
# taskflow
