-- ============================================================
-- BLOOM: AN INNER GAME :: v4.6 schema with owner-scoped access
-- HDM Insights Academy :: 2026-12-03
-- ============================================================
-- Content tables (cards, faces, harvests) are readable by all.
-- Player tables (sessions, stones, draws) are reachable only by
-- the browser holding that session's token, sent as the
-- x-bloom-token request header. Nobody can list, read or edit
-- another player's stone or reflections. Deletes are closed.
-- ============================================================

-- 2. Oracle card deck
CREATE TABLE bloom_oracle_cards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  card_name TEXT NOT NULL,
  formula TEXT NOT NULL,
  hdm_principle TEXT NOT NULL,
  face_assignments INTEGER[] NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('Beginner','Intermediate','Advanced','Genius','Transcendent')),
  brief_title TEXT NOT NULL,
  extended_prose TEXT NOT NULL,
  seek_guidance_prompt TEXT NOT NULL,
  embrace_growth_invitation TEXT NOT NULL,
  archetype_filter TEXT[],
  piece_type_affinity TEXT[],
  ethnomathematics_source TEXT,
  phi_chamber INTEGER,
  draw_weight INTEGER DEFAULT 100
);

-- 3. Twelve face encounter content
CREATE TABLE bloom_face_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  face_number INTEGER NOT NULL UNIQUE CHECK (face_number BETWEEN 1 AND 12),
  face_name TEXT NOT NULL,
  glyph TEXT NOT NULL,
  is_bloom_face BOOLEAN DEFAULT FALSE,
  adjacent_faces INTEGER[] NOT NULL,
  brief_title TEXT NOT NULL,
  extended_description TEXT NOT NULL,
  encounter_prompt TEXT NOT NULL,
  grimoire_activation TEXT NOT NULL,
  transformation_phase TEXT,
  phi_connection TEXT,
  ethnomathematics_echo TEXT,
  transition_text TEXT NOT NULL
);

-- 4. BLOOM harvest text variants
CREATE TABLE bloom_harvest_texts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  archetype TEXT NOT NULL CHECK (archetype IN ('Carrier','Thrower','Forger','Universal')),
  piece_type TEXT,
  bloom_text TEXT NOT NULL,
  transformation_ratio_min DECIMAL DEFAULT 0.0,
  transformation_ratio_max DECIMAL DEFAULT 1.0
);

-- 5. Game session state (logic-managed, not content-managed)
CREATE TABLE bloom_game_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_token TEXT NOT NULL UNIQUE CHECK (char_length(session_token) >= 32),
  piece_type TEXT NOT NULL CHECK (piece_type IN ('Mirrorwright','Signal Gardener','Harmonic Cartographer','Pattern Monk')),
  stone_name TEXT NOT NULL,
  stone_base_weight INTEGER DEFAULT 100,
  current_face INTEGER DEFAULT 1,
  faces_visited INTEGER[] DEFAULT '{1}',
  bloom_faces_held INTEGER[] DEFAULT '{}',
  transformation_phases_complete TEXT[] DEFAULT '{}',
  transformation_ratio DECIMAL DEFAULT 0,
  trust_flywheel_cycles INTEGER DEFAULT 0,
  growth_rate INTEGER DEFAULT 10,
  cards_drawn UUID[] DEFAULT '{}',
  archetype TEXT CHECK (archetype IN ('Carrier','Thrower','Forger')),
  started_at TIMESTAMPTZ DEFAULT NOW(),
  bloomed_at TIMESTAMPTZ,
  bloom_achieved BOOLEAN DEFAULT FALSE
);

-- 6. Individual stone entries
CREATE TABLE bloom_stones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES bloom_game_sessions(id) ON DELETE CASCADE,
  raw_text TEXT NOT NULL,
  named BOOLEAN DEFAULT TRUE,
  base_weight INTEGER DEFAULT 100,
  actual_weight INTEGER,
  carrier_score INTEGER DEFAULT 0,
  thrower_score INTEGER DEFAULT 0,
  forger_score INTEGER DEFAULT 0,
  archetype TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Oracle draw log
CREATE TABLE bloom_oracle_draws (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES bloom_game_sessions(id) ON DELETE CASCADE,
  face_number INTEGER NOT NULL,
  card_id UUID REFERENCES bloom_oracle_cards(id),
  draw_timestamp TIMESTAMPTZ DEFAULT NOW(),
  player_reflection TEXT
);


CREATE INDEX IF NOT EXISTS bloom_stones_session_idx ON bloom_stones(session_id);
CREATE INDEX IF NOT EXISTS bloom_draws_session_idx ON bloom_oracle_draws(session_id);

-- The token this request carries (empty / short tokens count as none)
CREATE OR REPLACE FUNCTION public.bloom_request_token()
RETURNS text
LANGUAGE sql STABLE
SET search_path = ''
AS $$
  SELECT CASE
    WHEN char_length(t) >= 32 THEN t
    ELSE NULL
  END
  FROM (SELECT current_setting('request.headers', true)::json ->> 'x-bloom-token' AS t) h
$$;

ALTER TABLE bloom_oracle_cards   ENABLE ROW LEVEL SECURITY;
ALTER TABLE bloom_face_content   ENABLE ROW LEVEL SECURITY;
ALTER TABLE bloom_harvest_texts  ENABLE ROW LEVEL SECURITY;
ALTER TABLE bloom_game_sessions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE bloom_stones         ENABLE ROW LEVEL SECURITY;
ALTER TABLE bloom_oracle_draws   ENABLE ROW LEVEL SECURITY;

-- Content :: open reading room
CREATE POLICY "bloom cards are readable"   ON bloom_oracle_cards  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "bloom faces are readable"   ON bloom_face_content  FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "bloom harvests are readable" ON bloom_harvest_texts FOR SELECT TO anon, authenticated USING (true);

-- Sessions :: each browser holds only its own
CREATE POLICY "bloom session insert by token holder" ON bloom_game_sessions FOR INSERT TO anon, authenticated
  WITH CHECK (session_token = (SELECT public.bloom_request_token()));
CREATE POLICY "bloom session read by token holder" ON bloom_game_sessions FOR SELECT TO anon, authenticated
  USING (session_token = (SELECT public.bloom_request_token()));
CREATE POLICY "bloom session update by token holder" ON bloom_game_sessions FOR UPDATE TO anon, authenticated
  USING (session_token = (SELECT public.bloom_request_token()))
  WITH CHECK (session_token = (SELECT public.bloom_request_token()));

-- Stones and draws :: belong to a session the caller holds
CREATE POLICY "bloom stone insert by session holder" ON bloom_stones FOR INSERT TO anon, authenticated
  WITH CHECK (session_id IN (SELECT id FROM bloom_game_sessions WHERE session_token = (SELECT public.bloom_request_token())));
CREATE POLICY "bloom stone read by session holder" ON bloom_stones FOR SELECT TO anon, authenticated
  USING (session_id IN (SELECT id FROM bloom_game_sessions WHERE session_token = (SELECT public.bloom_request_token())));
CREATE POLICY "bloom draw insert by session holder" ON bloom_oracle_draws FOR INSERT TO anon, authenticated
  WITH CHECK (session_id IN (SELECT id FROM bloom_game_sessions WHERE session_token = (SELECT public.bloom_request_token())));
CREATE POLICY "bloom draw read by session holder" ON bloom_oracle_draws FOR SELECT TO anon, authenticated
  USING (session_id IN (SELECT id FROM bloom_game_sessions WHERE session_token = (SELECT public.bloom_request_token())));
