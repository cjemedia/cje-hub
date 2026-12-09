-- ============================================================
-- Patch 8: New Event Experiences (portfolio_projects seed)
-- Site: ciarajevans.com (repo cjemedia/cje-hub, baseline c45ebc4)
-- Approved by Ciara J. Evans, 2026-12-08. The four descriptions
-- below are the approved text from
-- new-experiences-draft-2026-12-08.md, used verbatim.
--
-- WHAT THIS DOES
-- Adds four published Event Experiences rows to
-- public.portfolio_projects:
--   1. The Collective Holiday Affair
--   2. Core & Center
--   3. Activated by Ajani
--   4. Reset 713
-- The /experiences and /work pages read this table, so the new
-- cards appear with no code change. Ladies in Business is not
-- touched; it stays under Speaking only.
--
-- Flyers are not uploaded yet. image_url is left empty, and the
-- card renders no circle frame until a flyer is added in the
-- admin. No metrics, dates, or attendance numbers are included;
-- the metric fields stay empty.
--
-- HOW TO RUN
-- Run the whole file once in the Supabase SQL editor. Section 1
-- is read-only pre-checks; read its output before Section 2 runs.
-- Safe to re-run: inserts upsert by slug. Note that re-running
-- overwrites admin edits to the fields listed in the DO UPDATE
-- clause, except image_url and image_position, which this file
-- never touches, so an uploaded flyer survives a re-run.
--
-- REVERSIBILITY
-- Section 4 at the bottom holds the rollback DELETEs, commented
-- out. Running them removes exactly the four rows added here.
-- ============================================================

-- ------------------------------------------------------------
-- SECTION 1: Pre-checks (read-only)
-- Query 1: confirm the table and its columns exist.
-- Query 2: expect 0 rows on first run (or the four rows, if
--          re-running).
-- Query 3: current row count and highest sort_order. This seed
--          uses sort_order 11 to 14, appended after the original
--          10 seeded rows. If the live table already uses 11 or
--          higher, the new cards still order correctly among
--          themselves; adjust in the admin if needed.
-- ------------------------------------------------------------
select column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public' and table_name = 'portfolio_projects'
order by ordinal_position;

select slug, name, status, sort_order
from public.portfolio_projects
where slug in ('the-collective-holiday-affair', 'core-and-center', 'activated-by-ajani', 'reset-713');

select count(*) as current_row_count, max(sort_order) as current_max_sort_order
from public.portfolio_projects;

-- ------------------------------------------------------------
-- SECTION 2: Seed (one transaction)
-- Column list matches supabase/portfolio-projects-migration.sql.
-- image_url and image_position are omitted on purpose: they keep
-- their defaults (empty, 'center') until a flyer is uploaded.
-- ------------------------------------------------------------
begin;

insert into public.portfolio_projects
  (slug, name, categories, role, host, location, description, metric_value, metric_label, metric_approximate, external_url, image_alt, image_kind, featured_on_home, featured_result, sort_order, status)
values
  ('the-collective-holiday-affair', 'The Collective Holiday Affair', array['experiences'], 'Event Experience Curator · Host/Emcee', 'CJE Experiences', null,
   'Curated and hosted Collective Realty Co.''s end-of-year celebration, bringing their agents and clients together for an evening designed to close the year in community. Led the experience from concept to execution, guiding the room as host and emcee.',
   null, null, false, null, 'The Collective Holiday Affair event flyer', 'flyer', false, false, 11, 'published'),
  ('core-and-center', 'Core & Center', array['experiences'], 'Event Experience Curator', 'CJE Experiences', 'BODYROK Houston',
   'Curated a free community Pilates experience at BODYROK Houston, creating an accessible space for guests to move, connect and center themselves through intentional wellness.',
   null, null, false, null, 'Core & Center event flyer', 'flyer', false, false, 12, 'published'),
  ('activated-by-ajani', 'Activated by Ajani', array['experiences'], 'Event Experience Curator', 'Ajani, official AfroTech partner', null,
   'Curated the guest experience for Activated by Ajani, hosted in official partnership with AfroTech. Brought together the vendors, systems and on-site flow that turned the activation into a seamless experience.',
   null, null, false, null, 'Activated by Ajani event flyer', 'flyer', false, false, 13, 'published'),
  ('reset-713', 'Reset 713', array['experiences'], 'Event Experience Curator', null, 'Skylab Social',
   'Created the full experience for Reset 713, a wellness event at Skylab Social for ALL-EN Sports Performance, designing a space for guests to reset, recharge and reconnect with their goals.',
   null, null, false, null, 'Reset 713 event flyer', 'flyer', false, false, 14, 'published')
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
  image_alt = excluded.image_alt,
  image_kind = excluded.image_kind,
  featured_on_home = excluded.featured_on_home,
  featured_result = excluded.featured_result,
  sort_order = excluded.sort_order,
  status = excluded.status,
  updated_at = now();

commit;

-- ------------------------------------------------------------
-- SECTION 3: Post-checks (read-only)
-- Expect 4 rows: status 'published', categories {experiences},
-- image_url empty, metric fields empty, sort_order 11 to 14.
-- Then load /experiences and /work on the site: each new card
-- shows its name, role line, description, and the
-- "Let's Create an Experience" link, with no image frame.
-- ------------------------------------------------------------
select slug, name, categories, role, host, location, image_kind, image_url, metric_value, metric_label, sort_order, status
from public.portfolio_projects
where slug in ('the-collective-holiday-affair', 'core-and-center', 'activated-by-ajani', 'reset-713')
order by sort_order;

-- ------------------------------------------------------------
-- SECTION 4: ROLLBACK (commented out; run only to undo Patch 8)
-- Removes exactly the four rows this file added. No other rows
-- are affected. Uncomment the three lines below and run them.
-- ------------------------------------------------------------
-- begin;
-- delete from public.portfolio_projects
-- where slug in ('the-collective-holiday-affair', 'core-and-center', 'activated-by-ajani', 'reset-713');
-- commit;
