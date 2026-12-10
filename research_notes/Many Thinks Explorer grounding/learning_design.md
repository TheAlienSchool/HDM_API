# Learning design of "Many Things Can Be Triangle At Once" as an HIA Explorer

Read 2026-12-10. Code paths are relative to `HDM/manythinks/`. "CODE" = read or computed directly from the repository. "VERIFIED" = read in the source or its abstract. "SECONDARY" = taken from a search digest or a paper citing it. The game was read, not run; no learner has been observed. Every "learners will..." statement is therefore a prediction.

Verdict: **keep the mathematics and the labs; replace the mastery gate.** The game is open to explore (every chapter reachable), mathematically careful, and unusually honest about what it records. Its weakest part is the engine that claims to certify understanding: it can be passed by remembering options, gives feedback that never plainly says which answer was right, and sits awkwardly with self-determined learning.

### Prioritized recommendations

| # | Change | File | Basis | Evidence strength |
|---|---|---|---|---|
| **P0-1** | Say plainly which answer is right. Today the chosen option gets the success style whether right or wrong, and the wrong-answer heading is "We have a useful comparison to carry forward." Use: "The answer is B, the forearm length. You chose C, position: position moves as the hinge turns." (affirmative voice kept) | `client/src/components/learning/MissionConsole.tsx` (question-option className; feedback `h4`); CSS `.correct`/`.retry` already exist unused in `experience.css:1102-1109` | Van der Kleij 2015: elaborated 0.49, correct-answer 0.32, right/wrong only 0.05; HIA "clarifying responses" | Strong (meta-analysis) + direct code defect |
| **P0-2** | Remove the private addressee ("FOR KAMAU ZUBERI AKABUEZE", "Kamau,", `learner`) from public copy; address the visitor | `CinematicCover.tsx`, `ChapterStory.tsx` (letter, return), `lib/learningContent.ts` line 1 | HIA: visitor simply arrives; legible on first visit | Design criterion, no study needed |
| **P0-3** | Make the gate optional. Default path = explore + one kept finding per chapter. "Mastery" becomes an opt-in challenge; hide points by default; make the ending readable by everyone | `lib/journeyEngine.ts` (`eligibility`, `practicePoints`), `pages/Home.tsx` (points pill, `access.eligible`), `MissionConsole.tsx` | Heutagogy; Patall 2008; Deci 1999 | Moderate for autonomy; weak for points specifically |
| **P0-4** | Fix accessibility failures (list in last section) | several | WCAG 2.2 | Normative |
| **P1-5** | Cut 42 credits to 21 (one unhinted success each), then offer 1-2 items on a later visit (>= 1 day) | `journeyEngine.ts` (`needed`, `baseMastery`, `chapterStatus` all hard-code 2) | Cepeda 2006; Rawson/Dunlosky successive relearning | Strong for spacing; small for math problem solving (d = .28) |
| **P1-6** | Shuffle option display; store a stable choice id; add a parameterised variant for the return question; end identical transfer rounds | `challengeBank.ts`, `MissionConsole.tsx`, `nextQuestion()` | Code simulation; Pan & Rickard 2018 | Strong logic; mixed evidence that rephrasing alone improves transfer |
| **P1-7** | Replace the 20-character reflection with one specific "why" prompt per chapter plus a model explanation to compare with; optional, no minimum | `MissionConsole.tsx`, `journeyEngine.ts` `MIN_REFLECTION_LENGTH` | Bisra 2018 g = .55; Alfieri 2011 | Strong for prompts; none for a length minimum |
| **P1-8** | Add a truly draggable triangle (three free corners) to the names chapter, including scalene, tilted and upside-down cases | `TriangleLab.tsx` (`mode="classify"`) | Prototype research; Leung et al. 2013 | Moderate |
| **P1-9** | Golden chapter: predict and hunt first, reveal phi second; add a "choose your ruler" (steps of 1/10, 1/3, 1/7) | `TriangleLab.tsx` (`mode="golden"`), `ChapterStory.tsx` | Sinha & Kapur 2021; Zazkis & Sirotic | Moderate; novelty untested |
| **P1-10** | Teach what is assessed: base-angle fact, angle sum 180, area scales by the square, polygon angles | `ChapterStory.tsx` names/split/five | Code audit | Direct code finding |
| **P2-11** | Move balance/center of mass to an optional side room | `challengeBank.ts`, `OBSERVATIONS.joints`, `ChapterStory.tsx` | Coherence; nothing later uses it | Moderate |
| **P2-12** | Keep the title; add the subtitle "One triangle can have several true names." Plain-language pass on riddle lines | `CinematicCover.tsx`, `ChapterStory.tsx`, `MissionConsole.tsx` | HIA "Riddles are unnecessary"; seductive-details meta-analysis | Design criterion + moderate |

## 1. Does the mastery engine hold up?

### Takeaway
Retrieval practice is well supported; this implementation uses a weak form of it: identical multiple-choice items, fixed positions, a return after three other answers, all in one sitting. Keep retrieval, lighten it, space it across visits, make it voluntary.

### Cited Findings
**What the code does**
- CODE: each of 21 core questions needs two unhinted successes with at least three other scored answers between. With four questions per chapter, a perfect learner following the recommended route needs 7 answers per chapter (3 core, 1 filler, 3 core) = 49, plus 8 transfer = **57 answers, not 42**. The floor of 42 + 8 = 50 is only reachable by hopping between chapters. — [journeyEngine.ts](client/src/lib/journeyEngine.ts)
- CODE: "interleaving" is mostly within one chapter; `nextMission` finishes a chapter before moving on. Chapter 1 never returns later. — [journeyEngine.ts](client/src/lib/journeyEngine.ts)
- CODE: options are **deliberately unshuffled** ("rendering must never sort or shuffle"). Each chapter's three core answers are always one A, one B, one C (so the third is deducible). The eight transfer answers run **B A C B A C B A**. — [challengeBank.ts](client/src/lib/challengeBank.ts)
- CODE simulation (reimplemented rules, 4,000 runs): someone who guesses at random, then remembers the option shown, finishes all foundations in **about 73 answers** (perfect learner 49; a learner 70% right first time, 64). Random guessing passes 6/8 transfer with probability 2%, but a failed round repeats the **same eight questions in the same order** after showing the explanations, so round two can be passed on memory.
- CODE: wrong choice receives class `mission-done`, coloured as success (`experience.css:1995`); no line states which option is correct. — [MissionConsole.tsx](client/src/components/learning/MissionConsole.tsx)
- CODE: the lessons' own glossary-level honesty is good: the engine says points are "app-local credit, rather than accreditation" and reflections are ungraded.

**What research says**
- VERIFIED (abstract digest): practice tests beat restudy and other comparisons: 118 articles, 272 effects, N = 15,472; overall g = 0.70 is reported by a paper citing it (SECONDARY). — [Adesope et al. 2017](https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/Rethinking-the-Use-of-Tests-A/99900601154801842)
- VERIFIED (full text): testing transfers at d = 0.40 [0.31, 0.50], 192 effects. Publication-bias correction shrank the baseline: with none of the helpful conditions present, predicted transfer is "null or negative". **Within the test-format category, initial multiple-choice gave reduced transfer.** Transfer is helped by elaborated retrieval, same-answer congruency and high initial accuracy. The paper also cautions that rephrased questions do not necessarily beat identical ones (citing Butler 2010). — [Pan & Rickard 2018](https://sc-pan.github.io/pdf/PR_2018.pdf)
- VERIFIED (abstract): spacing and retention interval act jointly; longer retention needs longer gaps. — [Cepeda et al. 2006](https://pubmed.ncbi.nlm.nih.gov/16719566/)
- SECONDARY: items correct once in each of three spaced sessions were retained 68% vs 26% for three correct in one session (Rawson et al. 2018). — [digest source, Current Directions 2022](https://journals.sagepub.com/doi/full/10.1177/09637214221100484)
- VERIFIED (full text): for **novel probability problems**, three spaced sessions beat the same criterion in one session, but only d = .28, with about 50% or less correct. In another study the benefit was "minimal for transfer and new questions". The single child study (174 eighth graders) found near 60% recall a month after three relearning sessions, the last taking about one minute per concept. Experimental work is almost all with adults. — [Dunlosky et al., successive relearning chapter](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)
- Interleaving: g = 0.42 overall (VERIFIED abstract), g = 0.34 for mathematics (SECONDARY), high heterogeneity. Benefits come from mixing confusable kinds. — [Brunmair & Richter 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/); [0.34 reported here](https://doi.org/10.1007/s10212-023-00723-3)
- Feedback in computer learning: explanation 0.49, correct answer 0.32, right/wrong only 0.05; delayed feedback lowered effects overall. — [Van der Kleij et al. 2015](https://people.acer.org/en/publications/effects-of-feedback-in-a-computer-based-learning-environment-on-s/)
- Multiple-choice can plant wrong answers; feedback reduces it, and with second graders correct-answer feedback eliminated it. — [Butler & Roediger 2008](https://pubmed.ncbi.nlm.nih.gov/18491500/); [children, PMC3700528](https://pmc.ncbi.nlm.nih.gov/articles/PMC3700528)
- Mastery learning improves exam performance across 108 evaluations; mastery testing increases instruction time. The 0.52 effect size is SECONDARY. — [Kulik et al. 1990](https://www.academia.edu/81783373/Effectiveness_of_Mastery_Learning_Programs_A_Meta_Analysis); [Bangert-Drowns/Kulik 1991](https://www.gwern.net/docs/spaced-repetition/1991-bangertdrowns.pdf)

**Autonomy and reward**
- Heutagogy: the learner sets question and path and examines how they learn (double loop). — [Blaschke 2012 review](https://www.irrodl.org/index.php/irrodl/article/download/1076/2087). HIA states the same: "learner sets the question, chooses the path" and visitors "keep one finding" (`canon/Who Walks In_ Three Doors, One Lens.md`).
- VERIFIED: choice raises intrinsic motivation, effort, performance and perceived competence (41 studies); **stronger for children, with 2-4 successive choices, and when no reward follows**. By type: instructionally irrelevant choices d = 0.59; relevant choices d = 0.24. — [Patall et al. 2008](https://selfdeterminationtheory.org/wp-content/uploads/2019/10/2008_PatallCooperRobinson_PsychBulletin.pdf)
- Expected rewards undermine free-choice motivation: engagement-contingent d = -0.40, completion -0.36, performance -0.28 (128 studies). Disputed by Cameron & Pierce 1994. — [Deci, Koestner & Ryan 1999](https://pubmed.ncbi.nlm.nih.gov/10589297/)

**Time (CODE-based estimate, not measured)**
| Component | Estimate |
|---|---|
| Chapter reading, about 2,560 words plus labs | 25-35 min |
| 21 experiments | 12-15 min |
| 7 reflections | 12-20 min |
| 57-80 questions with explanations | 30-50 min |
| **Full mastery plus transfer** | **about 1 h 20 to 2 h**; a newcomer who opens glossary (55 entries, 1,650 words) and proofs: 2-3 h |
| Explore-only, no gate | 40-50 min |

### Inferences
- The burden is out of proportion for a playful Explorer. Roughly half the total time earns a certificate the app itself says is not accreditation.
- Gating conflict is **partial, not total**: chapters are open, and the copy says so. The conflict is that (a) the only recognised success is completing all 28 + 42 + 8 requirements, (b) Pseudo's next page is withheld and deliberately unmentioned (TODO.md "stays hidden"), which fails Legible/Traceable, and (c) "Guidance read" is a compliance click.
- A points counter is weaker than a tangible reward, so the undermining effects above are an analogy, not a measurement. Low cost to hide, so hide it.
- Hint penalty: defensible that a hinted answer earns no retention credit; unhelpful that asking for help also locks the question for three answers. Let a hint convert the item to "try again soon" at no cost. No direct evidence located on hint penalties.
- Engine proposal: `needed = 1`; a "returning" queue stored by date offering up to 3 items on a visit at least a day later; one variant per concept (e.g. `split-scale` with scale 1/3, 1/4, 2/5); transfer 4-8 questions, untimed, all retryable with new numbers; final page open to all, with mastery changing only a small mark on the map.

### Gaps
- No study located on three-item lag within a playful geometry app; none on penalties for hints.
- Effect sizes are mostly adult/undergraduate; none is from this product.

## 2. Are reflections and repeated items useful evidence?

### Takeaway
Explaining to yourself helps; counting 20 characters does not show that it happened. Repeated identical options show recognition, so the word "mastery" overclaims.

### Cited Findings
- Prompted self-explanation: g = .55 [.45, .65], 69 effects, 64 reports; mostly undergraduates. — [Bisra et al. 2018](https://doi.org/10.1007/s10648-018-9434-x); [summary with moderators](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/09/CHU-KR-25_ENG_Bisra_2018_Selbsterklaerungen.pdf)
- Elicited explanation within guided discovery: d = 0.36; guided discovery 0.50 (SECONDARY breakdown); unassisted discovery loses to explicit instruction (d = -0.38). — [Alfieri et al. 2011](https://www.fisme.science.uu.nl/publicaties/literatuur/2011_alfieri_discovery_learning.pdf)
- CODE: "aaaaaaaaaaaaaaaaaaaa" passes. The same generic prompt ("what changed, what stayed the same, and the evidence") is used in all seven chapters, while each chapter already carries a better specific question in its footer ("Which equality supports our golden label?"). Nothing is ever shown back for comparison except the raw text in the journal.

### Inferences
- Move each chapter's footer question into the reflection box; after saving, reveal a two-sentence model answer: "Here is one way to say it. What does yours add?" That supplies feedback with no grading.
- Accept a sketch, a chosen sentence starter, or skip. Writing 20 characters is a barrier for a young or disabled visitor and trivial for anyone else.
- Let the reflection become the HIA's "one finding the visitor keeps", titled by chapter and exportable. That is the strongest existing fit with HIA's Traceable.
- Rename "MASTERED" to "Returned to twice" or "Practised"; say exactly what was recorded.
- Better evidence than a third repeat: a construction task the lab can check, e.g. "Make a triangle that is both right and isosceles", "Make the remainder isosceles." The engine already computes `sideClass` and `angleClass`.

### Gaps
- No evidence found for or against a character minimum specifically.

## 3. Do the interactive figures teach? (dragging, phi, productive failure)

### Takeaway
Interactive geometry has good evidence, but most of it concerns figures learners drag and test. This game uses sliders and presets; only the solids can be dragged, and only to turn them. The exact-versus-approximate phi idea is genuinely good and currently given away before the learner can discover it. It also needs one mathematical correction.

### Cited Findings
**Dynamic geometry**
- GeoGebra meta-analysis: g = 0.96 (SE .08), 29 studies, N = 2,111 (VERIFIED in digest). Later estimates are smaller: 0.653 and 0.632. Classroom studies, uneven quality; treat **0.6-0.7** as the safer figure. — [Juandi et al. 2021](https://wrap.warwick.ac.uk/179035)
- Dragging forms a hierarchy of uses; moving between them helps learners go from empirical noticing to theory. — [Arzarello et al. 2002](https://research-information.bris.ac.uk/en/publications/a-cognitive-analysis-of-dragging-practises-in-cabri-environments/)
- Level-1 invariants (what stays constant while dragging) and level-2 (relations between them); which points can move shapes what can be noticed. — [Leung, Baccaglini-Frank & Mariotti 2013](https://link.springer.com/doi/10.1007/s10649-013-9492-4)
- CODE: `TriangleLab` in classify mode varies one number r on a triangle that is always isosceles, base horizontal, tip up, rotation fixed. **A scalene triangle cannot be made in the naming chapter**, though scalene is defined and tested there (`names-rotate`). Sliding to r = 1.00 displays equilateral but does not record the experiment; only the button does.

**Prototypes and inclusive classification**
- 93-96% of 5-6 year-olds recognised the prototype triangle; about half struggled with other sizes, types and orientations. — [EJMSTE 2016](https://www.ejmste.com/download/young-childrens-conceptual-understanding-of-triangle-4480.pdf)
- Children and adults asked to draw triangles produce horizontal-base acute isosceles ones. — [Univ. Geneva/Grenoble study](https://www.unige.ch/fapse/dimage/download_file/view/43/300). **That prototype is the figure this game shows nearly every time.**
- Including one class inside another is hard for many learners; partition views form early and persist. Inclusive definitions are more economical (de Villiers 1994, as cited). — [Fujita & Jones 2007](https://eprints.soton.ac.uk/49731/1/Fujita_Jones_RME_vol9_2007.pdf)
- Percentages found concern quadrilaterals, not isosceles/equilateral.

**Order of telling and trying**
- Problem-first then instruction: g = 0.36 [0.20, 0.51], 53 studies, 166 comparisons; 0.37-0.58 when done faithfully. **For grades 2-5 the effect reverses to favour instruction first.** — [Sinha & Kapur 2021](https://ouci.dntb.gov.ua/works/4KnMgZq7); [abstract with age result](https://www.x-mol.com/paper/1406031499744456704)
- Concreteness fading (object, then diagram, then symbol) is supported by a review but its breadth is questioned. — [Fyfe et al. 2014](https://www.doi.org/10.1007/S10648-014-9249-3); [2020 critique](https://link.springer.com/article/10.1007/s10648-020-09581-7)

**Irrational numbers**
- Over 40% of preservice secondary teachers did not recognise a non-repeating decimal as irrational. — [Zazkis & Sirotic 2004](https://emis.univie.ac.at/proceedings/PME28/RR/RR082_Zazkis.pdf)
- Students tend to treat an infinite decimal as a finite approximation or endless process. — [Kidron and Monaghan, in this collection](https://core.ac.uk/download/56372005.pdf) (SECONDARY; confirm page)

### Inferences
- **Precision point: the slider misses phi because it steps by 0.01, and it misses 4/3 for the same reason.** Missing alone does not show that phi is irrational. It also stores "exact phi" as a rounded computer number and compares `r === PHI`. The current copy stays just on the safe side ("exact equality requires r = phi"), but any caption saying "a slider cannot land on an irrational" would mislead.
- Fix that turns this into the best moment in the game: a "choose your ruler" control. In tenths you miss 4/3; in thirds you land on it. Try any ruler: 1.6, 5/3, 8/5, 13/8, 21/13 all pass close to phi; none lands. Line: "Some lengths wait for the right ruler. Phi waits for all of them: every ruler made of equal fractions of 1 passes it by." Include the disclosure: "The screen stores a close value; the equation holds the exact one."
- Suggested golden sequence, keeping the hunt short and guided because younger learners do better with instruction first: (1) predict "Can AD and BD ever match?"; (2) hunt with the slider, showing live AD - BD; (3) "You reached 0.002 apart. Closer?" with a finer ruler; (4) reveal the equation and exact button; (5) explain. Today step 4 is the required first action: `golden-near` is recorded only **after** `golden-exact`.
- Apply predict-then-check elsewhere: brace ("Which will wobble?"), cut ("Is the leftover the same shape as the whole?"), hexagons ("Will three make a corner?"). One sentence before each lab.
- `brace-on` is recorded without shearing first; require the wobble, then the brace.
- Drawing-versus-figure moment at low cost: an unconstrained triangle that *looks* isosceles and breaks when a corner moves, next to a constrained one that stays isosceles.

### Gaps
- Found no study directly comparing sliders with point dragging; that claim is reasoned. Laborde's and de Villiers's originals were not read. No located study of a rulers-and-phi activity. No evidence search completed for predict-observe-explain or explorable explanations.

## 4. Does the concept order hold, and for whom?

### Takeaway
The path is coherent for a curious teenager or adult. It climbs from about grade 4 to about grade 10 between chapters 2 and 4 with no step in between. "Seven years old in wonder" works as a tone; the content is not for seven-year-olds, and should not claim to be.

### Cited Findings
- CODE, readability of `ChapterStory` (script estimate; short sentences and labels pull scores down):

| Chapter | Words | Flesch-Kincaid grade | Fog |
|---|---|---|---|
| Letter | 156 | 5.5 | 6.6 |
| Joints | 225 | 5.7 | 8.6 |
| Names | 267 | 7.1 | 9.0 |
| Split | 415 | 5.5 | 7.9 |
| Golden | 342 | 6.0 | 8.5 |
| Pentagon | 235 | 7.7 | 10.6 |
| Solids | 303 | 7.3 | 9.7 |
| Five | 327 | 8.3 | 11.4 |
| Return | 288 | 5.2 | 7.2 |
| **All** | **2,558** | **6.5** | **8.9** |

  Glossary definitions 7.4; question bank 7.3. Sentences average 8 words: the **sentences are easy, the ideas are dense**. "We" appears 158 times, "you" zero.
- CODE, taught-before-tested gaps:
  - `names-right` and `names-obtuse` require "equal angles face equal sides"; the names chapter never says it.
  - Angle sum 180 appears in the main story only inside an optional golden proof.
  - `split-scale` requires area = length factor squared; main text leaves it to an optional proof and 10-11px lab notes.
  - `five` uses 108 and 120 degrees with the derivation only in Show the work.
  - `split-similar` tests letter order A-B, B-D, C-C: bookkeeping rather than the idea.
  - Ratio is first defined in chapter 3 in the same paragraph that uses r, 1/r, D and cevian.
- Hierarchical classification is a grade 5 standard building on grade 4. — [Illustrative Mathematics 5.G.B](https://www.illustrativemathematics.org/content-standards/5/G/B)
- Irrational numbers: grade 8. — [CCSS 8.NS](https://thecorestandards.org/Math/Content/8/NS/)
- Unsupported seductive material lowers learning (58 studies, 7,500+ students; size small to moderate). — [Sundararajan & Adesope 2020](https://news.wsu.edu/press-release/2020/03/19/seductive-details-inhibit-learning)

### Inferences
- Order verdict: joints, names, cut, golden, pentagon is sound (each uses the last). **Solids and five are a second branch**: they need regular polygon and angle sum, not phi. Show two routes from Names: *Follow the cut* (3-4-5) and *Build the corners* (6-7). This gives real choice and spares newcomers the algebra wall before the folding, the most tactile part.
- Move phi's equation from entrance to reward; put "ratio" as a 60-second stop ("how many bases fit along a leg?") before the cut.
- Tear-off-corners paper activity for 180 degrees fits the existing off-screen mission slot.
- Balance/center of mass introduces kg, x_COM and support polygons; nothing after it depends on it, yet it is the entire transfer test for "joints".
- Offer three depths on one page: Look (picture, one sentence), Name (words), Prove (existing notebook). `scene-mode-guide` and `scene-mode-play` already show nearly the same content, so "Look" can take one of those slots.
- Van Hiele fit (established theory, not freshly sourced): chapter 1 recognition/analysis, chapter 2 ordering of classes, optional proofs deduction. A visitor at recognition needs the sorting and dragging work first.

### Gaps
- Standards other than 5.G.B and 8.NS were not fetched (nets, similarity, quadratics grade placement is general knowledge). Readability formulas handle symbols poorly. Reading age needs a real read-aloud with a newcomer.

## 5. Is the name teachable, and where does copy become a riddle?

### Takeaway
Yes, as a title, with one plain subtitle. It currently points in the opposite direction from the lesson: the title says many *things* are triangle; the chapter teaches that one triangle has many *names*. Both can be taught if the page says so.

### Cited Findings
- CODE: `ChapterStory.tsx` names chapter already gives the bridge, buried in a note: room for "compatible descriptions: side relationships, angle measures, and a piece's role".
- CODE: copy forbids negation and contractions (`docs/copy-direction.md`). Where this works: "Three equal sides satisfy at least two equal sides." Where it costs clarity: wrong-answer feedback that never says wrong, and "Acute, right, and obtuse are mutually exclusive".
- HIA rule: "Math is challenging enough. Riddles are unnecessary." (`canon/Who Walks In_...md`)
- Inclusive classification is recognised as hard and needs explicit teaching. — [Fujita & Jones 2007](https://eprints.soton.ac.uk/49731/1/Fujita_Jones_RME_vol9_2007.pdf)

### Inferences
Teachable statement, four readings, each with one picture:
1. One triangle, many names: equilateral, isosceles and acute together.
2. Many shapes, one name: tall, tilted, tiny all pass the three-side test.
3. One triangle, many jobs: a piece, a copy, a face, a brace.
4. Some names exclude each other: right and obtuse take turns. **This limit matters; without it the title invites "anything goes".**

Suggested subtitle: **"One triangle can have several true names."**

Lines to replace (meaning unclear until after the lesson):
| Where | Now | Plain alternative |
|---|---|---|
| Cover | "One shape. Several truths. / A whole new way to see the pieces." | "Move a triangle. See which names stay true." |
| Cover | "The ruler has entered the chat." | "We measure before we name." |
| Cover | "THE SHAPE OF A QUESTION" / "THE FIGURE COMES WITH QUESTIONS" | Remove or "Pseudo, your workshop guide" |
| Console | "Evidence over arrival" | "Your practice for this chapter" |
| Console | "We have a useful comparison to carry forward." | "The answer is B. Here is why." |
| Console | "We return to the truth; the truth has kept its appointment." | "Your progress is saved, however long you are away." |
| Console | "Our return is earned." | "You finished the challenge." |
| Golden | "Two measurements face the ruler"; "The triangle has declined to comment." | "Can these two sides ever match?" (keep one joke, after the answer) |
| Return | "We see the triangle. We also see the frame." | "This triangle has several true names. Here is how we checked." |
| Home | "Read Pseudo's next page" (hidden until eligible) | Show it, name it, open it |

- Humour after the idea lands can stay ("The council has rules, not jurisdiction over everything").
- "We read and acknowledge the guidance": let "we" narrate and "you" act on buttons ("Turn the hinge"), so a visitor knows who does what.
- Opening fails Legible: the first screen never says you will move shapes to learn triangle names. README heading says "Many Thinks", the app says "Many Things"; choose one per use.

### Gaps
- Title comprehension is untested. Five-person check: "What do you think this page is for?" and, after chapter 2, "Can a triangle be right and obtuse?"

## 6. Accessibility against WCAG 2.2 AA (code reading only)

### Takeaway
A better-than-typical base (native sliders, labels, text alternatives, live readouts, skip link, dialogs that restore focus), with several definite failures, chiefly contrast and keyboard/focus behaviour.

### Cited Findings
Criteria: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Contrast ratios computed from the CSS.

**Passing or good (CODE)**
- All slider functions by keyboard with `aria-valuetext`; solids' drag has slider and arrow-key alternatives (2.1.1, 2.5.7); pieces and sums labelled in words, so meaning does not rest on colour (1.4.1); `aria-live` readouts; 24px target floor appears met for most buttons (stage controls 27px; `.text-button` 28px).

**Failing or likely failing**
| Issue | Where | Criterion | Fix |
|---|---|---|---|
| Gold focus outline `#c9a84c` on cream: **2.15:1** (needs 3:1); `#b89d47` 2.5:1 | `TriangleLab.tsx` `diagramButton`, `SolidsLab.tsx`, `experience.css:1855` | 1.4.11 | `#64721f` (4.98:1, already used globally) or ink |
| The cut line BD, the key object, gold on grey: **1.4-1.8:1** | `TriangleLab.tsx` | 1.4.11 | Ink line, dashed or with gold centre; also helps low vision |
| Small text under 4.5:1, e.g. cover labels `#919789` about **2.7:1** at 8px; abacus rails at 58% opacity (verify on screen) | `experience.css` about lines 200-210, 540-560 | 1.4.3 | Darken to `#575d4e` (6.2:1) |
| Focusable drawing with key handling declared `role="img"` | `SolidsLab.tsx:127` | 4.1.2 | Drop `tabIndex`; sliders already serve, or use a labelled `role="application"`/group |
| After answering, every option incl. the focused one is disabled, so focus is lost | `MissionConsole.tsx` | 2.4.3 (likely), 2.4.7 | Move focus to feedback heading |
| Feedback and hint boxes appear already carrying `role="status"`; some screen readers stay silent | `MissionConsole.tsx` | 4.1.3 (test) | Keep an empty live region mounted, then fill it |
| Wrong answer not identified in text | `MissionConsole.tsx` | Clarity; 3.3.1 arguable | P0-1 |
| `role="tablist"` without arrow keys or roving focus; panel swap shared by all tabs | `Home.tsx` | APG pattern, not strictly AA | Arrow keys, or plain buttons with `aria-pressed` |
| Reduced-motion block covers four elements; `scroll-behavior: smooth` stays on globally | `experience.css:1768`, `index.css:41` | 2.3.3 is AAA, but project promises it | One global reduce rule |
| Dragging a solid: pointer drag on SVG with `touch-action: pan-y` | `SolidsLab.tsx` | Pass | Keep |

- Legibility beyond WCAG: font sizes of 7-11px are widespread (30+ rules at 7-9px in `experience.css`); lab notes that carry assessed mathematics are **10-11px**. WCAG sets no minimum, but this fails HIA's Legible. Floor: 14px notes, 12px labels.
- Colour leftovers: code and comments still call grey pieces "green" and "blue"; visible labels are correct.

### Inferences
- Fix order: contrast tokens (an hour), focus after answer, status region, SolidsLab role, then type sizes.

### Gaps
- Not run in a browser or with NVDA/VoiceOver; zoom/reflow (1.4.10), text spacing and 320px layouts unchecked. Contrast pairs assume the intended background; confirm the cascade, since later rules override earlier ones.
