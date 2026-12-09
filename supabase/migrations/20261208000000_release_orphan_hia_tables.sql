-- Release two HIA tables that held no rows, had no writer or reader anywhere
-- in the code, and no foreign keys pointing at them (audited 2026-12-08).
-- KzA's rule: eliminate empty tables whose source material cannot be
-- reverse engineered.
--
-- Kept, because their source is known:
--   somatic_traces     -- written by the live synthesis-oracle edge function
--   magnetic_insights  -- 10 rows: 1 MåGNETite Forge output + 9 guide entries
--                         (ELLIAN, CLOPS, GLEAM)
--
-- To restore the shapes if a purpose arrives later:
--   create table public.magnet_activations (
--     id uuid primary key default gen_random_uuid(),
--     session_token uuid, magnet_identity text, activation_mode text,
--     groove_state jsonb, activated_at timestamptz default now());
--   create table public.wisdom_cartridges (
--     id uuid primary key default gen_random_uuid(),
--     node_index integer, title varchar(255), content text,
--     embedding vector(1536), updated_at timestamptz default now());

drop table if exists public.magnet_activations;
drop table if exists public.wisdom_cartridges;
