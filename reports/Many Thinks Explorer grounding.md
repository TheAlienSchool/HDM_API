# Your triangle game proves its mathematics

**Yes, it is rooted.** Every theorem in the game holds, and all 43 keyed quiz answers are correct (36 in the question bank, 7 in the chapters). The app installs, type-checks and builds, and 82 of 82 tests pass (the docs' 68 is stale). Pseudo's slider demo called six near-golden triangles "isosceles"; your game replaced that guess with an equation. **Four things come first before it becomes an Explorer: back it up, because it exists only on this computer; say plainly which quiz answer is right; repair three ways a save can be lost; and correct a short list of sentences.** It also needs an HIA wrapper, because a normal build goes blank when opened by a link inside the Academy. A working wrapper has been prototyped: estimate 1–2 days. The largest errors found sit next door, in Chamber 04, where the formula is false as written and the picture cuts the triangle in the wrong place.

*How to read the evidence:* **run** means executed on 2026-12-10. **Read** means checked in the source. **Estimated** is labeled. `MT/` = `HDM/manythinks/`; `ui/` = `MT/client/src/components/learning/`; `lib/` = `MT/client/src/lib/`.

## The proof: one cut, every ratio, one golden setting

The game cuts an isosceles triangle ABC (base 1, legs r) at D, placed so that CD = 1/r. These results were derived by hand and checked by running your geometry code plus 200,000 random values of r.

- **For every r > 1,** BD = 1, and BCD is a copy of the whole at scale 1/r.
- **Only at φ, for r > 1,** is the leftover ABD isosceles, because r − 1/r = 1 has one positive solution. The "r > 1" clause matters: below 1, two other values also work.
- **At φ,** the angles are 36-72-72 and 36-36-108, matching MathWorld's [golden triangle](https://mathworld.wolfram.com/GoldenTriangle.html) and [golden gnomon](https://mathworld.wolfram.com/GoldenGnomon.html).
- **Pentagon and solids** hold: diagonal ÷ side = φ, and exactly five solids pass the corner test.

Two facts the game has yet to claim: for every r > 1, the leftover is **obtuse** and is a **gnomon** ([this construction](https://en.wikipedia.org/wiki/Gnomon_(figure))). φ adds "golden." φ is an exact crossing, where AD and BD trade places as the longer side; "phase transition" would be false.

Your title is sound too. Side names nest (equilateral inside isosceles), while angle names take turns (right or obtuse, one at a time). That second half keeps the title from meaning "anything goes."

## Corrections, ranked

**Before release**

1. **Feedback hides the answer.** `ui/MissionConsole.tsx:409` gives any chosen option the success color. Replace its class test with: `feedback ? (index === question.correct ? "correct" : feedback.choice === index ? "retry" : "") : ""`. Both styles already exist in your CSS. At `:452`, replace "We have a useful comparison to carry forward." with `` `The answer is ${String.fromCharCode(65 + question.correct)}. Here is why.` ``
2. **One renamed question erases later answers.** In a run, renaming one ID kept 4 of 57. `lib/journeyEngine.ts:561`: keep a `lastIndex`, skip only records where `record.index <= lastIndex`, and let the replay renumber the rest.
3. **An unrecognized save is overwritten on load.** `MT/client/src/hooks/useJourney.ts:31–54`: copy the raw text to a `-backup` key before the first write.
4. **Restore can replace progress with nothing and report success.** `useJourney.ts:123`: ask for confirmation, showing both answer counts, before replacing.
5. **Cover art returns 404 away from Manus.** `ui/ChapterStory.tsx:90` and `ui/CinematicCover.tsx:66`: point both to a local copy of `MT/offline/assets/image-1.webp`.
6. **Accessibility.** The cut line BD, your main object, has about 1.6:1 contrast (3:1 is the [WCAG](https://www.w3.org/TR/WCAG22/) floor). `ui/TriangleLab.tsx:222`: use `stroke={ink}`. At `:20`, change the focus outline to `#64721f`. `ui/SolidsLab.tsx:127–128`: a focusable drawing is labeled an image; remove `tabIndex`, since sliders already do the job. Move focus to the feedback after an answer. Raise lab notes to 14px and labels to 12px.
7. **Brand spelling.** `ui/ChapterStory.tsx:731`, `MT/client/src/pages/Home.tsx:302` and `:637`: "SCõÖL" becomes "SCöÕL".

**Mathematical wording**

8. **"Lies flat"** (`ui/ChapterStory.tsx:606–607`) is false as written: four squares totaling 360° can also fold along a line. Use: "A total of exactly 360° can lie flat, and makes no pointed corner." Match `lib/challengeBank.ts:528`.
9. **"Regular"** (`ui/SolidsLab.tsx:338–339`) is false as written: it also admits solids that mix triangles and squares. Use: "every face is the same regular polygon, and every corner has the same arrangement."
10. **"The exact equation r − 1/r = 1"** (`lib/challengeBank.ts:249`) names a test without applying it. Use: "Showing that our r satisfies r − 1/r = 1 exactly."
11. **"≈" printed on exact slider values** (`ui/TriangleLab.tsx:240, 279`). Use "=". Line 379 should print BC = 1 and BD = 1 the same way.
12. **"Edge margin"** (`ui/MechanicsLab.tsx:386`) ignores front and back, so it can read 0.70 m when an edge is 0.30 m away. Use "Side-edge margin."
13. **"Shear"** (`ui/MechanicsLab.tsx:46, 297`): a true shear keeps area, and this motion shrinks it. Use "racking" and "Top-edge shift."
14. **Glossary** (`lib/learningContent.ts`): `:358` "used as a factor three times"; `:319` "A rotation, reflection or other rigid motion that maps a figure exactly onto itself."
15. **Source for φ in the solids** (`MT/docs/math-workings.md:195`): replace citation [7] with [Regular Icosahedron](https://mathworld.wolfram.com/RegularIcosahedron.html).

**Polish**

16. **Abacus fills early** (`ui/AnalogAbacus.tsx:50`): `Math.round` shows full at 20 of 21. Use `Math.floor`.
17. **"CHAPTER 08 / 07"** (`Home.tsx:353`): show "RETURN" on the last page.
18. **Riddle lines.** `ui/CinematicCover.tsx:42–43`: "Move a triangle. See which names stay true." `ui/MissionConsole.tsx:136`: "Evidence over arrival" becomes "Your practice for this chapter."

## The learning experience: strong labs, heavy gate

The labs, honest wording and open chapters are ready. **The mastery engine is the weak part.** It takes 57 perfect answers following the recommended route. Options never shuffle, and a failed final round repeats the same eight questions, so memory can pass it. Estimated time is 80–120 minutes for full mastery, against 40–50 minutes to explore. In one study of learning transfer, initial [multiple-choice practice carried over less](https://sc-pan.github.io/pdf/PR_2018.pdf) than other formats, while [explanatory feedback](https://people.acer.org/en/publications/effects-of-feedback-in-a-computer-based-learning-environment-on-s/) was far more effective than right/wrong alone (0.49 against 0.05).

Five changes earn their cost:

- **Make mastery a challenge a visitor may choose.** Explore, and keep one finding per chapter. This matches HIA's self-directed learning. **It also touches the hidden chapter, which opens at that gate, so it is your decision.**
- **Let φ be found.** Today "near φ" counts only after the exact button (`ui/TriangleLab.tsx:104–110`). Reverse it: predict, hunt, then reveal. Add a ruler choice. Steps of 1/10 miss 4/3, and steps of 1/3 land on it. Every ruler made of equal fractions of 1 misses φ. The caption needs care: missing φ with one ruler leaves its irrationality unproved.
- **Give the names chapter a free triangle.** The lab always shows an upright isosceles one, the shape people [already picture](https://www.unige.ch/fapse/dimage/download_file/view/43/300), so a visitor cannot make a scalene.
- **Teach what gets tested.** Equal angles face equal sides; angles total 180°; area grows by the square of length. All three are tested before the main text explains them.
- **Add a subtitle:** "One triangle can have several true names." Inclusive naming is [known to be hard](https://eprints.soton.ac.uk/49731/1/Fujita_Jones_RME_vol9_2007.pdf).

The sentences read at about grade 6; the ideas climb to about grade 10. "Seven years old in wonder" fits the tone, and the real audience is curious teens and adults.

## Four additions worth making

1. **One line, changing jobs (small).** As r moves, BD becomes a *median* at √2, where both pieces have equal area, and an *angle bisector* at φ. It keeps length 1 throughout. Invite a prediction, then light a lamp at each exact setting. At φ, AD = BD, the bisector, the 36° apex and the area ratio φ arrive together. Tell visitors this is **one discovery read several ways**.
2. **Cut again (small to medium).** Repeat the cut, and every vertex lies on one exact spiral, for every r > 1. With B = 0, C = 1 and A as a complex number, the map is z → 1 − z/A and the center is A/(1 + A). The leftovers always add up to the whole: at √2, ½ + ¼ + ⅛ + … = 1. Thompson gives [the gnomon principle](https://www.gutenberg.org/cache/epub/55264/pg55264-images.html).
3. **720 in the corner lab (very small).** VertexLab already shows each corner's missing angle. On every convex polyhedron those gaps [total 720°](https://mathworld.wolfram.com/DescartesTotalAngularDefect.html). So 720 ÷ gap = number of corners: a cube leaves 90°, and 720 ÷ 90 = 8.
4. **φ has a sibling at seven (hunt level).** At r ≈ 2.247, your same cut leaves the [heptagonal triangle](https://mathworld.wolfram.com/HeptagonalTriangle.html), with angles in ratio 1:2:4. φ belongs to five, and 2.247 to seven.

## The bridge to HIA: what carries weight

| HIA idea | Mark | Wording that holds |
|---|---|---|
| φ = 1 + 1/φ; x² = x + 1 | **THEOREM** | The long side is a whole base plus a small base. |
| X ⊗ X = 1 ⊕ X (Chamber 02) | **THEOREM** (φ² = φ + 1); **ANALOGY** (particles) | The triangle and the [Fibonacci particles](https://ar5iv.labs.arxiv.org/html/0902.3275) share an equation. |
| Order matters (Chamber 06) | **THEOREM**, restated | Different order of cuts, different landing place. The printed A ⊗ B ≠ B ⊗ A is misstated, and "irreversible" is false: every braid crossing has an inverse. |
| Two different pieces, one whole; UNION | **THEOREM** (pieces); **ANALOGY** (people) | Different shapes complete one triangle with no gap. |
| Learning as re-membering | **ANALOGY** | Every copy, however small, carries the angles of the whole. |
| φ as semiconductor gate | **UNSUPPORTED** | Leave out. |
| φ, brain rhythms, 0.10 Hz breath | **UNSUPPORTED** here | Leave out. The [φ brain paper](https://pubmed.ncbi.nlm.nih.gov/20350536/) is an argument from mathematics; the ~0.10 Hz breathing rhythm comes from a body delay unrelated to φ, and [varies by person](https://www.frontiersin.org/articles/10.3389/fnins.2020.570400/full). |
| "Nautilus chambers expand by φ" (`explorers/phi-explorer.html:822`) | **FALSE** | Measured shells [grow by a different ratio](https://link.springer.com/content/pdf/10.1007/s00004-018-0419-3.pdf). |

**Chamber 04, the nearest neighbor, needs three repairs.**

- **Formula** (`explorers/phi-chamber-04.html:556, 559, 666`). "Whole + Gnomon = φ × Whole" is false as written for areas. Use: **"Copy + Gnomon = φ² × Copy (area). Every side grows by φ."** The added area is φ times the copy; 0.618 is the added length on one side.
- **Picture** (lines 1240–1241 and 1251–1252). Dividing by `PHI` puts D at the wrong point. I ran it: the first tap makes 54-54-72 and 18-36-126. Divide by `(PHI * PHI)` and the true 36-72-72 and 36-36-108 appear.
- **Words.** Line 562 says triangle growth founds the five solids: unsupported; they come from corner angles. Line 570 quotes The Mars Math Club calling the gnomon an "inverted piece"; the gnomon is the obtuse piece beside the copy. Pseudo can confirm whether the club said it.

Also check the quotation in Chamber 07 (`explorers/phi-chamber-07.html:568`). The author is Belinda, not "Bernhard," Pletzer, and the words appear nowhere in the abstract. Treat it as unverified until someone opens the paper.

**Your five variables** can meet the geometry as blank questions, unscored, because their meanings are yours to write. The closest pair is Crystal Silo Effect: "Which name are we still using after the shape has changed?" One question back: `active-insights/glossary-variables.json:21` uses ≥, while its gloss says the story changes *more slowly* than the pain, which calls for ≤.

## Build it as one page, in this order

**Recommendation: keep the React app, package it as one script, and give it a normal HIA page.** This was prototyped and worked by direct address and by two round trips through the site's page-swap. Estimates: wrapper 1–2 days; a plain-HTML rewrite 5–8; a partial port 2–4. Linking to Manus takes under an hour and leaves the Academy with separate saves.

1. **Commit it today, locally; hold the push.** Your GitHub repository is public and its root license is the Unlicense, which gives everything away, while the game's own file says MIT. A push would publish the art, the letter and the hidden chapter's source.
2. **Make corrections 1–15.** Freeze question IDs until correction 2 lands.
3. **Prune and house it** in one tracked place, such as `studio/many-thinks/`. The server, database and most interface files are unused.
4. **Package it.** Adapt `MT/offline/vite.config.ts`: one script in IIFE format, `Home` as entry, no router. Put it in `explorers/many-thinks.html` with a companion folder (a folder named `dist` would be ignored by git). Keep "fonts" out of stylesheet filenames; the page-swap drops those.
5. **Wire it in:** `explorers/index.html` (~831), `index.html` (~1488), `resonance-map.html` (~935), `js/journey.js` titles, `js/sonic-field.js` ("measure"), `sitemap.xml`, `REPO_MAP.md`.
6. **Repair Chamber 04,** then link the two. Chamber 04 builds with φ already chosen; this game lets a visitor find it.
7. **Check:** run `scripts/riddler_scan.py`, then test by link, direct address, Back button and phone width. Watch five newcomers.
8. **Then add** the four additions, one at a time.

## Decisions that are yours

- **The gate:** required, optional, or optional with the hidden chapter still earned.
- **Your name.** The cover, letter and code address you by full name. Keep it as a dedication, or greet the visitor.
- **License and credit:** code, art and writing can differ. Confirm with Pseudo how they wish to be credited.
- **Look:** the game's cream pages, or HIA's dark ones.
- **Balance section:** keep it, or make it a side room; no later chapter uses it.

The hidden chapter was checked. It is accurate and respectful. Optional refinements wait in `research_notes/Many Thinks Explorer grounding/non_geometry_claims.md`; open that file when you want to know.

## What was not checked

No learner was observed, so every teaching claim is a prediction. Screen readers, Safari and real phones went untested. The riddle scan has yet to run on the game's text. Contrast and time figures come from code. The prototype ran in one browser. The Manus copy went unvisited, and whether Netlify or Vercel serves the live site is unsettled. Image origins and dependency licenses need a record.

## Conclusion

Pseudo's demo asked, "is this close enough to φ?" You answered with a better question: "which equation would make it true?" That is the lesson this Explorer adds to HIA, and it is already in your hands. The habit travels, too: the same test that cleared your game found Chamber 04's wrong cut. Rooting the new room improves the rooms beside it.
