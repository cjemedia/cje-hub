-- ============================================================
-- Dec 31 Portfolio Update (portfolio_projects)
-- Site: ciarajevans.com (repo cjemedia/cje-hub, baseline e28de98)
-- Approved by Ciara J. Evans, 2026-12-31 (Dec 31 preview).
--
-- WHAT THIS DOES
-- Syncs public.portfolio_projects with the approved Dec 31
-- preview: card order (sort_order 1 to 15), metrics, local
-- artwork paths, external and Instagram links, homepage
-- featuring (Southern Belle Beach Venue, Girl's Girls The
-- Brand, Houston Holiday Pilates Experience, NFL Hall of Fame
-- College & Career Event), and the new Open Tabs experience
-- card (inserted only if missing).
--
-- The site already renders these values through the
-- DEC31_OVERRIDES map in lib/portfolio-data.ts, so the pages
-- look right before this file runs. Running this file keeps
-- the admin database in sync with what visitors see. Names,
-- roles, hosts, locations, and descriptions are not touched,
-- except the Open Tabs insert.
--
-- Artwork: image_url is set only where a local asset ships in
-- the repo (public/portfolio/dec31/*, public/portfolio/*,
-- public/partners/*). Houston Holiday Pilates Experience,
-- NFL Hall of Fame College & Career Event, Core & Center,
-- Activated by Ajani, and Reset 713 keep whatever image_url
-- the admin already holds; this file never overwrites them.
--
-- HOW TO RUN
-- Ciara runs this herself in the Supabase SQL editor. Run the
-- whole file once. Section 1 is read-only: save its output
-- before Section 2 runs, it is the exact snapshot needed for
-- a precise rollback. Safe to re-run: updates are by slug and
-- the Open Tabs insert does nothing when the row exists.
-- Note that re-running overwrites admin edits to the fields
-- listed in Section 2.
--
-- REVERSIBILITY
-- Section 4 holds a commented rollback restoring the seeded
-- values from supabase/portfolio-projects-migration.sql and
-- supabase/patch-8-new-experiences-seed.sql, and deleting the
-- Open Tabs row. If admin edits were made after those seeds,
-- restore from the Section 1 snapshot instead.
-- ============================================================

-- ------------------------------------------------------------
-- SECTION 1: Pre-checks and snapshot (read-only)
-- Query 1: full snapshot of every row this file touches.
--          Save this output before running Section 2.
-- Query 2: expect 14 rows on first run (Open Tabs missing),
--          15 rows on re-run.
-- ------------------------------------------------------------
select slug, name, categories, sort_order, metric_value, metric_label,
       metric_approximate, external_url, instagram_url, image_url,
       image_kind, featured_on_home, featured_result, status
from public.portfolio_projects
where slug in (
  'southern-belle-beach-venue', 'houston-holiday-pilates-experience',
  'girls-girls-the-brand', 'breathe-and-bloom', 'tight-squeeze-acai-bar',
  'collective-realty-co', 'aligning-with-purpose',
  'branding-social-media-audit-workshop', 'ladies-in-business',
  'nfl-hall-of-fame-college-career-event', 'the-collective-holiday-affair',
  'core-and-center', 'activated-by-ajani', 'reset-713', 'open-tabs'
)
order by sort_order;

select count(*) as dec31_rows_found
from public.portfolio_projects
where slug in (
  'southern-belle-beach-venue', 'houston-holiday-pilates-experience',
  'girls-girls-the-brand', 'breathe-and-bloom', 'tight-squeeze-acai-bar',
  'collective-realty-co', 'aligning-with-purpose',
  'branding-social-media-audit-workshop', 'ladies-in-business',
  'nfl-hall-of-fame-college-career-event', 'the-collective-holiday-affair',
  'core-and-center', 'activated-by-ajani', 'reset-713', 'open-tabs'
);

-- ------------------------------------------------------------
-- SECTION 2: Update (one transaction)
-- ------------------------------------------------------------
begin;

-- Open Tabs: insert only if missing. No dates, no metric.
insert into public.portfolio_projects
  (slug, name, categories, role, host, location, description,
   metric_value, metric_label, metric_approximate, external_url,
   instagram_url, image_url, image_alt, image_kind,
   featured_on_home, featured_result, sort_order, status)
values
  ('open-tabs', 'Open Tabs', array['experiences'],
   'Co-Founder, CTRL. ALT. CREATE.', null, null,
   'A coworking experience bringing creatives and entrepreneurs together to work, connect, and build in community.',
   null, null, false, null, null,
   '/portfolio/dec31/open-tabs.png', 'Open Tabs event artwork', 'flyer',
   false, false, 15, 'published')
on conflict (slug) do nothing;

-- 1. Southern Belle Beach Venue (featured on home)
update public.portfolio_projects set
  sort_order = 1,
  metric_value = '3',
  metric_label = 'Tour bookings within one week of website launch',
  metric_approximate = false,
  external_url = 'https://www.southernbellebeachvenue.com',
  image_url = '/portfolio/southern-belle-beach-venue-logo.png',
  image_kind = 'logo',
  featured_on_home = true,
  updated_at = now()
where slug = 'southern-belle-beach-venue';

-- 2. Houston Holiday Pilates Experience (featured on home, artwork kept)
update public.portfolio_projects set
  sort_order = 2,
  metric_value = '48 Hours',
  metric_label = 'Every spot filled for this free experience',
  metric_approximate = false,
  instagram_url = 'https://www.instagram.com/reel/Dgu96Cnx5wb/',
  featured_on_home = true,
  updated_at = now()
where slug = 'houston-holiday-pilates-experience';

-- 3. Girl's Girls The Brand (featured on home)
update public.portfolio_projects set
  sort_order = 3,
  metric_value = '233%',
  metric_label = 'Attendance growth in two months, from approximately 30 to 100 attendees',
  metric_approximate = true,
  instagram_url = 'https://www.instagram.com/girlsgirls.thebrand',
  image_url = '/portfolio/dec31/girls-girls-the-brand.jpg',
  image_kind = 'flyer',
  featured_on_home = true,
  updated_at = now()
where slug = 'girls-girls-the-brand';

-- 4. Breathe & Bloom
update public.portfolio_projects set
  sort_order = 4,
  metric_value = '100%',
  metric_label = 'Spots filled for this sold-out paid experience',
  metric_approximate = false,
  instagram_url = 'https://www.instagram.com/reel/DXJ-nCMjq2f/',
  image_url = '/portfolio/dec31/breathe-and-bloom.png',
  image_kind = 'flyer',
  featured_on_home = false,
  updated_at = now()
where slug = 'breathe-and-bloom';

-- 5. Tight Squeeze Acai Bar
update public.portfolio_projects set
  sort_order = 5,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/partners/tight-squeeze-acai-bar-logo.jpg',
  image_kind = 'logo',
  featured_on_home = false,
  updated_at = now()
where slug = 'tight-squeeze-acai-bar';

-- 6. Collective Realty Co.
update public.portfolio_projects set
  sort_order = 6,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/partners/collective-realty-co-logo.png',
  image_kind = 'logo',
  featured_on_home = false,
  updated_at = now()
where slug = 'collective-realty-co';

-- 7. Aligning with Purpose
update public.portfolio_projects set
  sort_order = 7,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/portfolio/dec31/aligning-with-purpose.png',
  image_kind = 'flyer',
  featured_on_home = false,
  updated_at = now()
where slug = 'aligning-with-purpose';

-- 8. Branding & Social Media Audit Workshop (Beyond Listing slide artwork)
update public.portfolio_projects set
  sort_order = 8,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/portfolio/dec31/branding-social-media-audit-workshop.jpg',
  image_kind = 'flyer',
  featured_on_home = false,
  updated_at = now()
where slug = 'branding-social-media-audit-workshop';

-- 9. Ladies in Business
update public.portfolio_projects set
  sort_order = 9,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/portfolio/dec31/ladies-in-business.jpg',
  image_kind = 'flyer',
  featured_on_home = false,
  updated_at = now()
where slug = 'ladies-in-business';

-- 10. NFL Hall of Fame College & Career Event (featured on home, artwork kept)
update public.portfolio_projects set
  sort_order = 10,
  metric_value = '400+',
  metric_label = 'Students in attendance',
  metric_approximate = false,
  featured_on_home = true,
  updated_at = now()
where slug = 'nfl-hall-of-fame-college-career-event';

-- 11. The Collective Holiday Affair
update public.portfolio_projects set
  sort_order = 11,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/portfolio/dec31/collective-holiday-affair.png',
  image_kind = 'flyer',
  featured_on_home = false,
  updated_at = now()
where slug = 'the-collective-holiday-affair';

-- 12. Core & Center (artwork kept)
update public.portfolio_projects set
  sort_order = 12,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  featured_on_home = false,
  updated_at = now()
where slug = 'core-and-center';

-- 13. Activated by Ajani (artwork kept)
update public.portfolio_projects set
  sort_order = 13,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  featured_on_home = false,
  updated_at = now()
where slug = 'activated-by-ajani';

-- 14. Reset 713 (artwork kept)
update public.portfolio_projects set
  sort_order = 14,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  featured_on_home = false,
  updated_at = now()
where slug = 'reset-713';

-- 15. Open Tabs (also covers a pre-existing row the insert skipped)
update public.portfolio_projects set
  sort_order = 15,
  metric_value = null,
  metric_label = null,
  metric_approximate = false,
  image_url = '/portfolio/dec31/open-tabs.png',
  image_kind = 'flyer',
  featured_on_home = false,
  updated_at = now()
where slug = 'open-tabs';

commit;

-- ------------------------------------------------------------
-- SECTION 3: Post-checks (read-only)
-- Expect 15 rows in sort_order 1 to 15, featured_on_home true
-- only for southern-belle-beach-venue,
-- houston-holiday-pilates-experience, girls-girls-the-brand,
-- and nfl-hall-of-fame-college-career-event.
-- Then load /work (14 cards, Open Tabs excluded by code),
-- /experiences (8 cards ending with Open Tabs), and the
-- homepage Selected Work row (4 featured cards).
-- ------------------------------------------------------------
select slug, sort_order, metric_value, metric_label, external_url,
       instagram_url, image_url, image_kind, featured_on_home, status
from public.portfolio_projects
where slug in (
  'southern-belle-beach-venue', 'houston-holiday-pilates-experience',
  'girls-girls-the-brand', 'breathe-and-bloom', 'tight-squeeze-acai-bar',
  'collective-realty-co', 'aligning-with-purpose',
  'branding-social-media-audit-workshop', 'ladies-in-business',
  'nfl-hall-of-fame-college-career-event', 'the-collective-holiday-affair',
  'core-and-center', 'activated-by-ajani', 'reset-713', 'open-tabs'
)
order by sort_order;

-- ------------------------------------------------------------
-- SECTION 4: ROLLBACK (commented out; run only to undo)
-- Restores the seeded order, metrics, links, and featuring
-- from portfolio-projects-migration.sql and
-- patch-8-new-experiences-seed.sql, clears the local artwork
-- paths this file set (rows return to no image until a flyer
-- is set in admin, matching the seeds), and deletes Open
-- Tabs. If the Section 1 snapshot shows different values
-- (admin edits), restore those instead of this section.
-- Note: the code-level DEC31_OVERRIDES map still renders the
-- Dec 31 values until it is removed in code, so a full undo
-- is this rollback plus removing that map.
-- ------------------------------------------------------------
-- begin;
-- update public.portfolio_projects set sort_order = 1, metric_value = '3', metric_label = 'Tour bookings within one week of website launch', metric_approximate = false, external_url = 'https://www.southernbellebeachvenue.com', image_url = null, image_kind = 'logo', featured_on_home = true, updated_at = now() where slug = 'southern-belle-beach-venue';
-- update public.portfolio_projects set sort_order = 2, metric_value = '233%', metric_label = 'Attendance growth in two months, from approximately 30 to 100 attendees', metric_approximate = true, instagram_url = null, image_url = null, image_kind = 'logo', featured_on_home = true, updated_at = now() where slug = 'girls-girls-the-brand';
-- update public.portfolio_projects set sort_order = 3, metric_value = null, metric_label = null, metric_approximate = false, image_url = null, image_kind = 'logo', featured_on_home = false, updated_at = now() where slug = 'tight-squeeze-acai-bar';
-- update public.portfolio_projects set sort_order = 4, metric_value = null, metric_label = null, metric_approximate = false, image_url = null, image_kind = 'logo', featured_on_home = false, updated_at = now() where slug = 'collective-realty-co';
-- update public.portfolio_projects set sort_order = 5, metric_value = null, metric_label = null, metric_approximate = false, instagram_url = null, featured_on_home = true, updated_at = now() where slug = 'houston-holiday-pilates-experience';
-- update public.portfolio_projects set sort_order = 6, metric_value = null, metric_label = null, metric_approximate = false, instagram_url = null, image_url = null, image_kind = 'flyer', featured_on_home = false, updated_at = now() where slug = 'breathe-and-bloom';
-- update public.portfolio_projects set sort_order = 7, metric_value = null, metric_label = null, metric_approximate = false, image_url = null, image_kind = 'flyer', featured_on_home = false, updated_at = now() where slug = 'aligning-with-purpose';
-- update public.portfolio_projects set sort_order = 8, metric_value = null, metric_label = null, metric_approximate = false, image_url = null, image_kind = 'flyer', featured_on_home = false, updated_at = now() where slug = 'branding-social-media-audit-workshop';
-- update public.portfolio_projects set sort_order = 9, metric_value = null, metric_label = null, metric_approximate = false, image_url = null, image_kind = 'flyer', featured_on_home = false, updated_at = now() where slug = 'ladies-in-business';
-- update public.portfolio_projects set sort_order = 10, metric_value = null, metric_label = null, metric_approximate = false, featured_on_home = true, updated_at = now() where slug = 'nfl-hall-of-fame-college-career-event';
-- update public.portfolio_projects set sort_order = 11, metric_value = null, metric_label = null, metric_approximate = false, image_url = null, image_kind = 'flyer', featured_on_home = false, updated_at = now() where slug = 'the-collective-holiday-affair';
-- update public.portfolio_projects set sort_order = 12, metric_value = null, metric_label = null, metric_approximate = false, featured_on_home = false, updated_at = now() where slug = 'core-and-center';
-- update public.portfolio_projects set sort_order = 13, metric_value = null, metric_label = null, metric_approximate = false, featured_on_home = false, updated_at = now() where slug = 'activated-by-ajani';
-- update public.portfolio_projects set sort_order = 14, metric_value = null, metric_label = null, metric_approximate = false, featured_on_home = false, updated_at = now() where slug = 'reset-713';
-- delete from public.portfolio_projects where slug = 'open-tabs';
-- commit;
