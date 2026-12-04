-- ============================================================
-- GUARDRAILS :: room for the glossary's own shape
-- HDM Insights Academy :: 2026-12-04
-- ============================================================
-- The Active Insights glossary (active-insights/active-insights-glossary.json)
-- is the source of truth. epistemological_guardrails holds a copy of it,
-- refreshed by scripts/sync_glossary_to_guardrails.py.
-- Additive only :: existing columns and policies stay as they are
-- (public read, writes through the service role).
-- ============================================================

ALTER TABLE public.epistemological_guardrails
  ADD COLUMN IF NOT EXISTS glossary_id text UNIQUE,
  ADD COLUMN IF NOT EXISTS aliases     text[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS category    text,
  ADD COLUMN IF NOT EXISTS source_url  text,
  ADD COLUMN IF NOT EXISTS synced_at   timestamptz;

CREATE INDEX IF NOT EXISTS epistemological_guardrails_aliases_idx
  ON public.epistemological_guardrails USING gin (aliases);
