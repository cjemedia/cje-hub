-- Portfolio (Selected Work) for the website revamp.
-- Run once in the Supabase SQL editor (or supabase db push). Safe to re-run:
-- table creation is guarded and seed rows upsert by slug.
-- RLS: anyone may read published rows; only admins (public.is_admin()) may write.
-- NOTE: apply the CJE Hub security Batch 1 fixes first if possible; this
-- migration relies on public.is_admin() trusting public.users.role.

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  categories text[] not null default '{}',
  role text not null default '',
  host text,
  location text,
  description text not null default '',
  metric_value text,
  metric_label text,
  metric_approximate boolean not null default false,
  external_url text,
  instagram_url text,
  image_url text,
  image_alt text,
  image_kind text not null default 'logo' check (image_kind in ('logo', 'flyer')),
  image_position text not null default 'center',
  featured_on_home boolean not null default false,
  featured_result boolean not null default false,
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Added in Patch 4: optional Instagram link per project. Safe to re-run.
alter table public.portfolio_projects add column if not exists instagram_url text;

alter table public.portfolio_projects enable row level security;

drop policy if exists "Published portfolio projects are public" on public.portfolio_projects;
create policy "Published portfolio projects are public"
  on public.portfolio_projects for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Admins manage portfolio projects" on public.portfolio_projects;
create policy "Admins manage portfolio projects"
  on public.portfolio_projects for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant select on public.portfolio_projects to anon, authenticated;
grant insert, update, delete on public.portfolio_projects to authenticated;

-- Seed: approved entries from the Website Revamp Prompt (Ciara, 2026-12-07).
insert into public.portfolio_projects
  (slug, name, categories, role, host, location, description, metric_value, metric_label, metric_approximate, external_url, instagram_url, image_alt, image_kind, featured_on_home, featured_result, sort_order, status)
values
  ('southern-belle-beach-venue', 'Southern Belle Beach Venue', array['marketing'], 'Website Designer & Developer', null, null,
   'Designed and developed a website for Southern Belle Beach Venue, creating a digital experience that showcases the venue and simplifies the inquiry and tour booking process.',
   '3', 'Tour bookings within one week of website launch', false, 'https://www.southernbellebeachvenue.com', null, 'Southern Belle Beach Venue logo', 'logo', true, true, 1, 'published'),
  ('girls-girls-the-brand', 'Girl''s Girls The Brand', array['marketing'], 'Brand Manager', null, null,
   'Served as brand manager for Girl''s Girls The Brand, featuring Lira Galore and Khloe Summer. Managed the brand''s social media and brand presence and hosted its monthly Girl''s Girls Walks, supporting digital visibility and in-person community growth.',
   '233%', 'Attendance growth in two months, from approximately 30 to 100 attendees', true, null, null, 'Girl''s Girls The Brand logo', 'logo', true, true, 2, 'published'),
  ('tight-squeeze-acai-bar', 'Tight Squeeze Acai Bar', array['marketing'], 'Social Media Strategist', null, null,
   'Developed social media and marketing strategies focused on increasing brand visibility, strengthening audience engagement and creating lead generation opportunities.',
   null, null, false, null, null, 'Tight Squeeze Acai Bar logo', 'logo', false, false, 3, 'published'),
  ('collective-realty-co', 'Collective Realty Co.', array['marketing'], 'Social Media Strategist', null, null,
   'Developed strategic marketing initiatives focused on increasing brand awareness, strengthening digital visibility and supporting lead generation for the real estate brokerage.',
   null, null, false, null, null, 'Collective Realty Co. logo', 'logo', false, false, 4, 'published'),
  ('houston-holiday-pilates-experience', 'Houston Holiday Pilates Experience', array['experiences'], 'Event Experience Curator', 'Liv Xclusive', 'Aston Martin Houston',
   'Curated a holiday wellness experience bringing together Pilates, lifestyle brands, wellness vendors and community within a luxury automotive showroom. Supported creative direction, brand partnerships, guest experience and on-site event execution.',
   null, null, false, null, null, 'Houston Holiday Pilates Experience event flyer', 'flyer', true, false, 5, 'published'),
  ('breathe-and-bloom', 'Breathe & Bloom', array['experiences'], 'Event Experience Curator', 'CJE Experiences', 'BMW',
   'Conceptualized and curated a wellness-centered experience designed to bring women together through intentionality, connection and community within an elevated environment.',
   null, null, false, null, null, 'Breathe & Bloom event flyer', 'flyer', false, false, 6, 'published'),
  ('aligning-with-purpose', 'Aligning with Purpose', array['experiences', 'speaking'], 'Event Experience Curator · Panel Moderator', 'CJE Experiences', 'The Brew',
   'Curated a purpose-driven experience centered around meaningful conversations, personal growth, real resources and community connection, and moderated the panel discussion guiding the conversation.',
   null, null, false, null, null, 'Aligning with Purpose event flyer', 'flyer', false, false, 7, 'published'),
  ('branding-social-media-audit-workshop', 'Branding & Social Media Audit Workshop', array['speaking'], 'Workshop Facilitator', null, 'Cook Chill Houston',
   'Hosted an interactive workshop helping attendees evaluate their digital presence, identify branding and social media opportunities and develop more intentional strategies for communicating their value online.',
   null, null, false, null, null, 'Branding & Social Media Audit Workshop flyer', 'flyer', false, false, 8, 'published'),
  ('ladies-in-business', 'Ladies in Business', array['speaking'], 'Workshop Facilitator', null, 'Chicago, Illinois',
   'Led a niche branding workshop designed to help women in business identify their target audience, clarify their positioning and develop a more intentional approach to building their brands.',
   null, null, false, null, null, 'Ladies in Business event flyer', 'flyer', false, false, 9, 'published'),
  ('nfl-hall-of-fame-college-career-event', 'NFL Hall of Fame College & Career Event', array['speaking'], 'Guest Speaker', null, null,
   'Spoke at a college and career-focused event, engaging students in conversations supporting their educational and professional development.',
   null, null, false, null, null, 'NFL Hall of Fame College & Career Event logo', 'logo', true, false, 10, 'published')
on conflict (slug) do update set
  name = excluded.name,
  categories = excluded.categories,
  role = excluded.role,
  host = excluded.host,
  location = excluded.location,
  description = excluded.description,
  metric_value = excluded.metric_value,
  metric_label = excluded.metric_label,
  metric_approximate = excluded.metric_approximate,
  external_url = excluded.external_url,
  instagram_url = excluded.instagram_url,
  image_alt = excluded.image_alt,
  image_kind = excluded.image_kind,
  featured_on_home = excluded.featured_on_home,
  featured_result = excluded.featured_result,
  sort_order = excluded.sort_order,
  status = excluded.status,
  updated_at = now();
