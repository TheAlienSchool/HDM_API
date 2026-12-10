# REPO MAP :: The Ocean of the HDM Insights Academy

*Where everything in this repository lives, drawn as one ocean, from the surface a visitor touches down to the seabed where older copies rest. Read it top to bottom the way a Creative Oceanographer reads water: surface, currents, reef, deep, seabed, harbor.*

```mermaid
flowchart TB
    accTitle: The repository as one ocean
    accDescr: Six zones from the visitor-facing surface down to the archive seabed, with the harbor of tools beside them. Arrows show which zones feed the surface.

    subgraph SURFACE["The Surface :: what a visitor touches"]
        S1["index.html :: the HIA hub"]
        S2["explorers/ :: the instruments"]
        S3["root instrument pages :: Crossover, Exploratorium, Phase-State, Resonance Map and Library"]
        S4["vault/HDM_Silent_Treatment :: ping/"]
    end
    subgraph CURRENTS["The Currents :: shared systems under every page"]
        C1["js/ :: app, journey, comfort, Moon Time"]
        C2["assets/ :: images, audio, cartridges"]
        C3["api/ :: netlify/ :: vercel.json"]
    end
    subgraph REEF["The Reef :: living source the site reads"]
        R1["PHASE_STATE_ARCHITECTURE.md :: four pages link it"]
        R2["active-insights/ :: glossary data"]
        R3["studies/ :: molecular mathematics"]
    end
    subgraph DEEP["The Deep :: source waters, for study"]
        D0["canon/ :: KzA's written canon, cited in code comments"]
        D1["research/ :: research_notes/ :: reports/ :: scar_wash/ :: magnetism/"]
        D2["Crumble/ :: Phi to Explore/ :: planning/ :: studio/"]
        D3["root .md briefs (29 files)"]
    end
    subgraph SEABED["The Seabed :: older copies at rest"]
        B1["HDM/ :: 99 files, 67 duplicated elsewhere"]
        B2["Dodeca_insight/ :: images duplicated in assets/"]
        B3["vault Exploratorium v1 to v3 :: scratch :: testing :: patches"]
    end
    subgraph HARBOR["The Harbor :: tools that tend the water"]
        H1["scripts/ :: riddler_scan, clarity_bridge_audit"]
        H2["tools/ :: supabase/"]
    end

    CURRENTS --> SURFACE
    REEF --> SURFACE
    DEEP -. "feeds the writing, read by no page" .-> REEF
    SEABED -. "read by no page" .-> DEEP
    HARBOR --> SURFACE
```

## What the soundings show (2026-12-09)

| Reading | Value |
| --- | --- |
| Git pack size | 824 MB |
| Redundant bytes in tracked duplicates | 390 MB across 101 groups |
| Largest duplicate pairs | Dodeca_insight + assets 162 MB · HDM + research 60 MB · HDM + scar_wash 57 MB · HDM + canon 53 MB · HDM + assets 52 MB |
| Folders no live page references | HDM, canon, research, research_notes, reports, scar_wash, Crumble, planning, magnetism, studio, Phi to Explore, scratch, testing |
| Live riddle sentences (`python scripts/riddler_scan.py`) | 0, with each kept line and its reason in `scripts/riddler_kept.txt` |

## Currents worth knowing

- **The live site serves the Surface, the Currents and the Reef.** `.vercelignore` keeps the Deep, the Seabed, the Harbor, root briefs, documents and private media off Vercel: 430 of 715 tracked files. A link check over the 94 served pages and scripts found 0 links into ignored files. The GitHub repository is public, so everything tracked there stays readable on GitHub.
- **`*.pdf` is ignored, and PDFs are still tracked.** The ignore rule arrived after the files did, so it guards only new ones.
- **The three root pages** `disengendered-mathematics.html`, `pain-creates-stories.html` and `visceral-resonance-field.html` are small forwarding pages to their `explorers/` homes. They stay, so older links keep working.

- **One instrument has a build step.** `explorers/many-thinks.html` and `explorers/many-thinks-app/` are built from `HDM/manythinks/` with `node scripts/build-hia.mjs`. Edit the source there.
- **`reports/` and `research_notes/` stay off the live site.** They hold working research for the instruments.

## Keeping the water clear

1. Before a page ships, run `python scripts/riddler_scan.py path/to/page.html`. Drafts work too: `echo "text" | python scripts/riddler_scan.py -`.
2. A new folder joins one zone on this map, and the map changes in the same commit. A folder in the Deep or the Seabed also joins `.vercelignore`.
3. A copy of a file lives in one place only. Link to it from everywhere else.
