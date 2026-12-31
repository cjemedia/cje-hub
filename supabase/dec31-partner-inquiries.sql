-- ============================================================
-- Dec 31 go-live: partner_inquiries table
-- Label: dec31-partner-inquiries
-- Reversible: yes. Rollback SQL is at the bottom, commented out.
-- Run manually in the Supabase SQL Editor. Ciara runs all SQL herself.
-- Until this runs, POST /api/partner-inquiries still works: the email
-- to media@ciarajevans.com is the fallback record.
-- ============================================================

create table if not exists public.partner_inquiries (
  id uuid primary key default gen_random_uuid(),
  partner_with text not null check (partner_with in ('experiences', 'ctrl', 'both')),
  interests text[] not null default '{}',
  name text not null,
  organization text not null,
  email text not null,
  phone text,
  message text,
  created_at timestamptz not null default now()
);

-- Row Level Security: service role only.
-- RLS is enabled and no policies are created for anon or authenticated,
-- so public and signed-in clients cannot read or write this table.
-- The service role key used by app/api/partner-inquiries bypasses RLS.
alter table public.partner_inquiries enable row level security;

-- ============================================================
-- ROLLBACK (reverses everything above; uncomment to run)
-- Warning: dropping the table deletes every stored partner inquiry.
-- ============================================================
-- drop table if exists public.partner_inquiries;
