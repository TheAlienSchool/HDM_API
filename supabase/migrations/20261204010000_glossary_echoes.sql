-- ============================================================
-- GLOSSARY ECHOES :: mycelial threads between glossary and instruments
-- HDM Insights Academy :: 2026-12-04
-- ============================================================
-- One row = one glossary term echoing inside one moment of one instrument
-- (a BLOOM face, a BLOOM card, and later MaGNET doors, explorers...).
-- Source of truth: active-insights/glossary-echoes.json, synced by
-- scripts/sync_glossary_to_guardrails.py. Readable by all; written only
-- through the service role (no write policies).
-- ============================================================

CREATE TABLE IF NOT EXISTS public.glossary_echoes (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  instrument  text NOT NULL,
  anchor      text NOT NULL,
  term        varchar NOT NULL REFERENCES public.epistemological_guardrails(term)
                ON UPDATE CASCADE ON DELETE CASCADE,
  sort_order  integer NOT NULL DEFAULT 0,
  synced_at   timestamptz DEFAULT now(),
  UNIQUE (instrument, anchor, term)
);

CREATE INDEX IF NOT EXISTS glossary_echoes_lookup_idx ON public.glossary_echoes (instrument, anchor);
CREATE INDEX IF NOT EXISTS glossary_echoes_term_idx   ON public.glossary_echoes (term);

ALTER TABLE public.glossary_echoes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "glossary echoes are readable" ON public.glossary_echoes
  FOR SELECT TO anon, authenticated USING (true);
