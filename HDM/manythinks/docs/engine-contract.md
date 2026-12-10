# Journey engine integration contract

Implementation files: `client/src/lib/journeyEngine.ts`, `client/src/lib/challengeBank.ts`, `client/src/hooks/useJourney.ts`, and `client/src/components/learning/MissionConsole.tsx`.

Import `ChapterId` from `learningContent`. `journeyEngine` exports `JourneyState`, `JourneyEvent`, `freshJourney()`, `normalizeJourney(raw)`, `reduceJourney(state,event)`, `chapterStatus(state,id)`, `eligibility(state)`, `nextMission(state)`, and `practicePoints(state)`. Additional exports: `baseMastery(state)`, `questionProgress(state,id)`, `nextQuestion(state,chapter?)`, `transferStatus(state)`, `OBSERVATIONS`, and `ASSESSED_CHAPTERS`.

`chapterStatus` returns `{id,visited,guide,observations,observationCount,reflection,reflectionReady,coreQuestions,retainedCount,retrievalCredits,mastered,phase}`. `coreQuestions` entries have `{questionId,credits,needed,available,lastIndex}`. `phase` is `unvisited`, `exploring`, `practicing`, or `mastered`. `eligibility` returns `{foundationsReady,transferReady,eligible,masteredChapters,totalChapters,transferCorrect,transferDomains}`. It never trusts imported unlock flags. `nextMission` returns `{chapter,kind,label,questionId?}`; `kind` is `visit`, `guide`, `observe`, `reflect`, `retrieve`, `transfer`, or `complete`. `practicePoints` is a number, app-local learning credit rather than accreditation.

Default `useJourney()` returns `{state,dispatch,storageAvailable,reset,exportSave,importSave}`. `exportSave()` returns JSON text. `importSave(text)` returns `{ok:boolean,message:string}`. `reset()` clears only this journey, including the old save key so visits do not reappear. The hook automatically listens on `window` for `manythinks:observation`, with detail `{chapter,key}`, independent of route. The parent should dispatch visits on navigation. Storage key is `many-thinks-journey-v2`; old `many-thinks-adventure-v1` imports only validated visits.

Default `MissionConsole` props are `{chapter:ChapterId,state:JourneyState,dispatch:(event:JourneyEvent)=>void,onGo:(id:ChapterId)=>void}`. It supplies the interactive checklist, self-reported reflection, adaptive question, explicit explanatory feedback and Continue, and the gated final transfer on `return`.

## Evidence events

- `{type:'visit',chapter}`
- `{type:'guide',chapter}`
- `{type:'observe',chapter,key}`
- `{type:'reflect',chapter,text}`
- `{type:'answer',questionId,choice,hinted,round?}`; choice is the bank option index, and correctness is derived from the bank. Optional round must match 0 for chapter practice or the active positive transfer round; stale rounds are ignored.
- `{type:'turn'}`; presentation cursor only. It grants neither scored-answer spacing nor credit.
- `{type:'transfer-round'}`; starts the next transfer attempt only after all eight questions were answered in a failed attempt. Prior learning remains recorded.

Every assessed chapter has four unique questions: three core questions each require two successful unhinted answers, and one optional practice variant supplies useful interleaving. Minimum foundational retrieval evidence is 42 credits across 21 core questions. A question may be answered again only after at least three other accepted scored answers globally. Wrong and hinted answers teach and establish the same cooldown; repeated clicks, turns, and visits never create spacing. Final transfer requires all seven mastered foundations, eight distinct questions spanning seven domains, at least six correct unhinted answers across at least five domains. Each transfer question receives one attempt per explicit round. A successful attempt stays earned.

Mastery also requires Guidance read, all three exact demo observations, and a reflection of at least 20 trimmed characters per chapter. Reflection is explicitly self-reported, not semantically graded. The normalized save stores answers with contiguous 1-based indices and round identifiers, and replays valid evidence to derive results. It is reasonable client-local educational gating, not secure examination or anti-cheat infrastructure.

## Exact observation keys

- joints: `hinge-change`, `brace-on`, `balance-change`
- names: `classify-equilateral`, `classify-right`, `classify-obtuse`
- split: `split-reveal`, `inspect-green`, `inspect-blue`
- golden: `golden-exact`, `golden-near`, `golden-blue`
- pentagon: `pentagon-triangle`, `pentagon-star`, `pentagon-rotate`
- solids: `solid-all`, `net-flat`, `net-closed`
- five: `corner-flat`, `corner-possible`, `corner-excess`

Example demo instrumentation:

```ts
window.dispatchEvent(new CustomEvent('manythinks:observation', {
  detail: { chapter: 'joints', key: 'hinge-change' },
}));
```

## Integration update

Optional glossary exploration is available now: dispatch `{type:'term',term:string}` and read `state.terms`. Only exact keys in the existing glossary are accepted, reads are unique, and imported terms are validated. Glossary reads do not change mastery, eligibility, scored spacing, or practice points. Legacy migration still restores only visits. Visible diagram labels use **copy BCD** and **remainder ABD**, retaining the original observation keys `inspect-green`, `inspect-blue`, and `golden-blue` for stable instrumentation. The ordered similarity statement remains `ABC ∼ BDC` so vertex correspondences remain mathematically correct.

## Completed checks

The owned engine suite contains 27 passing tests covering wrong and hinted answers, exact three-answer spacing, duplicate clicks, mastery requirements, all-chapter adaptive answerability, transfer rounds and domain coverage, corrupt evidence, visits-only legacy migration, optional glossary reads, normalization idempotence, and the source-linked mathematical constraints. The current full project suite passes 68 tests, and `pnpm check` completes cleanly. A transfer question also keeps its global cooldown across round boundaries; beginning a new round never permits an immediate same-question retry. The standard eight-question sequence remains answerable.

Reference checks for the golden triangle, the Platonic-solid definition/counts, and strict convex corner sums used MathWorld and Maths Is Fun. Coordinate construction identities, angle sets, pentagon proportions, cube counts, and the five admissible corner patterns are independently checked numerically in the engine tests. The question bank carries a source URL or local-construction formula for every item.
