# Geometry verification: "Many Things Can Be Triangle At Once"

Method: every claim was re-derived by hand, then checked by running the game's own `geometry.ts` / `solids.ts` in Node and an independent Python script (200,000 random r in (0.5, 50); maximum identity error 1.4e-14). "Computed" marks those checks. Nothing was run in a browser; UI statements come from reading the code. Paths: `lib/` = `HDM/manythinks/client/src/lib/`, `ui/` = `HDM/manythinks/client/src/components/learning/`, `docs/` = `HDM/manythinks/docs/`.

**Bottom line.** No keyed quiz answer is wrong and no core theorem is wrong. The only outright errors are in the original packet demo (false golden equality at 6 slider positions; apex off-canvas on 56% of the slider, including the default). The game fixes both. What remains is imprecise wording, two weak citations, and a large set of missed special ratios.

Severity: **E** = real error, **I** = imprecise and worth fixing, **Q** = quibble, **OK** = verified.

## 1. Is the cut construction right, and what special values does the game miss?

### Takeaway
All construction claims hold for r > 1. The game under-sells its own cut: ABD is obtuse at every r and is a true gnomon at every r; r = √2 makes it a fair half cut; r ≈ 2.247 makes it the heptagonal triangle.

### Cited Findings

| Claim | Where | Verdict | Evidence | Fix |
|---|---|---|---|---|
| BD = 1 | docs/math-workings.md:47-77; ui/ProofNotebook.tsx:161-178 | OK | cos C = 1/(2r), so BD² = 1 + 1/r² − 1/r² = 1. Computed. | Simpler proof below |
| ABC ~ BDC (A↔B, B↔D, C↔C), scale 1/r | math-workings:88-94; lib/challengeBank.ts:171-183 | OK | Shared angle C, sides in ratio r. | None |
| "Do not write ABC ~ DBC" | docs/geometry-curriculum.md:55 | OK | D is a base corner of the copy, so it cannot match apex A. | None |
| Letter order has one right form | curriculum:47; ui/ChapterStory.tsx:313-314 | Q | **ABC ~ BCD is also a correct ordered similarity**, because ABC is isosceles and B, C can swap (BC/AB = CD/BC = BD/AC = 1/r). So the packet's comment "BCD ~ ABC" is valid too. The quiz stays safe: neither distractor is valid. | Optional line: "BCD also works: the copy has a mirror" |
| Area split 1/r² and 1 − 1/r² | math-workings:96; geometry.ts:83-84 | OK | Computed | None |
| ABD isosceles only at φ (r > 1) | math-workings:108-125; challengeBank:219-256 | OK | r > 1 and r > r − 1/r leave only r − 1/r = 1. | Keep the words "for r > 1" (see r < 1 below) |
| Angles at φ: 36/72/72 and 36/36/108; BD bisects B only at φ | math-workings:127-134; curriculum:73-77 | OK | Bisecting needs b = 2a, forcing a = 36°. MathWorld gives the [golden triangle's π/5 vertex angle](https://mathworld.wolfram.com/GoldenTriangle.html) and the [gnomon's 36/36/108](https://mathworld.wolfram.com/GoldenGnomon.html). | None |
| Obtuse / right / acute change at r = 1/√2 | math-workings:43; ProofNotebook:410-412 | OK | cos a = 1 − 1/(2r²) | None |
| ABD triangle inequalities | math-workings:98-106 | OK | | None |
| Square-and-compass φ construction | math-workings:136-143; curriculum:79-87 | OK | MR = √5/2, PT = φ. AC/AD = AD/DC = φ. | None |
| r = 1 makes D reach A, leftover area zero | ProofNotebook:119-122 | OK | BDC then coincides with ABC. | None |
| "A different position for D requires a fresh similarity test" | ChapterStory:290-291 | OK, can be stronger | For r > 1 this is the *only* interior point of AC giving a copy of ABC: the piece must have angles a, b, b with b at C, and every other assignment puts D at an endpoint. | "Only one spot on AC works" |

**What happens below r = 1 (the game never shows it).** Define D on ray CA with CD = 1/r.
- BD = 1 and ABC ~ BDC still hold for every r > 1/2. For r < 1, D lies beyond A, the "copy" is *larger* than ABC, and AD = 1/r − r. Computed.
- On this extended domain ABD is isosceles at **three** values: r = 1/φ ≈ 0.618 (sides 1/φ, 1, 1: golden triangle, while ABC is itself the golden gnomon), r = 1/√2 (right isosceles, AB = AD, BD the hypotenuse), and r = φ. So "only at φ" needs its r > 1 clause, which the game does state.

**Special values inside the slider range**

| r | What happens | Why it matters |
|---|---|---|
| every r > 1 | **ABD is always obtuse**: ∠ADB = 180° − b and cos ∠ADB = −1/(2r) < 0. It is never right or acute and never changes class. | Game says "obtuse" only at φ (ui/TriangleLab.tsx:420) and shows the label silently elsewhere. Good prediction question. |
| every r > 1 | **ABD is a gnomon**: adding it to BDC rebuilds the same shape larger. Being isosceles is what φ adds. [Wikipedia, Gnomon (figure)](https://en.wikipedia.org/wiki/Gnomon_(figure)) describes this very construction and the same φ-only condition. | Lets "gnomon" be earned before "golden" |
| every r > 1 | Repeat the cut inside BDC without end: scale 1/r each time; leftovers of area (1 − 1/r²), (1 − 1/r²)/r², … sum to exactly 1. MathWorld notes successive division points [lie on a logarithmic spiral](https://mathworld.wolfram.com/GoldenTriangle.html) in the golden case. | Strongest missing interaction |
| r ≈ 1.2808 = (1+√17)/4 | The two pieces have equal perimeter | Minor curiosity |
| **√2 ≈ 1.4142** | D is the midpoint of AC, BD a median, **pieces equal in area (1/2, 1/2)** but not congruent | Best missed value. "Equal area" vs "equal shape". Glossary `cevian` (lib/learningContent.ts:241-246) already says a midpoint line needs an extra condition; this is it |
| **φ ≈ 1.6180** | Four equalities land together: AD = BD, BD bisects B, D cuts AC in golden section, and area(ABD)/area(BDC) = r² − 1 = r | The area fact is missed; same equation as r − 1/r = 1 |
| √3 ≈ 1.7321 | Pieces split 1/3 and 2/3 | Simple fraction |
| 1.93185 | ABC 30/75/75; ABD 30/45/105 with AD = √2 | Regular 12-gon wedge |
| 2 | 1/4 and 3/4 | Already used |
| **2.24698** (root of x³ − 2x² − x + 1) | ABC 1:3:3 parts of 180°/7, ABD 1:2:4: **the [heptagonal triangle](https://mathworld.wolfram.com/HeptagonalTriangle.html)** (π/7, 2π/7, 4π/7) | Heptagon's version of the φ story |
| 2.87939 | Nonagon: ABD 20/60/100 | |

General rule: a regular (2k+1)-gon's two longest diagonals from a vertex plus the opposite side give this triangle with apex 180°/(2k+1): r = 1, φ, 2.247, 2.879 for 3, 5, 7, 9 sides. Also, r = circumradius/side of a regular n-gon gives apex 360°/n, so **φ is the decagon's radius/side**; MathWorld confirms [R = φs for the decagon](https://mathworld.wolfram.com/GoldenTriangle.html).

**A simpler proof.** Swing the base: a circle about B with radius BC meets AC again at D. The game uses this only for φ (math-workings:143), yet it works for every r > 1. Then BD = BC is given, ∠BDC = ∠C = ∠ABC, so the triangles are similar by angles and CD = 1/r drops out. No cosine rule. Its cousin is [Euclid IV.10](https://mathcs.clarku.edu/~djoyce/elements/bookIV/propIV10.html), which builds the triangle with base angles double the apex from the II.11 division; there BD is fitted equal to AC, the larger golden segment.

### Inferences
- Highest-value additions: √2 fair cut, endless cut, heptagonal triangle, "always obtuse" prediction.
- Order-of-letters feedback should never call "BCD" wrong.

### Gaps
- The special-value facts beyond the linked ones are my derivations, computed but without a textbook citation.

## 2. Is the packet demo sound?

### Takeaway
Two real errors: it announces a false golden equality at 6 positions, and it clips the apex above r ≈ 1.907, including at its own default r = 2.

### Cited Findings

| Claim | Where | Verdict | Evidence | Fix |
|---|---|---|---|---|
| `abs(r − phi) < 0.015` means isosceles | packet.html:15 | **E** | Fires at 6 of 391 positions: 1.605, 1.610, 1.615, 1.620, 1.625, 1.630. AD − BD there = −0.0181, −0.0111, −0.0042, +0.0027, +0.0096, +0.0165. All six are scalene. | Say "close to φ", add exact button (the game does) |
| Step 0.005 can reach φ | packet.html:3 | Never | Every stop is rational, φ is irrational. Nearest stop 1.620, off by 0.00197. | Exact preset |
| Canvas shows the triangle | packet.html:4-9 | **E** | A.y = 460 − h < 0 once leg > √(460² + 125²) = 476.68 px, i.e. **r > 1.9067**. From 1.910 to 3.000: 219 of 391 positions (56%). Default r = 2: A.y = −24. r = 3: A.y = −280. D, B, C always stay visible. | Fit-to-view; `fitPoints` (geometry.ts:90-112) already does it |
| Title "Acute Isosceles" | packet.html:2 | OK | Range 1.05-3 lies above 1/√2. Only the whole and the copy are acute; the leftover is always obtuse. | None |
| D at AD/AC = 1 − 1/r² | packet.html:11 | OK | (r − 1/r)/r | None |
| "BCD ~ ABC" | packet.html:10 | OK | See section 1 | None |
| "Golden Gnomon" name | packet.html:15 | OK name, wrong trigger | [MathWorld](https://mathworld.wolfram.com/GoldenGnomon.html) | |

### Inferences
- The packet's own flaw (a tolerance calling six different triangles "isosceles") is excellent lesson material for the golden chapter: "The demo says yes six times. How many are true?" Answer: none.

### Gaps
- Read from the saved excerpt, which omits CSS and the slider event code.

## 3. Is floating-point detection of φ sound?

### Takeaway
Yes. `r === PHI` is safe because PHI can only arrive from a button assigning that same constant; no slider position can trigger it. Tolerance failures exist but are far outside the UI range.

### Cited Findings
- **Reachability (TriangleLab.tsx:88, 108, 160, 240, 279, 419; ProofNotebook.tsx:108): OK.** Sliders use step 0.01 from 1.05 / 1.01, so they emit two-decimal values. All 196 split positions compute as scalene + obtuse leftover, acute isosceles copy; every classify position is correct.
- **Cosmetic effect (Q).** The HTML standard makes a range input [round a mismatched value to the nearest step](https://html.spec.whatwg.org/multipage/input.html), so at exact φ the thumb sits at 1.62. Since the control already holds 1.62, a direct drag to that spot should fire no change. The "Nearby: r = 1.62" button covers it. Inferred from spec and code; not browser-tested.
- **At φ:** computed sides 1.618033988749895, 0.9999999999999999, 1.0000000000000002. The 32-epsilon tolerance (geometry.ts:21) is what makes this isosceles; strict equality would fail. Angles 36, 36, 108.
- **Near φ (Q):** about 37 neighbouring doubles each side (within ~8e-15) also classify isosceles while `isGolden` is false. Unreachable in the UI.
- **At 1/√2:** correctly right + isosceles; the "right" window is about ±2.5e-15.
- **At the edges (unreachable):** `splitTriangle(1 + 2⁻⁵²)` yields "isosceles/right" for a sliver; r above about 1.2e7 misreports "right"; r = 1e17 throws. UI range 0.55-3 is safe.
- **"exact" wording (Q):** the preset is the nearest double to φ. math-workings:125 says it "represents" the exact value, which is right; SolidsLab.tsx:358 "exact coordinate constructions" should read "constructions".
- **Approximation sign misuse (I):** the lab prints "r ≈ 2.000" and "BC ≈ 1.000" for exact values (TriangleLab.tsx:240, 279, 379), against the game's own glossary rule (learningContent.ts:340-344). Fix: use "=" for exact slider decimals and for BC, BD.

### Inferences
- Use the existing `isGolden` field in place of repeated `r === PHI`; behaviour is identical.

### Gaps
- No live browser test.

## 4. Are the pentagon, Ptolemy and solids claims right?

### Takeaway
All correct. The five-solids argument is complete on exclusion and existence but only asserts uniqueness; "360° lies flat" is slightly overstated.

### Cited Findings

| Claim | Where | Verdict | Evidence | Fix |
|---|---|---|---|---|
| 108° interior, 72° step | math-workings:145-153 | OK | | None |
| Ptolemy gives d² = s² + sd, d/s = φ | math-workings:157-164; ProofNotebook:456-472 | OK | DA is a diagonal, so terms are right | None |
| Pentagon lab triangle, labels, star | ui/PentagonLab.tsx:49-94 | OK | Vertices 0, 2, 3 give 36/72/72; the "φ" label sits on a diagonal | None |
| Exactly five (p, q) pairs | ProofNotebook:558-590; ui/VertexLab.tsx:10-16 | OK | Enumerated; matches [Euclid's remark after XIII.18](https://mathcs.clarku.edu/~djoyce/elements/bookXIII/propXIII18.html) | None |
| Existence "supplied by five constructions" | math-workings:176 | OK | Computed from solids.ts: all edges equal to 1e-16, right V/E/F, right face count per vertex, normals outward | None |
| "unique up to scale" | math-workings:176; ProofNotebook:587 | I | True, yet asserted with no argument. The cited [MathWorld page](https://mathworld.wolfram.com/PlatonicSolid.html) defers to Euclid and gives no proof. | Say "a further theorem shows", or cite Euclid XIII |
| Corner rule < 360° | math-workings:168 | OK | [Euclid XI.21](https://mathcs.clarku.edu/~djoyce/elements/bookXI/propXI21.html). Joyce notes Euclid's printed proof covers only three face angles and needs an added step for four or more | Optional cite |
| "A meeting totaling exactly 360° lies flat" | ChapterStory:606-607; challengeBank:524 | I | Forced for **three** faces only. Four squares around a point also fold along a straight line and still total 360°. What 360° rules out is a *strictly convex* corner with every fold used. VertexLab:296 ("fit flat") is fine. | "can lie flat, and makes no pointed convex corner" |
| V, E, F for five solids | math-workings:193 | OK | Computed | None |
| φ in dodecahedron faces | math-workings:195 | OK | Computed diagonal/edge = 1.6180339887 on all 12 | None |
| Icosahedron: three perpendicular golden rectangles | ChapterStory:566-568 | OK | [MathWorld](https://mathworld.wolfram.com/RegularIcosahedron.html): **fifteen** golden rectangles span it, one per pair of opposite edges (so five sets of three) | "Those rectangles lie inside" (curriculum:118): their short sides are edges on the surface |
| Cites [7] PlatonicSolid for φ and √2 | math-workings:195 | I | That page never mentions the golden ratio or rectangles | Cite MathWorld RegularIcosahedron |
| Cube √2, no φ | math-workings:195 | OK | | None |
| Cube net | ui/NetLab.tsx; solids.ts:206-237 | OK | Computed closed form: 8 distinct corners, 6 outward faces. It is the Latin cross. | None |
| Number of cube nets | not stated in game | gap | **11**: I enumerated 35 hexominoes, 11 fold; [MathWorld](https://mathworld.wolfram.com/Cube.html) agrees | Add "find all eleven" |

**Missed jewel in VertexLab.** It already displays the angular deficit (VertexLab.tsx:281). [Descartes' theorem](https://mathworld.wolfram.com/DescartesTotalAngularDefect.html) says deficits total 4π = 720° on any convex polyhedron, so **720 ÷ deficit = number of corners**: 720/180 = 4, 720/120 = 6, 720/60 = 12, 720/90 = 8, 720/36 = 20.

More φ the game could show: a dodecahedron contains a cube whose edges are face diagonals (φ × edge), and icosahedron corners [divide an octahedron's edges in the golden ratio](https://mathworld.wolfram.com/RegularIcosahedron.html).

### Inferences
- Descartes' count is a one-step replacement for the Euler algebra at ProofNotebook:597-606.

### Gaps
- Coxeter's text was not consulted directly.

## 5. Are any quiz answers, distractors, glossary entries or diagrams wrong?

### Takeaway
All 36 bank questions (28 chapter + 8 transfer) and all 7 chapter quizzes are keyed correctly; no distractor is arguably correct. Wording fixes below.

### Cited Findings
All rows are from reading the project files plus derivation.

| Item | Where | Severity | Problem | Fix |
|---|---|---|---|---|
| golden-exact | challengeBank:243-256 | I | "The exact equation r − 1/r = 1" alone proves nothing about a given r; showing that r *satisfies* it does | "Showing r satisfies r − 1/r = 1 exactly" |
| five-hexagons | challengeBank:370-383 | OK | Three faces at 360° are forced flat | None |
| transfer-corner rationale | challengeBank:528 | I | "so this arrangement is flat" overstated for four squares; keyed answer still right | See section 4 |
| solids-net | challengeBank:331-344 | Q | "connected" should be edge to edge | "joined edge to edge" |
| pentagon-regular source | challengeBank:314 | Q | Cites the Platonic solid page | RegularPolygon page |
| split-similar | challengeBank:171-183 | OK | No distractor is valid even with the B/C mirror | None |
| `u³` | learningContent:358 | I | "multiplied by itself three times" | "used as a factor three times" |
| `symmetry` | learningContent:319 | I | "A transformation" needs distance preservation | "A rotation, reflection or other rigid motion" |
| `diagonal` | learningContent:282; ChapterStory:467 | Q | "separated by at least one other vertex" is also true of neighbours going the long way | "joining two non-neighbouring vertices" |
| "Regular:" in SolidsLab | ui/SolidsLab.tsx:336-340 | I | "Regular faces with the same arrangement at each vertex" also describes a cuboctahedron; congruence arrives only in the next entry | "every face is the same regular polygon" |
| "curved-surface solid" sphere | learningContent:296 | Q | Sphere is the surface, ball the solid | Leave |
| Isosceles inclusive; right, scalene, acute, golden triangle, gnomon | learningContent:131-267 | OK | Consistent throughout. Note Kimberling has a [second "golden triangle"](https://mathworld.wolfram.com/GoldenTriangle.html) with *angles* in ratio φ | None |
| Curriculum r = 1.5 exercise (15, 10, 8.33 cm) | curriculum:59 | OK | | None |
| Unit lab numbers | units.ts; UnitLab.tsx | OK | 20 cm rail = 4, 2, 1 u; square 4, 1, 0.25 u²; cube 8, 1, 0.125 u³ | None |

Links: 14 cited or candidate reference URLs were requested and all answered 200.

### Inferences
- Priority order for fixes: (1) ≈ versus =; (2) golden-exact wording; (3) "360° lies flat"; (4) SolidsLab "Regular"; (5) `u³`, `symmetry`; (6) citation [7].

### Gaps
- Prose outside the assigned files (InnerChapter, MissionConsole, AnalogAbacus) was not audited.
