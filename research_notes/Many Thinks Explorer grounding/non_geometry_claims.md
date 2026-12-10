# Non-geometry claims audit: Inner chapter, mechanics, phi, toys, assets

Paths are relative to `HDM/manythinks/`; `learning/` = `client/src/components/learning/`, `lib/` = `client/src/lib/`. Line numbers read 2026-12-10. "Computed" = enumerated over all 64 patterns in a script, or read directly off the code; no external source needed. "Background" = model knowledge, unsourced here.

## 1. Inner chapter: is the six-line mathematics correct and fairly described beside the I Ching?

### Takeaway
The mathematics is right and the cultural framing is careful. The chapter's one substantive gap: its binary order is the mirror image of the Shao Yong / Leibniz order, and it names King Wen while leaving that famous binary order out. Its three buttons already perform classical Yijing operations without saying so. No error blocks release.

### Cited Findings

**Claim table**

| Claim | Where | Verdict | Fix |
|---|---|---|---|
| 2^6 = 64; 8 x 8 = 64 | InnerChapter.tsx:276-288 | Correct (computed) | Keep |
| Bottom-to-top reading, line 1 lowest | :208, :216, :260, :607 | Correct | Keep |
| Encoding: bottom = weight 1, solid = 1, broken = 0 | :263-268; innerGeometry.ts:1, 29-36 | Valid, declared as "our lesson encoding". Little-endian: reverse of the Shao Yong/Leibniz reading | Add one sentence (below) |
| King Wen: all-solid is 1st (63 here), all-broken is 2nd (0 here) | :613-615; inner-sources.md:9 | Correct | Keep; name the Fu Xi order too |
| Flip = Hamming 1; complement = 6, values sum to 63 | :335-338, :389-392 | Correct (computed) | Keep |
| Reflect twice / cycle six times = identity; reflect-cycle-reflect = cycle downward | :373-376, :400-409 | Correct (dihedral relation; computed) | Keep |
| Solid count survives cycle and reflection | :440-468 | Correct | Keep |
| 2^6 counts patterns rather than likelihood | :535-540 | Correct, well bounded | Keep; could add changing lines |
| "Chinese classic with divinatory and philosophical histories"; two trigrams | :603-607 | Accurate | Keep |
| "The Legend of The Tea Ching" | :170 | Pun lands on a real book, Lu Yu's Classic of Tea (Cha Jing / Ch'a Ching) | Credit it in the history panel |
| "The kettle has an excellent memory" | :176 | Playful, harmless | Keep |
| "Original interface art" for the cup | :435; inner-sources.md:17 | Accurate | Could claim slightly more (see below) |

**Reading direction and sequence**
- SEP appendix: trigrams and hexagrams "are described from the bottom line to the top line (e.g., line 1 is the lowest line)"; hexagram 1 is Qian (six unbroken), 2 is Kun (six broken) — [SEP appendix](https://plato.stanford.edu/entries/chinese-change/appendix.html)
- King Wen order: 32 pairs. In 28 the second figure is the first turned upside down; the 8 figures that look the same upside down pair with their complement (1/2, 27/28, 29/30, 61/62) — [Wikipedia, King Wen sequence](https://en.wikipedia.org/wiki/King_Wen_sequence)
- Shao Yong (1011-1077) changed lines from the top down, so under his ordering the top line turns over fastest; the bottom-as-lowest-digit scheme is the little-endian alternative — [R. Cottrell, hobbyist page](https://russellcottrell.com/VirtualYarrowStalks/little-endian.htm)
- Leibniz's numbering likewise gives the top line weight 1 and the bottom line 32, whole line = 1, broken = 0 — [Shanghai Daily](https://archive.shine.cn/sunday/now-and-then/I-Ching-and-binary-algorithm/shdaily.shtml)

**Leibniz history**
- Bouvet's letter of 4 Nov 1701 proposed viewing hexagrams so their lines match Leibniz's binary progression — [Swarthmore Leibniz-Bouvet, Letter I](https://archive.swarthmore.edu/leibniz-bouvet/wp-content/uploads/2016/11/Letter-I-4-Nov.-1701-with-FOOTNOTES.web_2.pdf?__raw=1)
- Live scholarly dispute: some hold the Shao Yong diagram is non-binary because it was built differently and Bouvet/Leibniz read it in the direction opposite to the Chinese one; Maitre (2025) argues it is binary since it uses two elements — [Science in Context](https://www.cambridge.org/core/journals/science-in-context/article/abs/is-the-fuxi-liushisi-gua-fangwei-diagram-attributed-to-shao-yong-binary-clarifying-a-consequence-of-its-analogy-with-the-binary-arithmetic-of-leibniz/9BA1DB9CFF13D5BEADCAF8FF954108AC). Safe wording: Leibniz had binary first, then recognized the likeness.

**Both counts in the lesson are also traditional**
- Zhu Xi's *Yixue qimeng* generates figures by repeated doubling (on each diagram "generate one odd and one even line"), continuing to 4,096 twelve-line diagrams. Adler's introduction gives the other route, combining trigrams in all pairs — [Adler translation](https://www2.kenyon.edu/Depts/Religion/Fac/Adler/Writings/Qimeng-3.pdf)
- In casting, a first hexagram yields a second, giving 64 x 64 = 4,096 situations (same source). Lines come out as 6, 7, 8 or 9, with "old" lines changing — [SEP](https://plato.stanford.edu/entries/chinese-change/)

**Operations vs. tradition**

| In the game | Traditional counterpart | Source |
|---|---|---|
| Flip one line | A changing line producing a second hexagram | [SEP](https://plato.stanford.edu/entries/chinese-change/) |
| Complement | Opposite: cuo gua, also *pangtong* (SEP: "laterally linked", e.g. Qian/Kun) | [SEP](https://plato.stanford.edu/entries/chinese-change/) |
| Reflect bottom/top | Inverse: zong gua; a hexagram turned upside down; the rule behind 28 King Wen pairs | [Wikipedia, Hexagram](https://en.wikipedia.org/wiki/Hexagram_(I_Ching)) |
| (absent) | Nuclear: hu gua, lines 2-3-4 + 3-4-5 | [Wikipedia, Hexagram](https://en.wikipedia.org/wiki/Hexagram_(I_Ching)); SEP "interlocking trigrams" |
| Cycle upward | None found; correctly presented as the lesson's own | - |

Naming confusion to avoid: English "inverse" is used by some writers for line-flipping and by others for upside-down. Use "upside-down (zong)" and "all lines changed (cuo)".

**64 codons / Gene Keys**
- Arithmetic parallel only: 2^6 = 4^3 = 64. Pairings depend on which assignment scheme is chosen, and codon groupings are uneven — [Gill essay](https://halgill.substack.com/p/dna-and-the-i-ching). Papers presenting an "I Ching genetic code" exist — [PMC3575644](https://pmc.ncbi.nlm.nih.gov/articles/PMC3575644); no source found showing a functional biological link.
- Gene Keys "programming partners" found: 55/59 and 50/3, on practitioner sites rather than official ones — [example](https://awakeningcatalyst.substack.com/p/gene-key-50). Computed: both pairs are exact six-line complements, i.e. the game's Complement button.

**Tea**
- *The Classic of Tea* (Cha Jing, Ch'a Ching), Lu Yu, usually dated c. 760-762 CE, commonly called the first monograph on tea — [Wikipedia](https://en.wikipedia.org/wiki/The_Classic_of_Tea)

### Inferences
- **Two orders, one button (strongest teaching find; computed).** Game value and Shao Yong/Leibniz value are bit-reversals. Fu (one solid line at the bottom): 1 here, 32 there. Bo (solid on top): 32 here, 1 there. So the existing Reflect button converts between the two numberings.
- **Hidden gift in the opening pattern (computed).** The maker opens at 13 = lines 1,0,1,1,0,0 = hexagram 55 (Feng). Reflect gives 56, its King Wen neighbor. Complement gives 59, its Gene Keys partner. Nuclear gives 28. A Gene Keys visitor can verify the pairing with one press.
- **Extensions with exact counts (computed):** reflection sorts 64 figures into 36 classes (28 pairs + 8 alone); reflection + complement into 20 families; cycling alone into 14; cycle + reflect into 13. Nuclear maps 64 -> 16 -> 4 figures (1, 2, 63, 64). The flips make a six-dimensional cube; distance = number of lines changed.
- **Cup: mostly decorative, with one true idea.** Deforming keeps each row as one piece or two, so the count of drawn pieces stays 12 minus the solid count, an honest topological invariant. The cup outline and steam carry no data. Optional copy: "A solid row stays one stroke. A broken row stays two. The bend keeps the count."
- **AnalogAbacus.tsx: decorative gauge, with a rounding flaw.** Beads are progress in sevenths; there is no place value, so "abacus" is metaphor. `Math.round` at :50 lights all 7 beads at 20/21 experiments and at 39-41/42 retrievals (maxima at Home.tsx:248-280): it shows "complete" early. Fix: `Math.floor`. Crank turns 52 degrees (:70), matching neither the 12 teeth (30) nor the 5 rows (72); 72 would be honest and echoes the pentagon.
- **Suggested copy** for :611-615 (house voice): "Two historical orders travel with these figures. King Wen order pairs most figures with their upside-down partners. The Fu Xi order, associated with Shao Yong, doubles from the top line; Leibniz recognized his binary numbers there in letters with Joachim Bouvet. Our labels double from the bottom line. Reflect turns one numbering into the other." And: "Our title tips its cup to Lu Yu's Classic of Tea, an eighth-century book." And, for codons: "Four bases in three positions also give 4³ = 64. Equal counts open a question; a biological link needs biological evidence."

### Gaps
- cuo/zong attribution to Lai Zhide (Ming) is background knowledge; searches failed to confirm. Leave his name out, or check a monograph (L. J. Schulz's dissertation).
- Maitre 2025: abstract only. Date Leibniz received the letter (often given as 1703): unconfirmed.
- Official Gene Keys partner list unchecked; only two pairs found.
- SEP gives both 135 and 125 BCE for canonization; the build states no date, so no effect.

## 2. Mechanics: correct and clearly bounded?

### Takeaway
Correct and unusually well bounded. Two wording fixes: the balance "Edge margin" ignores the front/back edges, and "shear" names a motion that mathematically is something else.

### Cited Findings

| Claim | Where | Verdict | Fix |
|---|---|---|---|
| Hinge turns arm, length fixed; L²cos²+L²sin²=L² | MechanicsLab.tsx:394; ProofNotebook.tsx:311-322; geometry.ts:114 | Correct | Keep |
| Four pinned bars move; a diagonal locks them | MechanicsLab.tsx:396; ProofNotebook.tsx:331; challengeBank.ts:83-95 | Correct | Optional: count below |
| Three lengths fix the triangle (cosine rule) | ProofNotebook.tsx:325-333 | Correct | Keep |
| **"Shear" of the top edge; "Pins allow shear"** | MechanicsLab.tsx:46, 297, 396; challengeBank.ts:92; geometry.ts:123 | Colloquially fine, geometrically wrong: a shear map keeps height and area; here height = sqrt(1.5² - s²), so area shrinks (computed) | Say "racking" or "sideways shift". ProofNotebook.tsx:331 already says "racking" |
| x_COM = 2 x lean / 3 | geometry.ts:157; MechanicsLab.tsx:385; learningContent.ts:371 | Correct | Keep |
| **"Edge margin"** = stance/2 - abs(x_COM) | geometry.ts:158; MechanicsLab.tsx:386 | Left/right only. Footprint is 0.60 m deep, so the nearest edge is never over 0.30 m away. At stance 1.40, lean 0 it prints 0.70 | Label "Side-edge margin", or `Math.min(stance/2 - abs(x), 0.30)`. ProofNotebook.tsx:347-351 states the limit already; the lab readout lacks it. Inside/outside verdict is right either way |
| Strictly inside = static support possible; edge = tipping boundary | MechanicsLab.tsx:47, 397; learningContent.ts:334 | Correct | Keep |
| COM height left out | same | Consistent with a static test; hides "lower is steadier" | Optional line |
| Torque = force x perpendicular distance | docs/toy-mechanics.md:15 only | Correct; absent from the game | None |
| "No golden-ratio magic physics" | toy-mechanics.md:31; ChapterStory.tsx:420-426 | Correct, excellent | Keep |

- Stability limit is reached when the center of gravity is no longer above the base of support; a wider base and lower center add stability — [OpenStax 9.3](https://openstax.org/books/college-physics-2e/pages/9-3-stability)
- Planar trusses are "built out of triangular subunits" — [Engineering Statics, Trusses](https://engineeringstatics.org/Chapter_06-trusses.html). The text I searched on that page discusses pinned triangles and has no four-bar racking passage, so the citation supports half the claim.
- Four-bar: mobility 3(4-1) - 2(4) = 1 — [Chebychev-Grubler-Kutzbach](https://en.wikipedia.org/wiki/Chebychev%E2%80%93Gr%C3%BCbler%E2%80%93Kutzbach_criterion). Minimal rigid planar framework needs 2J - 3 bars, so 4 joints need 5 — [Assur graphs, ar5iv](https://ar5iv.arxiv.org/html/0801.2525)
- M = F x d-perpendicular — [Engineering Statics 4.1](https://engineeringstatics.org/moment-of-force.html)

### Inferences
- Meme-ready and exact: "Four corners. Four bars wobble. The fifth bar holds." (2 x 4 - 3 = 5.)
- Precision point: three lengths fix a triangle up to its mirror image; the brace stops continuous motion.

### Gaps
- Trusses page checked by text search rather than full read.

## 3. Phi: what is sound, what is myth?

### Takeaway
The shipped build is clean. Searches of `client/src` and `docs` found no Parthenon, nautilus, pyramid, Leonardo, beauty-law or heartbeat claim; every phi statement is geometric. The only exposure is one linked page (MacTutor), which reports the Greek-architecture claim.

### Cited Findings

**In the build (all sound):** glossary (learningContent.ts:247-266); exactness vs decimals (ChapterStory.tsx:387-397); phi confined to named lengths (ChapterStory.tsx:563-571; ProofNotebook.tsx:536-551; SolidsLab.tsx:358-359); "a number near φ is not, by itself, evidence of a special force" (geometry-curriculum.md:139); "shared feeling of beauty opens an inquiry" (InnerChapter.tsx:530-534). Geometry proofs left to the other researcher.

**Myth**
- Parthenon: no evidence in Greek scholarship; idea dates only to the 1850s; measurements fit only with chosen rectangles. No evidence Greeks thought the ratio beautiful or built with it — [Budd, Gresham 2020](https://www.gresham.ac.uk/sites/default/files/2020-02-11_Budd_MathmaticalMyths-T.pdf)
- Nautilus: a logarithmic spiral, with growth unrelated to phi (Budd). Falbo measured shells at about 1.24-1.43, mean 1.33; Bartlett's Smithsonian set: mean aspect ratio 1.31 — [Bartlett, Nexus Network Journal](https://link.springer.com/10.1007/s00004-018-0419-3), Falbo via secondary summary
- Body and face: many loosely defined ratios between 1 and 2, so some land near phi (Budd)
- Beauty: preferences vary widely; sqrt 2 often preferred; Pacioli (1509) is misquoted and Zeising (1850s) popularized the universal law (Budd). Dissent, so call it "unsettled, weak": a York University review says careful studies still show effects needing explanation — [Green](https://www.yorku.ca/christo/papers/goldhist.htm). That page also repeats the Parthenon/Phidias story, so use it only for psychology.
- Pyramids, Leonardo: Budd reports no direct evidence that Leonardo used it. Leonardo illustrated Pacioli's book (Green).
- Heartbeat/blood pressure: mostly from one proponent group; one commentary titled "stretch of imagination"; [JoVE listing](https://visualize.jove.com/40516854). Treat as unestablished.
- Markowsky, "Misconceptions about the Golden Ratio", College Math. J. 23 (1992) 2-19 — listed at [MathWorld](https://mathworld.wolfram.com/GoldenRatio.html). Rebuttals at goldennumber.net are advocacy.

**Established**
- Euclid: division in "extreme and mean ratio", used for the pentagon, icosahedron, dodecahedron; Euclid never says "golden". "Golden section" first attested 1835 — [MacTutor](https://mathshistory.st-andrews.ac.uk/HistTopics/Golden_ratio/)
- Hardest number to approximate by fractions: Hurwitz/Lagrange, bound improves only if phi-type numbers are excluded — [MathWorld](https://mathworld.wolfram.com/HurwitzsIrrationalNumberTheorem.html)
- Quasicrystals: distance ratios between atoms relate to the golden mean — [Nobel 2011](https://www.nobelprize.org/prizes/chemistry/2011/press-release/). Comparatively rare among crystals (Budd).
- Penrose tilings: golden triangles and phi appear (Budd). Direct sequel to this game: its golden triangle and gnomon are the Robinson tiles (background).
- Phyllotaxis: golden divergence angle is the one giving homogeneous packing in the model — [arXiv 1704.02880](https://arxiv.org/pdf/1704.02880). Real, with exceptions; say "many plants".
- Fibonacci anyons: state-space dimension grows as phi^L — [Trebst et al.](https://www.thp.uni-koeln.de/trebst/pubs/FibonacciChain.pdf). Theoretical model; experimental status unchecked.

### Inferences
- A short "Phi: proved / measured / myth" card would be fully sourced from the above and would fit ChapterStory's own line, "Our story has magic. Our proof has equality."
- MacTutor link (learningContent.ts:404): keep; it frames architecture as "it is claimed". Pair with Budd.

### Gaps
- Markowsky, Livio and Falbo originals unread (archive blocked bots). Their claims here come via Budd, Bartlett, MathWorld; page cites for individual myths unavailable.
- Robinson-tile identity and Hoge's preference review unconfirmed by search.

## 4. Toy history, trademark and images

### Takeaway
Every date is accurate. Brand use is brief, factual and disclaimed. Add one ownership sentence. The larger issue is a licence conflict at the repository root (section 5).

### Cited Findings

| Claim | Where | Verdict |
|---|---|---|
| Transformers reached the American market 1984, from Takara toys | LearningUI.tsx:237 | Accurate: Hasbro took rights to Takara's Diaclone and Micro Change, premiered 1984 — [The Strong](https://www.museumofplay.org/toys/transformers/) |
| Same, naming Diaclone + Micro Change; "not American in origin" | toy-mechanics.md:5 | Accurate |
| MOTU: Mattel He-Man 1982 | toy-mechanics.md:17 | Accurate: museum piece dated 1982 — [The Strong](https://www.museumofplay.org/blog/masters-of-the-universe-muscles-into-the-national-toy-hall-of-fame/). Page is silent on articulation, so it supports only the date |
| G.I. Joe 1983 mid-bicep swivel after straight arms | toy-mechanics.md:21 | Accurate: second series 1983, "mid-bicep 360-degree-swivel" — [Popular Mechanics](https://www.popularmechanics.com/culture/a25994500/gi-joe-history/); re-release figures were the 1982 ones |
| MOTU and G.I. Joe "inform our jointed, modular play logic" | LearningUI.tsx:238-239 | An author statement rather than history. "Modular" fits Transformers better than these two |

**Images**
- `attached_assets/geometry-insignia.webp` (same size as `offline/assets/image-2.webp`; used as favicon/icon): white hexagon-cube outline with an Å-like triangle, dot apex and center line. No brand resemblance noticed. Craft flaws: hexagon corners uneven (left shoulder higher than right) and a notch at the bottom vertex. In a geometry game visitors will see it; redraw as SVG.
- `offline/assets/image-1.webp` (cover): faceted armored wizard-robot seated on a block, wireframe tetrahedron, cube and icosahedron-like solid. No faction mark, logo, or recognizable character seen. Genre resemblance only.
- The cover's caption text at ChapterStory.tsx:91 and CinematicCover.tsx:67 calls it original.

### Inferences
- Naming brands to state history is ordinary referential use; risk looks low (general view rather than legal advice). "Historical inspirations" (LearningUI.tsx:241) invites an association; prefer "historical reference points".
- Suggested sentence after :243: "Transformers and G.I. Joe are trademarks of Hasbro, and Masters of the Universe is a trademark of Mattel. This project is independent of both companies."

### Gaps
- No reverse-image or trademark-register search run on either image. Provenance (likely AI-generated; undocumented) is worth recording: purely AI-generated art may carry limited copyright in the US (background).

## 5. Fonts and bundled assets

### Takeaway
All three font families are free to bundle under SIL OFL 1.1, but the required licence texts are missing. The repository's Unlicense contradicts both the fonts and the project's own MIT label.

### Cited Findings
- Fonts bundled: DM Sans, Space Grotesk, IBM Plex Mono (17 woff2, base64 in `offline/assets/fonts-inline.css`). All OFL 1.1: [DM Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/OFL.txt), [Space Grotesk](https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/OFL.txt), [IBM Plex Mono](https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexmono/OFL.txt). IBM Plex alone declares a Reserved Font Name ("Plex").
- OFL wants the copyright notice and licence to travel with the fonts; modified versions, including subsetting, may not use a reserved name without agreement — [OFL FAQ](https://openfontlicense.org/ofl-faq/), [Webfonts and RFNs](https://openfontlicense.org/webfonts-and-reserved-font-names/). These files are Google's own subsets: ship them as received, with no re-subsetting of Plex.
- **Licence conflict:** repo root `LICENSE` is the Unlicense (public domain, commercial use by anyone); `HDM/manythinks/package.json` says MIT. Unlicense over the whole repo purports to release the artwork, brand glyphs and canon writing, and wraps fonts that stay OFL. Owner decision.
- `scripts/build-offline.mjs` inlines fonts and libraries; no third-party notice found in the offline build files.

### Inferences
- Minimal fix: add `offline/THIRD_PARTY_NOTICES.txt` (three OFL notices + OFL text + JS library licences) and a comment at the top of `fonts-inline.css`. Decide the code licence, and reserve art/text/brand separately.
- Privacy: full personal name ships as `learner` (learningContent.ts:1). Fine if intended.
- Brand spelling differs: build uses "SCõÖL", the project's CLAUDE.md "SCöÕL". Owner to confirm.

### Gaps
- JS dependency licences not audited one by one.

## 6. Cited-URL check

### Takeaway
30 distinct external URLs tested: 29 return 200; one (New Mexico Museum of Art) timed out twice, though search shows the page exists. No dead links found. One slug mismatch in support: the trusses page.

### Cited Findings
| URL | Status | Supports the claim? |
|---|---|---|
| [SEP Change](https://plato.stanford.edu/entries/chinese-change/) | 200 | Yes; author Tze-Ki Hon confirmed |
| [SEP appendix](https://plato.stanford.edu/entries/chinese-change/appendix.html) | 200 | Yes |
| [NM Museum of Art, Hexagram #4](https://sam.nmartmuseum.org/objects/20967/woodstock-new-york--hexagram-4--mengyouthful-folly) | Timed out (curl + fetch) | Search confirms title and that images are "not literal interpretations"; the 64-figure structure claim (inner-sources.md:11) unverified. Weakest source; optional link |
| [MacTutor golden ratio](https://mathshistory.st-andrews.ac.uk/HistTopics/Golden_ratio/) | 200 | Yes |
| [Strong: Transformers](https://www.museumofplay.org/toys/transformers/) | 200 | Yes |
| [Strong: MOTU](https://www.museumofplay.org/blog/masters-of-the-universe-muscles-into-the-national-toy-hall-of-fame/) | 200 | Date only |
| [Popular Mechanics](https://www.popularmechanics.com/culture/a25994500/gi-joe-history/) | 200 | Yes |
| [Eng. Statics trusses](https://engineeringstatics.org/Chapter_06-trusses.html) | 200 | Partly: triangles yes, four-bar no |
| [Eng. Statics moment](https://engineeringstatics.org/moment-of-force.html) | 200 | Yes |
| [OpenStax 9.3](https://openstax.org/books/college-physics-2e/pages/9-3-stability) | 200 | Yes ("base of support"; "support polygon" is the build's term) |
| [Algoryx hinge](https://www.algoryx.se/documentation/complete/Momentum/source/Hinge.html) | 200 | Yes: one rotational freedom |
| [arXiv 1810.06128](https://arxiv.org/html/1810.06128v1) | 200 | Supports COM-in-support-polygon; specialist robotics paper |
| [LibreTexts 11.1](https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_Map_%28Moore_et_al.%29/11%3A_Rigid_Body_Kinematics/11.1%3A_Fixed-Axis_Rotation_in_Rigid_Bodies) | 200 | Title matches; content unread |
| OpenStax 10.1, 10.2, 10.3; MathWorld x11; Maths Is Fun; Matematicas Visuales | 200 | Titles match; content belongs to the geometry researcher |
| [thealienschool.com](https://thealienschool.com) | 200 | Redirects to www |

### Inferences
- No Wikipedia or forum links in the build; sourcing quality is good.

### Gaps
- URLs inside `_core`/ComponentShowcase (template code) unchecked.
