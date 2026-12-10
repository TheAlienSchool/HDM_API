# Extensions of the isosceles cut, and the bridge to HIA

Conventions. B=0, C=1, A=1/2+ih (complex plane), h=sqrt(r^2-1/4). a = apex angle at A; b = base angle, cos b = 1/(2r). D on AC, CD=1/r, BD=1, AD=r-1/r. "Copy"=BCD; "remainder"=ABD. Every item tagged [D] was derived here and checked numerically at r = 1.05, 1.2, sqrt2, phi, 2, 3.7, 10 (errors below 2e-15). Script: C:\Users\Kzaka\AppData\Local\Temp\claude\s\994087805693\scratchpad\chk.py.
Local sources are given as repository paths.

## 1. What are the ranked extensions?

### Takeaway
The strongest extension is "one dial, several stops": the same cut line BD is a median at r=sqrt2, an angle bisector at r=phi, and approaches an altitude only as r grows without bound. The spiral is exact for EVERY r>1; phi alone also gives a compass-arc version. The remainder is a gnomon for every r>1; "golden gnomon" names one value.

### Cited Findings

**E1. One line, three jobs (best new toy).** [D]
- Statement: as r runs over r>1, BD keeps length 1 and is: the side BA in the limit r->1 (D=A); the MEDIAN at r=sqrt2 (AD=CD iff r^2=2; the two pieces then have equal area); the BISECTOR of B at r=phi (AD/DC = r^2-1 equals AB/BC = r iff r^2=r+1); the ALTITUDE never, only as r->infinity (angle BDC = b < 90 deg).
- Play: drag r; predict which job comes next; lamps light on the exact presets. BD=1 is the thing that stays.

**E2. One equation, many agreements at phi.** [D] For r>1 all of these are equivalent to r^2=r+1:
 (i) AD=BD, remainder isosceles; (ii) BD bisects B; (iii) apex a=36 deg (b=2a); (iv) area(remainder)/area(copy) = r; (v) area(whole)/area(remainder) = r; (vi) D is equidistant from A and B, so a compass arc centred D joins A to B.
 In general (iv) is r^2-1 and (v) is r^2/(r^2-1).
- Play: six independent meters drift; all six click together at one setting. This is the honest wonder of phi here: one equation read six ways, so six lights are ONE discovery (say so, otherwise it reads as six coincidences).

**E3. Exact spiral for every r>1.** [D]
- Statement: label P0=A, P1=B, P2=C, P3=D, then keep cutting. The single map S(z)=1-z/A sends P_n to P_(n+1): a rotation by 180-b degrees with scale 1/r. Fixed point (pole) Z=A/(1+A). So ALL P_n lie exactly on one equiangular spiral, for every r>1. Proof: S(A)=0=B, S(0)=1=C, S(1)=1-1/A=D because 1/A=conj(A)/r^2.
- Distances from pole: |ZA|:|ZB|:|ZC| = r^2 : r : 1. Z lies on the B-symmedian (line BZ meets AC at X with AX:XC = r^2:1). Turn per step 108 deg at phi; between 120 and 90 deg over r>1. As r->1 the spiral opens to the circumcircle of the equilateral triangle.
- Only at phi: the circular-arc imitation (A to B centred D, B to C centred at next point, etc.), since it needs AD=BD. So "the smooth spiral works everywhere; the compass spiral works once."
- Caution 1: the pole map uses A->B, B->C, C->D (orientation preserving). The game's proof matching A->B, B->D, C->C is also right (isosceles symmetry) but REVERSES orientation and fixes C; iterating it nests triangles into corner C rather than spiralling. State which one is animated.
- Caution 2: this is not the vestibule's golden-rectangle spiral. The triangle spiral grows by phi per 108 deg, the "golden spiral" by phi per quarter turn — [Wikipedia, Golden triangle](https://en.wikipedia.org/wiki/Golden_triangle_(mathematics)).
- Source support: adding gnomons successively puts corresponding points on a logarithmic spiral; Thompson states this for ANY such figure, the 36-deg triangle being his instance — [Thompson, On Growth and Form, ch. XI](https://www.gutenberg.org/cache/epub/55264/pg55264-images.html). MathWorld states only the golden case — [MathWorld](https://mathworld.wolfram.com/GoldenTriangle.html).
- Play: "cut again" button; pin at Z; slider r while the spiral stays glued through all vertices.

**E4. The gnomon for every r.** 
- Hero's definition, reported by Thompson: a gnomon is any figure which, added to a figure, leaves the result similar to the original; and in any triangle with a cut making angle BCD = angle A, one part is gnomon to the other — [Thompson](https://www.gutenberg.org/cache/epub/55264/pg55264-images.html).
- Therefore ABD is a gnomon of BCD for every r>1, isosceles only at phi. Wikipedia says the same of this exact construction (the gnomon is itself isosceles only when side:base is golden) — [Wikipedia, Gnomon (figure)](https://en.wikipedia.org/wiki/Gnomon_(figure)).
- [D] Remainder is OBTUSE for every r>1 (angle ADB = 180-b).
- Precise naming: "gnomon" is a relation (of BCD), not a shape; "golden gnomon" is a shape (36-36-108). The game currently uses only "golden gnomon", correctly.
- Play: feed pieces to a seed; the right piece grows it in the same proportions, a wrong one changes its angles.

**E5. The pieces sum to the whole.** [D]
- With q=1/r^2, successive remainders occupy (1-q), (1-q)q, (1-q)q^2, ... of the whole, sum exactly 1 for every r>1. At sqrt2: 1/2+1/4+1/8+... At phi: 1/phi + 1/phi^3 + 1/phi^5 + ... = 1. At 2: 3/4+3/16+...
- Zigzag length r+1+1/r+1/r^2+... = r^2/(r-1); at phi it is phi^3. Minimum value 4, at r=2.
- Play: paint each remainder; the unpainted part is q^n. Infinitely many pieces, one finite whole. (Zero left needs all steps; any finite count leaves q^n.)

**E6. The four-stop dial.** [D + checked search at 0.0001 deg]
- Theorem: a triangle splits by one cut into two isosceles triangles iff it is right-angled, or has one angle twice another with the smaller below 45 deg, or one angle three times another. (Derivation: the cut makes angles at D; unless both are 90, the obtuse side forces its piece to have angles x, x; D's other angle is 2x; the three ways the other piece is isosceles give the three families. In the double family the triangle is (x,2x,180-3x), x<45; in the triple (x,3x,180-4x).)
- Hence exactly four ISOSCELES shapes split so: apex 180/7, 36, 90, 108 degrees. On the dial (side/base): r = 2.24698, 1.61803, 0.70711, 0.61803 = 1/phi.
- phi is the one stop at which a piece is also a copy of an acute whole; 108 (the gnomon itself) likewise contains a smaller gnomon; 90 makes two 45-45-90 copies. At 180/7 neither piece is similar to the whole, and that cut is a DIFFERENT one from CD=1/r. 
- A published classification of triangles splitting into two isosceles exists (seen in search, file itself returned 403) — [Teaching Math. and Comp. Sci.](https://ojs.lib.unideb.hu/tmcs/article/download/14726/12628/33694).
- Play: "find all four"; a hunt with a complete, provable answer.

**E7. The toothpick ladder: phi is rung two.** 
- An isosceles triangle splits into n isosceles pieces by a zigzag with apex 180/(2n+1) degrees: n=1 gives 60, n=2 gives 36 (golden), n=3 gives 180/7 — [Cut-the-Knot](https://www.cut-the-knot.org/triangle/CID.shtml).
- [D] Dial values r_n = 1/(2 sin(90/(2n+1) deg)): 1, 1.618, 2.247, 2.879, 3.513... The third satisfies x^3-2x^2-x+1=0; it is the heptagon's longest-diagonal/side ratio, playing golden's part for seven — [OEIS A231187](https://oeis.org/A231187).
- Pentagon/phi is compass-and-ruler constructible; pi/7 is not (Cut-the-Knot notes non-constructible).
- Play: lay equal sticks in a narrowing wedge; at rung angles the last lands exactly. Excellent "phi has siblings" corrective. Golden = 5, next = 7 (the canon's number; leave any meaning to the author).

**E8. Two shapes that close (Penrose).** 
- Both golden triangles and golden gnomons dissect into smaller of both — [MathWorld](https://mathworld.wolfram.com/GoldenTriangle.html). Two golden triangles make a kite, two gnomons a dart — [Wikipedia](https://en.wikipedia.org/wiki/Golden_triangle_(mathematics)). Robinson triangles, inflation factor phi — [Bielefeld Tilings Encyclopedia](https://tilings.math.uni-bielefeld.de/substitution/robinson-triangle/).
- [D] One inflation round has count matrix [[2,1],[1,1]], Perron eigenvalue phi^2=2.618 (the area factor), counts (1,0)->(2,1)->(5,3)->(13,8): Fibonacci numbers; ratio tends to phi:1. Irrational frequency implies no periodic repetition.
- Precise reason phi matters: at phi TWO shapes suffice forever. Generic r yields a remainder needing new shapes. Two-shape closure is the theorem; do not claim "only phi tiles" (the heptagon has its own closing family of three triangles).
- Play: "inflate" button, with tally and ratio. Later-phase build.

**E9. The map of all triangles.** 
- Shape sphere: equilaterals at poles, isosceles on meridians, collinear on the equator, right triangles the three touching cap circles; caps cover 3/4, so P(obtuse)=3/4 under that uniform measure — [Anderson, Alice in Triangleland](https://ar5iv.labs.arxiv.org/html/1711.11492).
- The 3/4 depends on the choice of randomness; Carroll's version gives about 0.64 (same paper, search summary) — [arXiv:1711.11492](https://arxiv.org/pdf/1711.11492). Simulated here: Gaussian vertices 0.750; uniform points in a square 0.726.
- The game's slider is a walk along one meridian: from the equator (r=1/2, flat) across the right-angle circle (0.707), to the pole (r=1), then down the other side of the isosceles curve, where apex narrows. The remainder ABD draws a second path that crosses an isosceles meridian once, at phi.
- Play: two dots on a map, one per triangle. A beautiful "you are here". Colour areas 3/4 and 1/4.

**E10. Order of cuts matters.** [D]
- Let f be the spiral copy map and g the corner-C copy map. Same first picture, yet f(g(A))=C and g(f(A))=D: they do not commute.
- Play: record moves LLR vs LRL; compare landings. This is the rigorous home for HIA chamber 06.

**Ranking for build:** E1, E2, E3, E5 (core, small cost); E6, E7 (hunt levels); E9, E10 (bridge rooms); E8 (later). E4 is wording throughout.

### Inferences
- E1+E2 replace "phi is magic" by "phi is where six questions share an answer, and here are the neighbours." Stronger and truer.

### Gaps
- Classification E6 is proved here; published full text could not be opened. Closure claims for heptagonal tilings not sourced beyond search snippets.

## 2. Is phi a "threshold" or "phase transition"? What are the true regimes?

### Takeaway
"Balance point" or "crossing" is exact. "Threshold" is acceptable only with the two sides named; "phase transition" is wrong as mathematics (every length and angle varies smoothly).

### Cited Findings
- [D] Regime map for ABC:

| r | ABC | Cut / remainder |
|---|---|---|
| r<=1/2 | no triangle (flat at 1/2) | - |
| 1/2 to 0.7071 | obtuse | no interior cut (CD > CA) |
| 0.7071 | right | - |
| 0.7071 to 1 | acute | - |
| 1 | equilateral | D=A, remainder vanishes |
| 1 to phi | acute | remainder obtuse scalene, AD < BD (AD shortest) |
| phi | acute, golden | remainder obtuse isosceles, AD=BD |
| > phi | acute | remainder obtuse scalene, BD < AD (BD shortest) |

- [D] AD-BD = r-1/r-1 changes sign at phi, with slope 1+1/r^2 > 0: a genuine order swap, not a touch-and-return. Angle order swaps too (remainder angle at B is b-a, below a before phi and above a after).
- Extra landmark: sqrt2, pieces equal in area.

### Inferences
- Nuance against the brief's framing: phi and the right angle (0.7071) are the SAME kind of event: an exact equality on a measure-zero wall with an open region on each side. The difference is only that "acute/obtuse" have everyday names. Give phi's sides names ("cut-piece shorter / leg-piece shorter") and the word threshold becomes fair.
- Suggested wording: "At phi the two lengths trade places, and for one exact setting they agree." A slider stop displayed as 1.618 is near phi, never equal; only the exact preset earns the label.

### Gaps
- None material.

## 3. What does "Many Things Can Be Triangle At Once" mean mathematically?

### Takeaway
One object satisfying several predicates: set intersection, fully rigorous. It is neither contradiction nor quantum superposition.

### Cited Findings
- [D] Side names nest (equilateral inside isosceles inside triangle); angle names partition (exactly one of acute, right, obtuse). Scalene/isosceles/equilateral x acute/right/obtuse gives 9 cells with strict side labels; 7 are inhabited (right-equilateral and obtuse-equilateral are empty).
- Equality conditions are walls (curves) in the two-dimensional map of shapes; both at once are isolated points (isosceles AND right = one shape; equilateral = one shape) — map from [Anderson](https://ar5iv.labs.arxiv.org/html/1711.11492).
- The game's own usage (inclusive isosceles) is right: HDM/manythinks/docs/math-workings.md section 1.

### Inferences
- Three distinct "many"s worth teaching: many NAMES for one triangle (predicates); many TRIANGLES sharing one name (a similarity class); many triangles INSIDE one (ABC, ABD, BCD). The title holds all three.
- Honest bridge to UNION: "different names, one triangle" is theorem; "different people, one awareness" is the author's invitation.

### Gaps
- None.

## 4. Bridge table: HIA ideas to this geometry

### Takeaway
Four HIA equations connect by proof (phi=1+1/phi; x^2=x+1; Fibonacci fusion's dimension equation; order matters, restated). "Whole + Gnomon = phi x Whole" is FALSE as a blanket claim and needs one repair. Physics/consciousness rows stay out.

### Cited Findings

| HIA idea (location) | Status | What holds, and wording that keeps it honest |
|---|---|---|
| phi = 1 + 1/phi (phi-explorer, chamber 01) | THEOREM | It IS the leg: AC = AD + DC = 1 + 1/phi. "The long side is a whole base plus a small base." |
| x^2 = x+1 (chamber 03) | THEOREM | It IS the isosceles condition r-1/r=1. |
| "Positivity selects" (ch. 03) | THEOREM (narrow) / ANALOGY | Lengths are positive, so the triangle selects phi. "Nature selects growth" is analogy. psi=-1/phi remains useful: |psi| is the per-cut shrink factor, so growing and shrinking are one spiral read two ways. |
| X(x)X = 1(+)X (ch. 02) | THEOREM (shared equation) / ANALOGY (objects) | Fusion rule and quantum dimension phi are real — [Trebst et al.](https://ar5iv.labs.arxiv.org/html/0902.3275). In areas, with copy=1: gnomon=phi, whole=phi^2, so whole = copy + gnomon reads d^2=1+d. "The triangle and the Fibonacci rule keep the same books." The triangle is not an anyon; the "Triangle fuses" claim is out. |
| Whole + Gnomon = phi x Whole (ch. 04) | FALSE as written; repairable | See below. |
| "gnomon = inverted inner triangle" (Semiconductor Theory) | FALSE | The gnomon is the obtuse ABD beside the copy. |
| "recursive triangles found the five solids" (ch. 04) | UNSUPPORTED | Solids come from corner-angle counts; phi enters only dodecahedron and icosahedron. |
| Observable = Shadow(Richer Structure) (ch. 05) | THEOREM for Penrose tilings; ANALOGY for people | Penrose tilings arise by projecting a slice of a five-dimensional lattice — [arXiv math-ph/0606028](https://arxiv.org/abs/math-ph/0606028). "Two triangle shapes can be the floor-shadow of a 5D grid" is literal (via E8). Human behaviour as shadow: invitation. |
| A(x)B != B(x)A (ch. 06) | MISSTATED; ORDER-MATTERS is THEOREM | In a braided category A(x)B and B(x)A are isomorphic; what carries history is that crossing twice need not return you to the start. Also ch. 06 calls crossings irreversible, whereas every braid crossing has an inverse (Trebst: left- and right-handed exchanges are inverse). Use E10: "cut left then right, or right then left, and we arrive at different places." Suggested: sigma1 sigma2 != sigma2 sigma1. |
| Coherence = Accessible Technology (ch. 07) | UNSUPPORTED here | No link to this triangle. See section 5. |
| Learning = Re-membering (ch. 08) | ANALOGY | "Any copy, however small, carries the angles of the whole": from the shape of one piece, the whole's shape returns (theorem about similarity). Memory is metaphor. |
| phi as semiconductor; gate opens at 1/phi (ch. 01, Semiconductor doc) | UNSUPPORTED | No semiconductor has threshold 1/phi by this reasoning. IIT's capital Phi is a different quantity sharing a letter. The doc's "isomorphism, not metaphor" overclaims. Keep out. |
| phi as maximum packing / Nautilus (phi-explorer) | Nautilus FALSE | Measured expansion about 3 per turn versus about 7 for a golden spiral — [Nexus Network J. 2018](https://link.springer.com/content/pdf/10.1007/s00004-018-0419-3.pdf). The shell IS gnomonic growth (Thompson), with its own ratio. That is E3's lesson exactly: same law, different dial. |
| Pentagon diagonal/side = phi | THEOREM | Two diagonals + a side = ABC at phi. |
| Surface Tension = "sensation of the gnomon" (Glossary of Dynamical Emergence) | ANALOGY (author's own) | Already in canon; a live pairing, see section 6. |
| Center point / spiral toward centre | THEOREM (pole exists) / ANALOGY | Z=A/(1+A): every step turns about it; no finite step lands on it. |
| UNION | ANALOGY | Two pieces of different shape (copy, remainder) make one whole with no gap: "nonidentical, operating together." |

**Whole + Gnomon = phi x Whole, checked.** [D] "Whole" must mean the starting piece (copy).
- AREAS: copy + gnomon = r^2 x copy; at phi, phi^2 x copy = 2.618. So the written claim FAILS for areas: the gnomon's area is phi (1.618) times the copy, not 0.618.
- LENGTHS: scale factor is phi, true only as "leg 1 grows by 1/phi to phi". The added length 1/phi is CD, not "the gnomon's size". The chamber's "size 1 + size 0.618 = 1.618" describes a LENGTH while the word gnomon denotes an AREA.
- TRUE VARIANTS: (a) "Copy + Gnomon = phi^2 x Copy" (area). (b) "Gnomon + Copy = phi x Gnomon" (area; the roles swapped: start from the remainder). (c) "Whole : Gnomon = Gnomon : Copy = phi" (area), the prettiest. (d) General: "Copy + Gnomon = r^2 x Copy" for every r>1.
- One figure rescues the original sentence verbatim in area: the Kepler right triangle (sides 1, sqrt phi, phi). Its altitude gives two similar pieces with areas 1 : phi; larger + smaller = phi x larger, both similar to the whole. (An extra, outside the isosceles game.)

### Inferences
- The smallest fix for chamber 04: replace with "Copy + Gnomon = phi^2 x Copy" or print "Whole : Gnomon = Gnomon : Copy = phi". I changed nothing.

### Gaps
- Braided-category commutativity isomorphism is standard, but Trebst does not state it in those words.

## 5. EEG, phi and 0.10 Hz: what do the papers show, should the module invoke them?

### Takeaway
No. Leave both out. They are real papers, overstated in HIA copy, and unrelated to a triangle cut.

### Cited Findings
- Pletzer, Kerschbaum, Klimesch 2010: mathematical argument that oscillations at golden ratio never have excitatory phases meet, read as a desynchronised resting state; conventional EEG bands form a series of ratio approximately 1.618; the abstract itself concedes phases come close enough to coincide physiologically, least often at phi — [PubMed 20350536](https://pubmed.ncbi.nlm.nih.gov/20350536/) (via search abstract; page refused fetch).
- Klimesch 2013 is an opinion piece whose centre frequencies DOUBLE (2.5, 5, 10, 20, 40 Hz); the golden mean only sets band edges — [Frontiers](https://www.frontiersin.org/articles/10.3389/fnhum.2013.00766/full). So the repository's note N8 ("extension of the phi-EEG band framework") misdescribes it; same senior author, mainly a 2:1 architecture.
- Empirical: alpha:theta ratios 1.1-1.6 (a broad non-harmonic range) are commoner at rest than in arithmetic, 2:1 commoner in task — [Rodriguez-Larios & Alaerts 2019](https://www.jneurosci.org/content/jneuro/early/2019/06/07/JNEUROSCI.2919-18.2019.full.pdf). Kramer's "golden rhythms" is a model proposal — [arXiv 2111.09953](https://arxiv.org/pdf/2111.09953v3). A 2026 single-author study (N=320) reports an index association — [Frontiers 2026](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2026.1781338/full). Suggestive, unsettled.
- 0.10 Hz: a mobile-app dataset of 1.8 million sessions found it the most common coherence frequency, many high scorers at 0.04-0.10; several authors from HeartMath Institute — [DOAJ record, Sci Rep 2025](https://doaj.org/article/4a62fc12d16a4e44872906f484ba5014), [HeartMath page](https://www.heartmath.org/research/research-library/basic/hrv-biofeedback-coherence-frequencies-emotional-states/). Mechanism proposed: about 5 s baroreflex delay gives a 10 s period — [PMC3094735](https://pmc.ncbi.nlm.nih.gov/articles/PMC3094735). Individual range 4.5-6.5 breaths/min, so "exactly 0.10" is too strong — [Shaffer & Meehan 2020](https://www.frontiersin.org/articles/10.3389/fnins.2020.570400/full). It is a delay time, with no phi in it.

### Inferences
- The math point alone: any irrational frequency ratio avoids exact repeat coincidence; phi's distinction is being hardest to approximate by fractions (Hurwitz). That IS playable (two metronomes at ratio r, count near-misses) without any brain claim.
- URGENT COPY FLAG: chamber 07 prints a quotation attributed to "Bernhard Pletzer (2010)". The author is Belinda Pletzer ([Bohrium record](https://www.bohrium.com/paper-details/when-frequencies-never-synchronize-the-golden-mean-and-the-resting-eeg/811797320235483136-6933)). Its sentences match nothing in the abstract (wrong person, words such as "geometric imperative"); treat as unverified and likely invented. Other chamber "quotations" (Tononi in 01, Gerdes in 02, Reddit user in 03, griot in 06) deserve the same check.
- "Discovered that a healthy resting brain coordinates its bands in golden proportions" should read "proposed".

### Gaps
- Pletzer full text and the Sci Rep limitations section were not readable.

## 6. How could the five HDM variables meet this geometry as invitation?

### Takeaway
Candidate pairings only; canon/"Register Sheet_ The Five Variables.md" states only the author may write meanings. Render each as an open question in the UI, blank until filled.

### Cited Findings
- All felt/named/lived registers are blank; only Crystal Silo has a measured register — active-insights/glossary-variables.json.
- Older developer briefs (canon/) do gloss three: Surface Tension as boundary between limitation and possibility; Trust Velocity as rate trust opens or defends; Creative Resonance as creative aliveness. Glossary of Dynamical Emergence ties Surface Tension to the gnomon. The Register Sheet supersedes as "yours to write".

| Variable | Candidate geometric companion (true fact) | Invitation (question only) |
|---|---|---|
| Surface Tension | Cut BD: the one edge both pieces share; its length stays 1 for every r | "Two pieces meet along one line. What lives on that line for you?" |
| Trust Velocity | Each step shrinks by the same factor 1/r: pace as a ratio, constant, chosen by the dial | "What sets the pace of the next step?" |
| Creative Resonance | phi: six readings agree at one setting (E2) | "When several things agree at once, what do you notice?" |
| Center Point Awareness | Pole Z: every step turns around it | "Every turn shares a still point. Where is yours right now?" |
| Crystal Silo Effect | A name held while the shape moves on: slide r past 1 and "equilateral" ceases to fit; or a 1.618 display mistaken for phi | "Which name are we still using after the shape has changed?" |

### Inferences
- Crystal Silo pairs best: its measured register (story changes more slowly than pain) has the same form as label lagging slider, and renaming is the game's core act. It is also the author's own recommended first variable.
- Possible error for the author: the JSON formula reads "delta-story/delta-time >= delta-pain/delta-time" while its gloss says the story changes MORE SLOWLY, which would need <=. Ask; do not edit.
- Guard line for the screen: "The triangle proves its own lengths. What it opens in us is ours to name."
- Keep variable prompts outside scored answers: no right/wrong, so the game never grades a feeling.

### Gaps
- Author's definitions are absent by design. Hurwitz, Euclid II.11/IV.10 and Gauss-Wantzel are standard results cited here without an opened source.
