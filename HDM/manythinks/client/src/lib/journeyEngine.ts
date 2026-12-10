import { chapters, glossary, type ChapterId } from "./learningContent";
import {
  ASSESSED_CHAPTERS,
  CHAPTER_QUESTIONS,
  TRANSFER_QUESTIONS,
  getQuestion,
  questionsFor,
  type AssessedChapter,
  type Challenge,
} from "./challengeBank";
export { ASSESSED_CHAPTERS } from "./challengeBank";
export type { ChapterId } from "./learningContent";

export const OBSERVATIONS: Record<
  AssessedChapter,
  readonly { key: string; label: string }[]
> = {
  joints: [
    { key: "hinge-change", label: "Turn the hinge and compare the rigid arm" },
    { key: "brace-on", label: "Add the diagonal brace and compare the frame" },
    {
      key: "balance-change",
      label: "Change the stance or lean and inspect balance",
    },
  ],
  names: [
    {
      key: "classify-equilateral",
      label: "Inspect an equilateral triangle and its names",
    },
    { key: "classify-right", label: "Inspect an isosceles right triangle" },
    { key: "classify-obtuse", label: "Inspect an obtuse triangle" },
  ],
  split: [
    { key: "split-reveal", label: "Reveal the subdivision" },
    { key: "inspect-green", label: "Inspect the similar copy BCD" },
    { key: "inspect-blue", label: "Inspect the remainder ABD" },
  ],
  golden: [
    { key: "golden-exact", label: "Set the exact golden ratio" },
    {
      key: "golden-near",
      label: "Compare a nearby ratio with the exact setting",
    },
    { key: "golden-blue", label: "Inspect the golden gnomon ABD" },
  ],
  pentagon: [
    {
      key: "pentagon-triangle",
      label: "Reveal the golden triangle in the pentagon",
    },
    { key: "pentagon-star", label: "Reveal the diagonal star" },
    {
      key: "pentagon-rotate",
      label: "Rotate the pentagon and compare its relationships",
    },
  ],
  solids: [
    { key: "solid-all", label: "Inspect all five Platonic solids" },
    { key: "net-flat", label: "Inspect the flat cube net" },
    { key: "net-closed", label: "Close the net into a cube" },
  ],
  five: [
    { key: "corner-flat", label: "Inspect a 360° flat face meeting" },
    { key: "corner-possible", label: "Inspect a corner with angular room" },
    { key: "corner-excess", label: "Inspect a face-angle sum above 360°" },
  ],
};

export type ChapterEvidence = {
  guide: boolean;
  observations: string[];
  reflection: string;
};
export type AnswerEvidence = {
  questionId: string;
  choice: number;
  hinted: boolean;
  index: number;
  round: number;
};
export type JourneyState = {
  version: 2;
  visits: ChapterId[];
  terms: string[];
  chapters: Record<AssessedChapter, ChapterEvidence>;
  answers: AnswerEvidence[];
  transferRound: number;
  turn: number;
};
export type JourneyEvent =
  | { type: "visit"; chapter: ChapterId }
  | { type: "observe"; chapter: ChapterId; key: string }
  | { type: "guide"; chapter: ChapterId }
  | { type: "reflect"; chapter: ChapterId; text: string }
  | {
      type: "answer";
      questionId: string;
      choice: number;
      hinted: boolean;
      round?: number;
    }
  | { type: "term"; term: string }
  | { type: "turn" }
  | { type: "transfer-round" };

export const MIN_REFLECTION_LENGTH = 20;
export const MAX_REFLECTION_LENGTH = 4000;
const MAX_ANSWERS = 10000;
const isObject = (raw: unknown): raw is Record<string, unknown> =>
  raw !== null && typeof raw === "object" && !Array.isArray(raw);
export const isChapterId = (id: unknown): id is ChapterId =>
  typeof id === "string" && chapters.some(chapter => chapter.id === id);
export const isAssessedChapter = (id: unknown): id is AssessedChapter =>
  typeof id === "string" &&
  (ASSESSED_CHAPTERS as readonly string[]).includes(id);
const isIndex = (n: unknown): n is number =>
  typeof n === "number" && Number.isSafeInteger(n) && n >= 0;

export function freshJourney(): JourneyState {
  return {
    version: 2,
    visits: ["letter"],
    terms: [],
    chapters: ASSESSED_CHAPTERS.reduce(
      (result, id) => {
        result[id] = { guide: false, observations: [], reflection: "" };
        return result;
      },
      {} as JourneyState["chapters"]
    ),
    answers: [],
    transferRound: 1,
    turn: 0,
  };
}

/** Indices count accepted scored answers only. UI turns and observation clicks do not advance them. */
export function questionProgress(state: JourneyState, id: string) {
  const question = getQuestion(id);
  const allAttempts = state.answers.filter(answer => answer.questionId === id);
  const attempts = allAttempts.filter(
    answer =>
      question?.chapter !== "return" || answer.round === state.transferRound
  );
  const lastIndex = allAttempts.at(-1)?.index ?? null;
  const needed = question?.core ? 2 : 1;
  const successes = attempts.filter(
    answer => !answer.hinted && answer.choice === question?.correct
  ).length;
  const intervening = lastIndex === null ? 3 : state.answers.length - lastIndex;
  const available =
    !!question &&
    (question.chapter === "return"
      ? baseMastery(state) &&
        attempts.length === 0 &&
        (lastIndex === null || intervening >= 3) &&
        !transferStatus(state).passed
      : lastIndex === null || intervening >= 3);
  return {
    questionId: id,
    credits: Math.min(needed, successes),
    needed,
    available,
    lastIndex,
    intervening,
    attempts: attempts.length,
  };
}

export function chapterStatus(state: JourneyState, id: ChapterId) {
  const assessed = isAssessedChapter(id);
  const evidence = assessed
    ? state.chapters[id]
    : { guide: false, observations: [], reflection: "" };
  const observations = assessed
    ? OBSERVATIONS[id].map(item => ({
        ...item,
        done: evidence.observations.includes(item.key),
      }))
    : [];
  const coreQuestions = questionsFor(id)
    .filter(question => question.core)
    .map(question => questionProgress(state, question.id));
  const observationCount = observations.filter(item => item.done).length;
  const reflectionReady =
    evidence.reflection.trim().length >= MIN_REFLECTION_LENGTH;
  const retainedCount = coreQuestions.filter(
    question => question.credits === 2
  ).length;
  const retrievalCredits = coreQuestions.reduce(
    (sum, question) => sum + question.credits,
    0
  );
  const mastered =
    assessed &&
    evidence.guide &&
    observationCount === 3 &&
    reflectionReady &&
    coreQuestions.length === 3 &&
    retainedCount === 3;
  const visited = state.visits.includes(id);
  const phase: "unvisited" | "exploring" | "practicing" | "mastered" = mastered
    ? "mastered"
    : !visited
      ? "unvisited"
      : evidence.guide && observationCount === 3 && reflectionReady
        ? "practicing"
        : "exploring";
  return {
    id,
    visited,
    guide: evidence.guide,
    observations,
    observationCount,
    reflection: evidence.reflection,
    reflectionReady,
    coreQuestions,
    retainedCount,
    retrievalCredits,
    mastered,
    phase,
  };
}

/** Kept independent of final transfer selectors to avoid recursive eligibility. */
export function baseMastery(state: JourneyState): boolean {
  return ASSESSED_CHAPTERS.every(id => {
    const evidence = state.chapters[id];
    if (
      !evidence.guide ||
      evidence.reflection.trim().length < MIN_REFLECTION_LENGTH ||
      !OBSERVATIONS[id].every(item => evidence.observations.includes(item.key))
    )
      return false;
    return questionsFor(id)
      .filter(question => question.core)
      .every(
        question =>
          state.answers.filter(
            answer =>
              answer.round === 0 &&
              answer.questionId === question.id &&
              !answer.hinted &&
              answer.choice === question.correct
          ).length >= 2
      );
  });
}

export function transferStatus(state: JourneyState) {
  const answers = state.answers.filter(
    answer =>
      answer.round === state.transferRound &&
      getQuestion(answer.questionId)?.chapter === "return"
  );
  const correct = answers.filter(
    answer =>
      !answer.hinted &&
      getQuestion(answer.questionId)?.correct === answer.choice
  );
  const domains = new Set(
    correct.map(answer => getQuestion(answer.questionId)!.domain)
  ).size;
  const complete = answers.length === TRANSFER_QUESTIONS.length;
  const passed = complete && correct.length >= 6 && domains >= 5;
  return {
    round: state.transferRound,
    answered: answers.length,
    correct: correct.length,
    domains,
    complete,
    passed,
    remaining: TRANSFER_QUESTIONS.length - answers.length,
  };
}

export function eligibility(state: JourneyState) {
  const masteredChapters = ASSESSED_CHAPTERS.filter(
    id => chapterStatus(state, id).mastered
  ).length;
  const foundationsReady = masteredChapters === ASSESSED_CHAPTERS.length;
  const transfer = transferStatus(state);
  return {
    foundationsReady,
    transferReady: foundationsReady,
    eligible: foundationsReady && transfer.passed,
    masteredChapters,
    totalChapters: ASSESSED_CHAPTERS.length,
    transferCorrect: transfer.correct,
    transferDomains: transfer.domains,
  };
}

/** Candidate sorting acts on a fresh array, never on choice indices or saved answer order. */
export function nextQuestion(
  state: JourneyState,
  chapter?: ChapterId
): Challenge | null {
  if (chapter === "letter") return null;
  if (chapter === "return") {
    if (!baseMastery(state) || transferStatus(state).passed) return null;
    return (
      TRANSFER_QUESTIONS.find(
        question => questionProgress(state, question.id).available
      ) ?? null
    );
  }
  const pool = chapter ? questionsFor(chapter) : CHAPTER_QUESTIONS;
  const available = pool.filter(
    question => questionProgress(state, question.id).available
  );
  const unfinished = available.filter(
    question =>
      question.core && questionProgress(state, question.id).credits < 2
  );
  const candidates = unfinished.length ? unfinished : available;
  if (!candidates.length) return null;
  const scored = candidates.map((question, order) => ({
    question,
    order,
    progress: questionProgress(state, question.id),
  }));
  scored.sort(
    (a, b) =>
      a.progress.credits - b.progress.credits ||
      (a.progress.lastIndex ?? -1) - (b.progress.lastIndex ?? -1) ||
      a.order - b.order
  );
  const minimum = scored[0].progress.credits;
  const leastCredited = scored.filter(
    item => item.progress.credits === minimum
  );
  return leastCredited[state.turn % leastCredited.length].question;
}

export type Mission = {
  chapter: ChapterId;
  kind:
    | "visit"
    | "guide"
    | "observe"
    | "reflect"
    | "retrieve"
    | "transfer"
    | "complete";
  label: string;
  questionId?: string;
};
export function nextMission(state: JourneyState): Mission {
  for (const id of ASSESSED_CHAPTERS) {
    const status = chapterStatus(state, id);
    if (status.mastered) continue;
    if (!status.visited)
      return { chapter: id, kind: "visit", label: "We enter the next chapter" };
    if (!status.guide)
      return {
        chapter: id,
        kind: "guide",
        label: "We read and acknowledge the guidance",
      };
    if (status.observationCount < 3)
      return {
        chapter: id,
        kind: "observe",
        label: "We complete the three experiments",
      };
    if (!status.reflectionReady)
      return {
        chapter: id,
        kind: "reflect",
        label: "We record the relationship in our own words",
      };
    const question = nextQuestion(state, id) ?? nextQuestion(state);
    return {
      chapter: question?.chapter ?? id,
      kind: "retrieve",
      label: "We retrieve a relationship with space between returns",
      questionId: question?.id,
    };
  }
  if (!eligibility(state).eligible)
    return {
      chapter: "return",
      kind: "transfer",
      label: "We carry the relationships into new settings",
      questionId: nextQuestion(state, "return")?.id,
    };
  return {
    chapter: "return",
    kind: "complete",
    label: "We have earned the return through evidence",
  };
}

/** Local recognition: unique unhinted practice plus capped retention, not a credential. */
export function practicePoints(state: JourneyState): number {
  const unique = new Set(
    state.answers
      .filter(
        answer =>
          !answer.hinted &&
          getQuestion(answer.questionId)?.correct === answer.choice
      )
      .map(answer => answer.questionId)
  ).size;
  const retention = CHAPTER_QUESTIONS.filter(question => question.core).reduce(
    (sum, question) => sum + questionProgress(state, question.id).credits,
    0
  );
  const observations = ASSESSED_CHAPTERS.reduce(
    (sum, id) => sum + state.chapters[id].observations.length,
    0
  );
  const guides = ASSESSED_CHAPTERS.filter(
    id => state.chapters[id].guide
  ).length;
  const reflections = ASSESSED_CHAPTERS.filter(
    id => state.chapters[id].reflection.trim().length >= MIN_REFLECTION_LENGTH
  ).length;
  return (
    unique * 5 +
    retention * 10 +
    observations * 2 +
    guides * 3 +
    reflections * 5
  );
}

export function reduceJourney(
  state: JourneyState,
  event: JourneyEvent
): JourneyState {
  if (!isObject(event)) return state;
  if (event.type === "term") {
    if (
      typeof event.term !== "string" ||
      !Object.prototype.hasOwnProperty.call(glossary, event.term) ||
      state.terms.includes(event.term)
    )
      return state;
    return { ...state, terms: [...state.terms, event.term] };
  }
  if (event.type === "turn")
    return { ...state, turn: (state.turn + 1) % 1000000 };
  if (event.type === "transfer-round") {
    const transfer = transferStatus(state);
    return baseMastery(state) && transfer.complete && !transfer.passed
      ? { ...state, transferRound: state.transferRound + 1, turn: 0 }
      : state;
  }
  if (event.type === "answer") {
    if (
      typeof event.questionId !== "string" ||
      !isIndex(event.choice) ||
      event.choice > 2 ||
      typeof event.hinted !== "boolean" ||
      state.answers.length >= MAX_ANSWERS
    )
      return state;
    const question = getQuestion(event.questionId);
    if (!question) return state;
    const round = question.chapter === "return" ? state.transferRound : 0;
    if (event.round !== undefined && event.round !== round) return state;
    if (!questionProgress(state, question.id).available) return state;
    const answer: AnswerEvidence = {
      questionId: question.id,
      choice: event.choice,
      hinted: event.hinted,
      index: state.answers.length + 1,
      round,
    };
    return { ...state, answers: [...state.answers, answer] };
  }
  if (!isChapterId(event.chapter)) return state;
  if (event.type === "visit")
    return state.visits.includes(event.chapter)
      ? state
      : { ...state, visits: [...state.visits, event.chapter] };
  if (!isAssessedChapter(event.chapter)) return state;
  const chapter = event.chapter;
  const evidence = state.chapters[chapter];
  let updated: ChapterEvidence;
  if (event.type === "guide") {
    if (evidence.guide) return state;
    updated = { ...evidence, guide: true };
  } else if (event.type === "observe") {
    if (
      typeof event.key !== "string" ||
      !OBSERVATIONS[chapter].some(item => item.key === event.key) ||
      evidence.observations.includes(event.key)
    )
      return state;
    updated = {
      ...evidence,
      observations: [...evidence.observations, event.key],
    };
  } else if (event.type === "reflect") {
    if (
      typeof event.text !== "string" ||
      event.text.length > MAX_REFLECTION_LENGTH
    )
      return state;
    const reflection = event.text.trim();
    if (reflection === evidence.reflection) return state;
    updated = { ...evidence, reflection };
  } else return state;
  return { ...state, chapters: { ...state.chapters, [chapter]: updated } };
}

/** Rebuild valid evidence in original order. Correctness, points, counters, mastery,
 * and unlocked flags are never imported. Client-local evidence is not secure anti-cheat.
 * Invalid records are ignored and the rest are renumbered in order, so a retired
 * question no longer discards everything after it. Spacing is still enforced: an
 * answer that relied on the retired one for its three-answer gap is left out.
 */
export function normalizeJourney(raw: unknown): JourneyState {
  let state = freshJourney();
  if (!isObject(raw)) return state;
  if (raw.version === 2 && isObject(raw.state)) raw = raw.state;
  if (!isObject(raw)) return state;
  if (raw.version !== 2) {
    // Legacy saves carried visits and caller-marked completion. Only visits survive.
    if (raw.version === undefined || raw.version === 1) {
      if (Array.isArray(raw.visited))
        for (const id of raw.visited)
          if (isChapterId(id))
            state = reduceJourney(state, { type: "visit", chapter: id });
    }
    return state;
  }
  if (Array.isArray(raw.terms))
    for (const term of raw.terms)
      if (typeof term === "string")
        state = reduceJourney(state, { type: "term", term });
  if (Array.isArray(raw.visits))
    for (const id of raw.visits)
      if (isChapterId(id))
        state = reduceJourney(state, { type: "visit", chapter: id });
  if (isObject(raw.chapters))
    for (const id of ASSESSED_CHAPTERS) {
      const evidence = raw.chapters[id];
      if (!isObject(evidence)) continue;
      if (evidence.guide === true)
        state = reduceJourney(state, { type: "guide", chapter: id });
      if (Array.isArray(evidence.observations))
        for (const key of evidence.observations)
          if (typeof key === "string")
            state = reduceJourney(state, { type: "observe", chapter: id, key });
      if (typeof evidence.reflection === "string")
        state = reduceJourney(state, {
          type: "reflect",
          chapter: id,
          text: evidence.reflection,
        });
    }
  let lastIndex = 0;
  if (Array.isArray(raw.answers))
    for (const record of raw.answers.slice(0, MAX_ANSWERS)) {
      if (
        !isObject(record) ||
        typeof record.questionId !== "string" ||
        !isIndex(record.index) ||
        record.index <= lastIndex ||
        !isIndex(record.round) ||
        !isIndex(record.choice) ||
        record.choice > 2 ||
        typeof record.hinted !== "boolean"
      )
        continue;
      const question = getQuestion(record.questionId);
      if (!question || (question.chapter !== "return" && record.round !== 0))
        continue;
      lastIndex = record.index;
      // A new positive round must follow a complete, failed preceding round.
      if (
        question.chapter === "return" &&
        record.round === state.transferRound + 1
      )
        state = reduceJourney(state, { type: "transfer-round" });
      state = reduceJourney(state, {
        type: "answer",
        questionId: record.questionId,
        choice: record.choice,
        hinted: record.hinted,
        round: record.round,
      });
    }
  if (
    isIndex(raw.transferRound) &&
    raw.transferRound === state.transferRound + 1
  )
    state = reduceJourney(state, { type: "transfer-round" });
  if (isIndex(raw.turn) && raw.turn < 1000000)
    state = { ...state, turn: raw.turn };
  return state;
}
