-- ============================================================
-- Seed: Dashi Jenkins brand questionnaire (pre-filled)
-- Run AFTER brand-strategy-migration.sql.
-- Afterwards, open Admin > Brand Strategy to copy her private link.
-- ============================================================

WITH seed AS (
  SELECT jsonb_build_object(
    'full_name', 'Dashi Jenkins',
    'instagram', '@iamdashij',
    'brokerage', 'Collective Realty Co. / Elevere Location Group',
    'market_areas', 'Spring, Conroe and The Woodlands',
    'years_in_industry', 'Real estate license became active December 1. Approaching second year in real estate.',
    'journey', 'Worked in mortgage for six years. I loved the real estate space but knew I didn''t want to become a lender. Reality television gave me a different perspective on what I could bring to life for people within a space I had already fallen in love with, which eventually led me to becoming a Realtor.',
    'enjoy_most', 'Showings and negotiating.',
    'business_stage', 'Growing my pipeline. I''ve worked with several lease clients, sold my first home to a family member in May and have another buyer preparing to begin looking soon.',
    'services', jsonb_build_array('Buyers', 'New Construction', 'Relocation'),
    'known_for', 'New construction, relocation and buyers.',
    'lead_sources', 'Approximately an even mix of word of mouth and brokerage opportunities, including the brokerage relocation group.',
    'where_stuck', 'Consistency with marketing and content, growing my business, networking more and becoming more confident putting myself out there.',
    'themes_values', 'Motivating by example, wellness, peace and selling the area/lifestyle rather than only selling homes.',
    'lifestyle', 'Relaxed work-from-home / remote-worker lifestyle. I want real estate to fit naturally into my everyday lifestyle content rather than my entire brand feeling like a traditional Realtor page.',
    'has_logo', 'No. Planning to commission one through Fiverr.',
    'has_website', 'No. Currently using HAR and my team''s website link.',
    'colors_like', 'Sage green, olive green and cream.',
    'inspiration', 'Poosh on Instagram is one source of inspiration. I like the relaxed, lifestyle-driven aesthetic and motivational messaging.',
    'posting_now', 'Approximately three grid posts per week.',
    'posting_goal', jsonb_build_object('ig_stories', '7 days/week', 'ig_grid', '4 posts/week', 'tiktok', '7 days/week'),
    'skills_to_learn', 'Recording and editing my own short-form videos, particularly using CapCut.',
    'marketing_now', 'Email marketing through CRM market updates and brokerage-provided weekly content calendars.',
    'has_crm', 'Yes.',
    'do_more', 'Networking and meeting more people.',
    'networking_hard', 'I''m naturally shy and can feel socially awkward at in-person networking events. I''ve worked remotely since COVID, so I have gotten used to being at home and feel more comfortable attending events with someone I know.',
    'room_confidence', 'Knowing someone'
  ) AS data
)
INSERT INTO brand_questionnaires (client_name, template, token, status, prefilled, answers, progress)
SELECT
  'Dashi Jenkins',
  'real-estate',
  replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''),
  'draft',
  seed.data,
  seed.data,
  54
FROM seed;
