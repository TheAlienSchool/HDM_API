# Many Thinks: build check and HIA integration

Tags: **[RAN]** executed or seen in the scratch copy on 2026-12-10. **[READ]** read in source. Paths are relative to `C:\Users\Kzaka\Documents\GitHub\HDM_API\`; `MT` = `HDM/manythinks`. No web sources were used; citations are file paths or run results.

SPOILER FLAG: the app holds a hidden chapter kept secret "per the surprise request" (`MT/TODO.md`), and the cover reads "FOR KAMAU ZUBERI AKABUEZE", so KzA may be the person it is kept from. This file does not describe it. The raw source (`InnerChapter.tsx`, `docs/inner-sources.md`) does.

## 1. Does it run, pass, and build?

### Takeaway
Yes. Install, 82 tests, type check, production build and offline single-file build all succeed. All chapters render with no JavaScript errors. Two things break off Manus hosting: the cover art, and any address other than `/`.

### Cited Findings
- `pnpm install --frozen-lockfile --ignore-scripts` succeeded (pnpm 10.18.0, Node 22.18.0, 94 s) — [RAN]
- **82 of 82 tests pass in 7 files**: geometry 24, innerGeometry 11, journeyEngine 27, navigation 8, units 6, server 6. The "68" claim in `MT/docs/engine-contract.md` is an older count; `MT/TODO.md` says 82 — [RAN]
- `tsc --noEmit` clean; `vite build` finished in 6 s — [RAN]
- Bundle: main JS 406.6 kB (127.3 gz), CSS 147.9 kB (26.8 gz), chapter/mission/proof/inner chunks about 177 kB (45 gz). Whole folder 770 kB on disk — [RAN]
- `node scripts/build-offline.mjs` works: one HTML file, 2,743,803 bytes (1.77 MB gz). Large because 781 kB of fonts are base64 and the cover art is inlined in two components — [RAN]; [READ MT/offline/vite.config.ts]
- Walked cover, seven learning chapters and the return chapter; opened Read, Experiment and Show the work tabs on each (return has none). No JS errors. Only console error: 404 for the cover image — [RAN]
- r = φ preset: readout "φ (exact)"; remainder ABD is isosceles, obtuse, 36/36/108 degrees, 61.8% of the area; copy BCD is isosceles, acute, 36/72/72, 38.2%. Nearby r = 1.62 correctly reports a scalene remainder. All three golden-chapter experiments were recorded — [RAN]
- 375 px: zero horizontal overflow on every chapter. Weak spots: text as small as 6–7 px in places, 8–19 controls per page under 32 px tall (some hidden or in-diagram text may be counted), pages 3,100–6,300 px long — [RAN]
- Reduced motion: **not emulated** (the tool has no switch). Read: there are only hover/press transitions, no keyframe or auto-rotating animation in the lesson code; `experience.css:1768` and `index.css:1302` switch transitions off — [READ]
- Mastery route finishes: a scripted run reached full mastery in 57 correct answers and 698 points, no deadlock; loaded as a save, the app showed 7/7 and the hidden chapter opened — [RAN]
- Cosmetic: the return page reads "CHAPTER 08 / 07 LEARNING CHAPTERS" — [RAN]

### Inferences
- `TriangleLab` at φ leaves the slider thumb on 1.62 (step 0.01) while the state is exactly φ; harmless.

### Gaps
- Not tested: screen readers, Safari/iOS, real phones. Not every slider or Platonic-solid control was exercised.

## 2. What is dead scaffolding, and what goes off-site?

### Takeaway
The learning experience needs no server. Everything server-side is unused template. As built, the only third-party requests are Google Fonts, plus a broken Manus image path.

### Cited Findings
- `App.tsx` mounts only `Home`; `Home` uses the learning components, React, lucide icons and Radix Dialog — [READ]
- Dead: all of `server/`, `drizzle/`, `shared/`; `AIChatBox`, `DashboardLayout(+Skeleton)`, `ManusDialog`, `Map`, `ComponentShowcase`, `useAuth`, `trpc.ts`, `const.ts`, `useComposition`, `usePersistFn`, `useMobile`, and nearly all of `components/ui/` (only `tooltip` and `sonner` are mounted). None of the main ones appear in the built JS — [RAN: searched the bundle]; [READ]
- `debug-collector.js` (28 kB) ships as a file, is injected only outside production, and posts to the same host at `/__manus__/logs`; the production page never loads it. Drop it anyway — [READ MT/vite.config.ts]; [RAN: built HTML has no tag]
- `api/platform/config.js` is requested and sets empty Manus values; nothing in the lessons uses it — [RAN]
- The normal build leaks source locations: 1,199 `data-loc` attributes from the jsx-loc plugin. The offline build has 0 — [RAN]
- No analytics or tracking. Sources links open only on click — [READ; network log RAN]
- Cover art and favicon point to `/manus-storage/...`, absent here. Both exist in `MT/offline/assets/` (`image-1.webp` 471 kB, `image-2.webp` 45 kB) — [RAN 404]
- `offline/` contains the single-file edition's entry, Vite config, 17 woff2 fonts (212 kB), inlined font CSS and both images — [READ]
- Docs say it is already public at `manythinks-fm4f5rkr.manus.space` — [READ MT/TODO.md]; not visited

## 3. Is the state code correct?

### Takeaway
The engine is sound in normal play and rejects bad data safely. Three save-loss weaknesses deserve fixing before release; the first blocks free editing of the question bank.

### Cited Findings
- Round trips are exact, including after four failed transfer rounds; bad JSON and arrays are refused with progress kept; reset works; an unknown `?chapter=` falls back to the cover — [RAN]
- **Bug 1, high: one unknown question ID wipes everything after it.** Replay needs contiguous indices (`record.index !== state.answers.length + 1` then skip). Renaming one ID at position 5 kept **4 of 57** answers. Question IDs must stay frozen, or fix by re-indexing accepted records — [RAN]; [READ journeyEngine.ts normalizeJourney]
- **Bug 2, medium: unrecognised saves are destroyed on load.** A version-3 save normalised to empty and was immediately overwritten (57 to 0) — [RAN]; [READ useJourney.ts persist effect]
- **Bug 3, medium: restore has no confirmation.** An empty version-2 file or a legacy file replaced 57 answers with 0 while showing a success message — [RAN]
- Low: opening a hint, leaving and returning clears the "hinted" flag, because the station remounts — [READ MissionConsole]
- Low: two open tabs overwrite each other (no storage listener). Keys `many-thinks-*` are host-wide and lack the HIA `hia_` prefix — [READ]
- Low: chapter moves use `replaceState`, so browser Back leaves the book instead of stepping back a chapter; other query parameters are dropped — [READ Home.tsx]
- **Subpath blocker: at `/explorers/many-thinks/` the normal build jumps to `/404`.** Its router knows only `/`, and NotFound redirects. The offline entry mounts `Home` with no router and works at any path — [RAN both]

## 4. The overlap inside Crumble

### Takeaway
The 114 stray files were exact-path matches for Many Thinks files, changed no tracked Crumble file, and would have broken Crumble's type check but not its build. **They are gone: moved to the Windows Recycle Bin at 03:37:36–43 on 2026-12-10, during this research, not by this researcher.**

### Cited Findings
- At session start `git status` listed them; by 03:38 only `HDM/manythinks/` (and `research_notes/`) was untracked. The Recycle Bin shows the files with a Crumble origin at 8:37 AM UTC (3:37 local). A list, `strays.z`, was written to the shared scratchpad at 03:37:08, which points to a coordinating session — [RAN]. The actor is inferred.
- The list holds 114 files; 114 of 114 exist at the same path in MT and none is unique to Crumble: 9 root files, `attached_assets/`, `client/` learning components/lib/CSS/hooks, `docs/`, `drizzle/`, `offline/`, `scripts/`, `server/` (except `server/index.ts`), `shared/` (except `const.ts`) — [RAN]
- 80 further MT paths collide with **tracked** Crumble files: 60 identical shared template files, 20 different (`package.json`, `App.tsx`, `Home.tsx`, `index.css`, `vite.config.ts`, `tsconfig.json`...). Copying MT over Crumble would have overwritten those 20; that did not happen — [RAN]
- `git diff --stat -- Crumble` is empty: no tracked file changed — [RAN]
- Effect, simulated in scratch with MT's copies: Crumble alone type-checks with 0 errors and builds. With strays: **30 TypeScript errors** (`pnpm check` fails); `vite build` still passes with the same 356 kB JS and 6 kB more CSS; 76 tests pass and 2 server test files fail to load (Crumble has no tests of its own) — [RAN]

### Gaps
- Byte identity of all 114 could not be re-checked because they were already gone.

## 5. HIA conventions a new Explorer must meet

### Takeaway
HIA Explorers are single HTML pages with no build step. The shared page-swap in `js/app.js` is the main hazard, and it breaks a normal React/Vite build.

### Cited Findings
- **A normal Vite build goes blank when opened by a link inside the HIA.** The swap re-creates `type="module"` scripts as ordinary scripts: "Cannot use 'import.meta' outside a module", empty root. A direct address load of the same build is fine at `/` — [RAN with scratch copies of `explorers/` and `js/`]; [READ app.js injectNewPage]
- The only link types the swap leaves alone are `target="_blank"`, mailto/tel and other hosts — [READ app.js ~590]
- The swap drops links whose address contains "fonts", so a Google Fonts tag on a new page will not load when arriving by swap. Put `@font-face` rules in the page's own CSS, with no "fonts" in the filename — [READ app.js]; fallback fonts seen [RAN, no font link in the test page]
- Page template: SEO/OG/JSON-LD head, clarity-bridge nav (Hub, Library, Lab, Map), then app.js added with `document.write` only when not framed — [READ phi-explorer.html tail]. app.js adds Comfort, sound and the MåGNET button.
- Visits are recorded automatically by path in `hia_visited_v1` — [RAN]
- Sound: `js/sonic-field.js` `PAGE_MOVES` has no match for `many-thinks`, so it would default to "notice"; its siblings sit in "measure" — [READ]
- Hosting: `vercel.json`/`netlify.toml` are static with no build command. `.vercelignore` excludes `HDM/` and `Crumble/`. Root `.gitignore` ignores any folder called `dist/` — [READ]. Frame header is SAMEORIGIN, so a same-site iframe is allowed.
- **Crumble is not deployed or linked.** Vercel ignores it and no page links into it. The site's "Martian Stone Fruit Crumble" is a separate hand-written page, `explorers/architecture-of-resonance.html` — [READ]. So there is no precedent for a live React app here.
- Pre-existing HIA bug: swapping back into `explorers/index.html` throws "Identifier '_isStillnessActivating' has already been declared" (`let` at line 1382) — [RAN]
- `REPO_MAP.md` requires: run `python scripts/riddler_scan.py <page>` before shipping; each new folder joins one zone; a file lives in one place.

### Overlap with existing instruments
| Existing | Overlap | What Many Thinks adds |
|---|---|---|
| `phi-chamber-04.html` (Gnomon Builder) | **Closest.** Golden triangle cut into a smaller copy plus gnomon, repeated; φ is hard-coded (~line 1240) | Any r, so φ is discovered as the one value where the remainder turns isosceles; measurements; near vs exact |
| `phi-explorer.html` | Pentagon, diagonals, star | Triangle naming, proof pages, recorded experiments |
| `platonic-solids-lab.html` | Five solids, duals, Euler count, tones | Nets that fold; why only five (corner-angle test) |
| `dodecahedron-explorer.html` | One solid, symbolic faces | Little overlap |

Many Thinks also adds what no Explorer checked here has: starting from a point and an angle, rigidity and balance, sides-versus-angles classification, the `u` unit lab, spaced retrieval with mastery, and save/export — [READ]

### Gaps
- Which host is live is unsettled: sitemap and OG tags use `ping-hdm.netlify.app`, while `REPO_MAP.md` speaks of Vercel. Netlify has no ignore file.
- Whether `glossary-graph.json` is generated or hand-edited is unknown.

## 6. Options and recommendation

### Takeaway
**Ship the existing React app as a one-script static bundle inside a normal HIA page** (an adapted Option A). It was prototyped in scratch and worked on direct load and two full swap round trips. Keep the port of TriangleLab as an optional later step.

### Cited Findings
| Option | Verified result | Effort (estimate) | Main cost |
|---|---|---|---|
| A0. Plain `vite build` in `explorers/` | **Fails**: /404 redirect, blank on swap, missing art [RAN] | n/a | Not usable |
| **A. One-script bundle plus HIA wrapper page** | **Works** [RAN]: 497 kB JS (158 gz), 148 kB CSS (27 gz), 471 kB art | **1–2 days** incl. fixes and copy pass | A build step for one page; cream look differs from HIA dark |
| B. Rewrite as vanilla HTML | not tried | 5–8 days | Re-does about 5,000 lines of TSX and 3,400 of CSS; loses component reuse |
| C. Hybrid: port TriangleLab, geometry, engine | not tried | 2–4 days | Engine pulls in question bank and content; loses most chapters |
| D. Link out to Manus | not tried | under 1 hour | Leaves the Academy; separate saves; outside hosting |

### Inferences: recommended steps
1. **Give the source a home.** `HDM/manythinks` is untracked and in the "older copies" zone. Move a pruned copy to one tracked, Vercel-ignored place, e.g. `studio/many-thinks/` (learning components, lib, tests, two CSS files, offline entry, docs). Drop server, drizzle, shared and unused ui files.
2. **Add an HIA build config** copied from `offline/vite.config.ts`: IIFE format, entry mounting `Home` only, cover as a file path rather than base64, jsx-loc left out. (Scratch version proven.)
3. **Create**: `explorers/many-thinks.html` (SEO head, `#root`, bundle script **in the body**, clarity-bridge nav, app.js snippet); `explorers/many-thinks-app/many-thinks.js` and `.css` (not a folder called `dist`); `assets/many-thinks/pseudo.webp` and favicon; woff2 files with `@font-face` in that CSS.
4. **Fix before release**: the three save bugs; "08 / 07"; minimum text size; decide on the named cover line and the hidden chapter.
5. **Wire in**:
   - `explorers/index.html`: card after the Transformation Lyre (~line 831)
   - `index.html`: Movement III hub card near the φ Ocean (~line 1488)
   - `resonance-map.html`: card in `#atlas-measure` (~line 935)
   - `js/journey.js`: `TITLES` entry `'many-thinks'`; optionally gather its reflections
   - `js/sonic-field.js`: add `many-thinks` to the "measure" pattern
   - `sitemap.xml` (~line 169); `REPO_MAP.md`
   - Cross-links from `phi-chamber-04.html`, `phi-explorer.html`, `platonic-solids-lab.html`
   - `active-insights/glossary-graph.json`: one instrument node plus a `move:measure` edge
   - `active-insights/active-insights-glossary.json`: no hits for triangle or gnomon terms; candidates: similar triangles, golden triangle, golden gnomon, unit (u), vertex, net
6. Run `riddler_scan.py`, then test by link, by direct address, by Back, and at 375 px.

Optional phase 2: a small native TriangleLab inside `phi-chamber-04.html`, so a visitor moves r and finds φ.

### Gaps
- Effort figures are estimates. `riddler_scan.py` was not run on the app's text.
- Prototype tested in one Chromium browser pane only; the CSS bundle's reset styles were not checked against every HIA overlay.
- Scratch artifacts (temporary): `C:\Users\Kzaka\AppData\Local\Temp\claude\s\994087805693\scratchpad\srv\hia\explorers\many-thinks.html`; config `C:\Users\Kzaka\AppData\Local\Temp\claude\s\994087805693\scratchpad\build\offline\vite.hia.config.ts`. The test server was stopped.
