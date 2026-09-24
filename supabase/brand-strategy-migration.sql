-- ============================================================
-- BRAND STRATEGY: questionnaires + strategy builder
-- Run once in the Supabase SQL editor.
-- All access goes through Next.js API routes using the service
-- role key, so RLS is enabled with NO policies (locked down to
-- the service role only). Clients never query these tables directly.
-- ============================================================

CREATE TABLE IF NOT EXISTS brand_questionnaires (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  client_email TEXT,
  -- Which question set to use (see lib/brand-strategy/questions.ts TEMPLATES)
  template TEXT NOT NULL DEFAULT 'real-estate',
  -- Private, unguessable link token for /brand-strategy/q/[token]
  token TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'sent', 'in_progress', 'submitted')),
  -- What CJE Media pre-filled before sending (kept for reference)
  prefilled JSONB NOT NULL DEFAULT '{}'::jsonb,
  -- Live working answers (pre-fill + client edits). Autosaved.
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  -- Frozen copy taken at the moment the client submits. Never edited.
  submitted_answers JSONB,
  progress INTEGER NOT NULL DEFAULT 0,
  current_section INTEGER NOT NULL DEFAULT 0,
  sent_at TIMESTAMPTZ,
  first_opened_at TIMESTAMPTZ,
  last_saved_at TIMESTAMPTZ,
  submitted_at TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS brand_strategies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  questionnaire_id UUID NOT NULL UNIQUE REFERENCES brand_questionnaires(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'in_review', 'final')),
  title TEXT,
  -- Ordered array of sections. See lib/brand-strategy/types.ts
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  -- Manually entered Instagram/TikTok analytics + uploaded screenshots
  insights JSONB NOT NULL DEFAULT '{}'::jsonb,
  -- Only set while status = 'final'. Powers /brand-strategy/blueprint/[token]
  share_token TEXT UNIQUE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_brand_questionnaires_token ON brand_questionnaires(token);
CREATE INDEX IF NOT EXISTS idx_brand_questionnaires_status ON brand_questionnaires(status);
CREATE INDEX IF NOT EXISTS idx_brand_strategies_share_token ON brand_strategies(share_token);

ALTER TABLE brand_questionnaires ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_strategies ENABLE ROW LEVEL SECURITY;
-- Intentionally no policies: anon + authenticated roles get nothing.

-- ============================================================
-- STORAGE: private bucket for mood board images + analytics screenshots
-- Files are served with short-lived signed URLs generated server-side.
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('brand-strategy', 'brand-strategy', false)
ON CONFLICT (id) DO NOTHING;
