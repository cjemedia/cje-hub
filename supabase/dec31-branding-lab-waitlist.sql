-- ============================================================================
-- Dec 31 go-live: The Branding Lab waitlist table
-- File: supabase/dec31-branding-lab-waitlist.sql
--
-- PURPOSE
--   Stores signups from /branding-lab/waitlist
--   (app/api/branding-lab/waitlist/route.ts inserts with the service role
--   client and also emails media@ciarajevans.com).
--
-- REVERSIBILITY
--   Fully reversible. This file only creates one new table and its indexes.
--   It does not alter or drop any existing table, policy, or data.
--   To roll back, run the commented DROP statement at the bottom of this
--   file. Rolling back deletes the waitlist signups stored in the table,
--   so export the table first if signups need to be kept.
--
-- SECURITY
--   Row Level Security is enabled with NO public policies. The anon and
--   authenticated roles have no access. Only the service role (used by the
--   API route on the server) can read or write rows.
--
-- NOTE
--   Safe to run more than once: every statement uses IF NOT EXISTS.
--   Until this SQL is run, the API route logs the insert failure and still
--   sends the notification email, so no signup is lost.
-- ============================================================================

create table if not exists public.branding_lab_waitlist (
  id uuid primary key default gen_random_uuid(),
  first_name text not null check (char_length(first_name) between 1 and 100),
  last_name text not null check (char_length(last_name) between 1 and 100),
  email text not null check (
    char_length(email) between 3 and 254
    and email like '%_@_%._%'
  ),
  phone text check (phone is null or char_length(phone) <= 40),
  instagram text check (instagram is null or char_length(instagram) <= 100),
  tiktok text check (tiktok is null or char_length(tiktok) <= 100),
  brand_name text check (brand_name is null or char_length(brand_name) <= 200),
  source text not null default 'branding-lab-waitlist',
  created_at timestamptz not null default now()
);

-- Lookups by email (dedupe checks, exports) and newest-first listing.
-- Email is intentionally NOT unique: a repeat signup should never fail.
create index if not exists branding_lab_waitlist_email_idx
  on public.branding_lab_waitlist (lower(email));

create index if not exists branding_lab_waitlist_created_at_idx
  on public.branding_lab_waitlist (created_at desc);

-- Service role only. RLS on, no policies for anon or authenticated.
alter table public.branding_lab_waitlist enable row level security;

revoke all on table public.branding_lab_waitlist from anon;
revoke all on table public.branding_lab_waitlist from authenticated;
grant all on table public.branding_lab_waitlist to service_role;

-- ============================================================================
-- ROLLBACK (commented out on purpose. Uncomment and run only to remove the
-- waitlist table entirely. This deletes all stored waitlist signups.)
-- ============================================================================
-- drop table if exists public.branding_lab_waitlist;
