import { describe, expect, it } from "vitest";
import {
  CHALLENGE_BANK,
  CHAPTER_QUESTIONS,
  CHALLENGE_SOURCES,
  TRANSFER_QUESTIONS,
  getQuestion,
  questionsFor,
  type Challenge,
} from "./challengeBank";
import {
  ASSESSED_CHAPTERS,
  OBSERVATIONS,
  baseMastery,
  chapterStatus,
  eligibility,
  freshJourney,
  nextMission,
  nextQuestion,
  normalizeJourney,
  practicePoints,
  questionProgress,
  reduceJourney,
  transferStatus,
  type JourneyEvent,
  type JourneyState,
} from "./journeyEngine";
import {
  PHI,
  balanceProjection,
  classifyTriangle,
  hingeEndpoint,
  splitTriangle,
  type Triple,
} from "./geometry";

function answer(
  state: JourneyState,
  question: Challenge | string,
  options: { wrong?: boolean; hinted?: boolean; round?: number } = {}
) {
  const q = typeof question === "string" ? getQuestion(question)! : question;
  return reduceJourney(state, {
    type: "answer",
    questionId: q.id,
    choice: options.wrong ? (q.correct + 1) % 3 : q.correct,
    hinted: options.hinted ?? false,
    ...(options.round === undefined ? {} : { round: options.round }),
  });
}
function addNonRetrievalEvidence(state: JourneyState): JourneyState {
  for (const chapter of ASSESSED_CHAPTERS) {
    state = reduceJourney(state, { type: "visit", chapter });
    state = reduceJourney(state, { type: "guide", chapter });
    for (const { key } of OBSERVATIONS[chapter])
      state = reduceJourney(state, { type: "observe", chapter, key });
    state = reduceJourney(state, {
      type: "reflect",
      chapter,
      text: "We observed a relationship and checked what stayed unchanged.",
    });
  }
  return state;
}
function earnRetrieval(state: JourneyState): JourneyState {
  const core = CHAPTER_QUESTIONS.filter(q => q.core);
  for (let pass = 0; pass < 2; pass++)
    for (const q of core) state = answer(state, q);
  return state;
}
function foundations(): JourneyState {
  return earnRetrieval(addNonRetrievalEvidence(freshJourney()));
}

describe("mastery evidence engine", () => {
  it("starts with only the invitation visit and no earned unlocks", () => {
    const state = freshJourney();
    expect(state.visits).toEqual(["letter"]);
    expect(eligibility(state).eligible).toBe(false);
    expect(practicePoints(state)).toBe(0);
    expect(nextMission(state).chapter).toBe("joints");
    expect(nextQuestion(state, "letter")).toBeNull();
    expect(nextQuestion(state, "return")).toBeNull();
  });

  it("derives correctness from the bank and ignores caller correctness flags", () => {
    const q = getQuestion("joints-hinge")!;
    const event = {
      type: "answer",
      questionId: q.id,
      choice: (q.correct + 1) % 3,
      hinted: false,
      correct: true,
    } as JourneyEvent;
    const state = reduceJourney(freshJourney(), event);
    expect(state.answers).toHaveLength(1);
    expect(questionProgress(state, q.id).credits).toBe(0);
    expect(practicePoints(state)).toBe(0);
  });

  it("hinted correct answers teach but do not earn retention or practice-answer points", () => {
    const state = answer(freshJourney(), "joints-hinge", { hinted: true });
    expect(state.answers).toHaveLength(1);
    expect(questionProgress(state, "joints-hinge").credits).toBe(0);
    expect(practicePoints(state)).toBe(0);
  });

  it("requires exactly three intervening scored answers, rather than turns or visits", () => {
    let state = answer(freshJourney(), "joints-hinge");
    const first = state;
    expect(answer(state, "joints-hinge")).toBe(state);
    for (let i = 0; i < 30; i++) state = reduceJourney(state, { type: "turn" });
    state = reduceJourney(state, { type: "visit", chapter: "golden" });
    expect(answer(state, "joints-hinge")).toBe(state);
    state = answer(state, "names-inclusive", { wrong: true });
    state = answer(state, "split-similar", { hinted: true });
    expect(answer(state, "joints-hinge")).toBe(state);
    state = answer(state, "golden-equality");
    state = answer(state, "joints-hinge");
    expect(state.answers).toHaveLength(5);
    expect(state.answers.at(-1)?.index).toBe(5);
    expect(questionProgress(state, "joints-hinge").credits).toBe(2);
    expect(first.answers).toHaveLength(1);
  });

  it("wrong and hinted attempts establish a retry cooldown and duplicate clicks cannot pump spacing", () => {
    let state = answer(freshJourney(), "joints-hinge", { wrong: true });
    expect(answer(state, "joints-hinge")).toBe(state);
    state = answer(state, "joints-brace");
    for (let i = 0; i < 12; i++)
      expect(answer(state, "joints-brace")).toBe(state);
    expect(questionProgress(state, "joints-hinge").intervening).toBe(1);
    state = answer(state, "joints-balance");
    state = answer(state, "joints-angle", { hinted: true });
    state = answer(state, "joints-hinge");
    expect(questionProgress(state, "joints-hinge").credits).toBe(1);
    expect(state.answers).toHaveLength(5);
  });

  it("caps earned credits and preserves retained evidence during later errors", () => {
    let state = foundations();
    const before = practicePoints(state);
    state = answer(state, "joints-hinge");
    expect(questionProgress(state, "joints-hinge").credits).toBe(2);
    expect(practicePoints(state)).toBe(before);
    state = answer(state, "names-inclusive");
    state = answer(state, "split-similar");
    state = answer(state, "golden-equality");
    state = answer(state, "joints-hinge", { wrong: true });
    expect(chapterStatus(state, "joints").mastered).toBe(true);
    expect(practicePoints(state)).toBe(before);
  });

  it("requires guidance, every exact observation, reflection, and all three retained questions", () => {
    let state = earnRetrieval(freshJourney());
    expect(baseMastery(state)).toBe(false);
    for (const chapter of ASSESSED_CHAPTERS) {
      state = reduceJourney(state, { type: "guide", chapter });
      for (const { key } of OBSERVATIONS[chapter].slice(0, 2))
        state = reduceJourney(state, { type: "observe", chapter, key });
      state = reduceJourney(state, {
        type: "reflect",
        chapter,
        text: "   Short thought   ",
      });
      expect(chapterStatus(state, chapter).mastered).toBe(false);
    }
    expect(eligibility(state).transferReady).toBe(false);
    state = addNonRetrievalEvidence(state);
    expect(baseMastery(state)).toBe(true);
    expect(state.answers).toHaveLength(42);
    expect(eligibility(state).masteredChapters).toBe(7);
    expect(eligibility(state).transferReady).toBe(true);
    expect(eligibility(state).eligible).toBe(false);
    for (const chapter of ASSESSED_CHAPTERS) {
      expect(chapterStatus(state, chapter).coreQuestions).toHaveLength(3);
      expect(chapterStatus(state, chapter).retrievalCredits).toBe(6);
    }
  });

  it("does not substitute optional questions or a single success for any retained core question", () => {
    let state = addNonRetrievalEvidence(freshJourney());
    for (const q of CHAPTER_QUESTIONS) state = answer(state, q);
    expect(baseMastery(state)).toBe(false);
    for (const chapter of ASSESSED_CHAPTERS)
      expect(chapterStatus(state, chapter).retrievalCredits).toBe(3);
    expect(CHAPTER_QUESTIONS.filter(q => q.core)).toHaveLength(21);
  });

  it("keeps observation evidence exact, unique, and chapter-specific", () => {
    let state = freshJourney();
    expect(
      reduceJourney(state, {
        type: "observe",
        chapter: "joints",
        key: "inspect-green",
      })
    ).toBe(state);
    expect(
      reduceJourney(state, {
        type: "observe",
        chapter: "return",
        key: "hinge-change",
      })
    ).toBe(state);
    state = reduceJourney(state, {
      type: "observe",
      chapter: "joints",
      key: "hinge-change",
    });
    expect(
      reduceJourney(state, {
        type: "observe",
        chapter: "joints",
        key: "hinge-change",
      })
    ).toBe(state);
    expect(chapterStatus(state, "joints").observationCount).toBe(1);
    expect(
      reduceJourney(state, {
        type: "visit",
        chapter: "elsewhere",
      } as unknown as JourneyEvent)
    ).toBe(state);
  });

  it("trims self-reported reflection and enforces type and length boundaries", () => {
    let state = freshJourney();
    const twenty = "We compare the sides";
    expect(twenty).toHaveLength(20);
    state = reduceJourney(state, {
      type: "reflect",
      chapter: "joints",
      text: `   ${twenty}   `,
    });
    expect(chapterStatus(state, "joints").reflection).toBe(twenty);
    expect(chapterStatus(state, "joints").reflectionReady).toBe(true);
    expect(
      reduceJourney(state, {
        type: "reflect",
        chapter: "joints",
        text: "x".repeat(4001),
      })
    ).toBe(state);
    expect(
      reduceJourney(state, {
        type: "reflect",
        chapter: "joints",
        text: 123,
      } as unknown as JourneyEvent)
    ).toBe(state);
  });

  it("adapts toward fewer credits while giving cooling questions room", () => {
    let state = freshJourney();
    const q = nextQuestion(state, "joints")!;
    expect(q.core).toBe(true);
    state = answer(state, q);
    const next = nextQuestion(state, "joints")!;
    expect(next.id).not.toBe(q.id);
    expect(questionProgress(state, next.id).credits).toBe(0);
    const before = state.answers.length;
    state = reduceJourney(state, { type: "turn" });
    expect(state.answers).toHaveLength(before);
    expect(questionProgress(state, q.id).available).toBe(false);
  });

  it("keeps every chapter answerable through optional interleaving until mastery", () => {
    let state = addNonRetrievalEvidence(freshJourney());
    for (const chapter of ASSESSED_CHAPTERS) {
      let count = 0;
      while (!chapterStatus(state, chapter).mastered && count < 20) {
        const q = nextQuestion(state, chapter);
        expect(q).not.toBeNull();
        const after = answer(state, q!);
        expect(after.answers.length).toBe(state.answers.length + 1);
        state = reduceJourney(after, { type: "turn" });
        count++;
      }
      expect(chapterStatus(state, chapter).mastered).toBe(true);
    }
    expect(baseMastery(state)).toBe(true);
    expect(nextMission(state).kind).toBe("transfer");
  });

  it("tracks unique exact glossary reads without changing points, spacing, or eligibility", () => {
    let state = freshJourney();
    state = reduceJourney(state, { type: "term", term: "triangle" });
    expect(state.terms).toEqual(["triangle"]);
    expect(reduceJourney(state, { type: "term", term: "triangle" })).toBe(
      state
    );
    expect(reduceJourney(state, { type: "term", term: "constructor" })).toBe(
      state
    );
    expect(reduceJourney(state, { type: "term", term: "unknown" })).toBe(state);
    expect(state.answers).toHaveLength(0);
    expect(practicePoints(state)).toBe(0);
    expect(eligibility(state).eligible).toBe(false);
    expect(
      normalizeJourney({
        ...state,
        terms: ["triangle", "triangle", "unknown", false],
      }).terms
    ).toEqual(["triangle"]);
    expect(
      normalizeJourney({ visited: ["joints"], terms: ["triangle"] }).terms
    ).toEqual([]);
  });
});

describe("final transfer", () => {
  it("ignores final answers before all foundations are mastered", () => {
    const state = freshJourney();
    expect(answer(state, TRANSFER_QUESTIONS[0])).toBe(state);
    expect(reduceJourney(state, { type: "transfer-round" })).toBe(state);
  });

  it("requires all eight distinct responses and at least six unhinted correct across five domains", () => {
    let state = foundations();
    for (const q of TRANSFER_QUESTIONS.slice(0, 6)) state = answer(state, q);
    expect(transferStatus(state).correct).toBe(6);
    expect(eligibility(state).eligible).toBe(false);
    expect(answer(state, TRANSFER_QUESTIONS[0])).toBe(state);
    for (const q of TRANSFER_QUESTIONS.slice(6))
      state = answer(state, q, { wrong: true });
    expect(transferStatus(state)).toMatchObject({
      complete: true,
      passed: true,
      correct: 6,
      domains: 6,
    });
    expect(eligibility(state).eligible).toBe(true);
    expect(nextMission(state).kind).toBe("complete");
    expect(nextQuestion(state, "return")).toBeNull();
    expect(reduceJourney(state, { type: "transfer-round" })).toBe(state);
    expect(normalizeJourney(JSON.parse(JSON.stringify(state)))).toEqual(state);
  });

  it("retains earlier foundations, rejects stale rounds, and allows a deliberate new failed-round attempt", () => {
    let state = foundations();
    expect(answer(state, TRANSFER_QUESTIONS[0], { round: 0 })).toBe(state);
    expect(answer(state, "joints-hinge", { round: 1 })).toBe(state);
    for (let i = 0; i < TRANSFER_QUESTIONS.length; i++)
      state = answer(state, TRANSFER_QUESTIONS[i], { hinted: i >= 5 });
    expect(transferStatus(state)).toMatchObject({
      complete: true,
      passed: false,
      correct: 5,
    });
    const points = practicePoints(state);
    state = reduceJourney(state, { type: "transfer-round" });
    expect(transferStatus(state)).toMatchObject({ round: 2, answered: 0 });
    expect(baseMastery(state)).toBe(true);
    expect(answer(state, TRANSFER_QUESTIONS[0], { round: 1 })).toBe(state);
    for (const q of TRANSFER_QUESTIONS) state = answer(state, q, { round: 2 });
    expect(eligibility(state).eligible).toBe(true);
    expect(practicePoints(state)).toBe(points + 15); // only three newly unhinted unique transfer questions
    expect(normalizeJourney(JSON.parse(JSON.stringify(state)))).toEqual(state);
  });

  it("requires three other scored answers before repeating a transfer question across rounds", () => {
    let state = foundations();
    for (const q of TRANSFER_QUESTIONS)
      state = answer(state, q, { wrong: true });
    const last = TRANSFER_QUESTIONS.at(-1)!;
    state = reduceJourney(state, { type: "transfer-round" });
    expect(answer(state, last)).toBe(state);
    state = answer(state, TRANSFER_QUESTIONS[0]);
    state = answer(state, TRANSFER_QUESTIONS[1]);
    expect(answer(state, last)).toBe(state);
    state = answer(state, TRANSFER_QUESTIONS[2]);
    state = answer(state, last);
    expect(transferStatus(state).correct).toBe(4);
    expect(normalizeJourney(state)).toEqual(state);
  });

  it("cannot create transfer success through repeats or arbitrary round fields", () => {
    let state = foundations();
    state = answer(state, TRANSFER_QUESTIONS[0]);
    for (let i = 0; i < 20; i++) {
      state = reduceJourney(state, { type: "turn" });
      expect(answer(state, TRANSFER_QUESTIONS[0])).toBe(state);
    }
    expect(transferStatus(state).correct).toBe(1);
    const raw = JSON.parse(JSON.stringify(state));
    raw.transferRound = 999;
    raw.answers.push({
      questionId: TRANSFER_QUESTIONS[1].id,
      choice: TRANSFER_QUESTIONS[1].correct,
      hinted: false,
      index: 44,
      round: 999,
    });
    const normalized = normalizeJourney(raw);
    expect(normalized.transferRound).toBe(1);
    expect(transferStatus(normalized).correct).toBe(1);
  });
});

describe("normalization and migration", () => {
  it("handles corrupt values without throwing or accepting arbitrary unlock flags", () => {
    for (const raw of [
      null,
      false,
      42,
      "garbage",
      [],
      { version: 3 },
      { unlocked: true, mastered: true, correct: true },
      {
        version: 2,
        chapters: {
          joints: {
            guide: "true",
            observations: ["fake", 42],
            reflection: true,
          },
        },
        answers: true,
      },
    ]) {
      const state = normalizeJourney(raw);
      expect(eligibility(state).eligible).toBe(false);
      expect(state.answers).toEqual([]);
    }
  });

  it("migrates only validated legacy visits, never legacy completion or mastery answers", () => {
    const state = normalizeJourney({
      chapter: "golden",
      visited: ["letter", "joints", "joints", "golden", "unknown"],
      completed: [...ASSESSED_CHAPTERS],
      answers: [{ correct: true }],
      history: ["five"],
    });
    expect(state.visits).toEqual(["letter", "joints", "golden"]);
    expect(state.answers).toEqual([]);
    expect(chapterStatus(state, "joints").guide).toBe(false);
    expect(eligibility(state).masteredChapters).toBe(0);
    expect(
      normalizeJourney({ version: 1, visited: ["five"], mastered: true }).visits
    ).toEqual(["letter", "five"]);
  });

  it("keeps the answers that follow a retired question", () => {
    const order = CHAPTER_QUESTIONS.filter(q => q.core).slice(0, 8);
    let state = freshJourney();
    for (const question of order) state = answer(state, question);
    const raw = JSON.parse(JSON.stringify(state));
    raw.answers[2].questionId = "retired-question";
    const loaded = normalizeJourney(raw);
    expect(loaded.answers.map(a => a.questionId)).toEqual(
      order.filter((_, i) => i !== 2).map(q => q.id)
    );
    expect(loaded.answers.map(a => a.index)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("strictly rejects wrong choices, unknown questions, nonboolean hints, gaps, and wrong rounds", () => {
    const raw = freshJourney();
    raw.answers = [
      { questionId: "unknown", choice: 0, hinted: false, index: 1, round: 0 },
      {
        questionId: "joints-hinge",
        choice: 9,
        hinted: false,
        index: 1,
        round: 0,
      },
      {
        questionId: "joints-hinge",
        choice: 1,
        hinted: "false",
        index: 1,
        round: 0,
      } as unknown as JourneyState["answers"][number],
      {
        questionId: "joints-hinge",
        choice: 1,
        hinted: false,
        index: 1,
        round: 4,
      },
      {
        questionId: "joints-hinge",
        choice: 1,
        hinted: false,
        index: 50,
        round: 0,
      },
      {
        questionId: "joints-hinge",
        choice: 1,
        hinted: false,
        index: 1,
        round: 0,
      },
      {
        questionId: "joints-hinge",
        choice: 1,
        hinted: false,
        index: 2,
        round: 0,
      },
    ];
    const state = normalizeJourney(raw);
    expect(state.answers).toHaveLength(1);
    expect(questionProgress(state, "joints-hinge").credits).toBe(1);
    for (const choice of [-1, 1.2, NaN, Infinity])
      expect(
        reduceJourney(state, {
          type: "answer",
          questionId: "joints-brace",
          choice,
          hinted: false,
        })
      ).toBe(state);
  });

  it("rederives all evidence and is idempotent without sorting answer history", () => {
    let state = foundations();
    state = answer(state, "joints-angle", { hinted: true });
    state = reduceJourney(state, { type: "turn" });
    const raw = JSON.parse(JSON.stringify(state));
    raw.unlocked = true;
    raw.mastered = true;
    raw.points = 1000000;
    raw.chapters.joints.observations.push("hinge-change", "fake-observation");
    raw.answers.forEach((record: Record<string, unknown>) => {
      record.correct = false;
      record.credits = 100;
    });
    const normalized = normalizeJourney(raw);
    expect(normalized.answers).toEqual(state.answers);
    expect(normalized).toEqual(state);
    expect(normalizeJourney(normalized)).toEqual(normalized);
    expect(normalizeJourney({ version: 2, state })).toEqual(state);
    expect(eligibility(normalized).eligible).toBe(false);
  });

  it("handles many valid wrong/hinted/unhinted events and round trips their order", () => {
    let state = freshJourney();
    for (let i = 0; i < 160; i++)
      state = answer(state, CHAPTER_QUESTIONS[i % CHAPTER_QUESTIONS.length], {
        wrong: i % 5 === 0,
        hinted: i % 7 === 0,
      });
    expect(state.answers).toHaveLength(160);
    expect(normalizeJourney(state)).toEqual(state);
    state.answers.forEach((record, index) => {
      expect(record.index).toBe(index + 1);
      const prior = state.answers
        .slice(0, index)
        .filter(other => other.questionId === record.questionId)
        .at(-1);
      if (prior) expect(record.index - prior.index).toBeGreaterThanOrEqual(4);
    });
  });
});

describe("challenge bank correctness and coverage", () => {
  it("contains 28 chapter questions, 21 core questions, and eight distinct transfer questions spanning seven domains", () => {
    expect(CHAPTER_QUESTIONS).toHaveLength(28);
    expect(CHAPTER_QUESTIONS.filter(q => q.core)).toHaveLength(21);
    expect(TRANSFER_QUESTIONS).toHaveLength(8);
    expect(new Set(TRANSFER_QUESTIONS.map(q => q.domain)).size).toBe(7);
    expect(new Set(CHALLENGE_BANK.map(q => q.id)).size).toBe(36);
    for (const chapter of ASSESSED_CHAPTERS) {
      expect(questionsFor(chapter)).toHaveLength(4);
      expect(questionsFor(chapter).filter(q => q.core)).toHaveLength(3);
      expect(OBSERVATIONS[chapter]).toHaveLength(3);
    }
    for (const q of CHALLENGE_BANK) {
      expect(q.choices).toHaveLength(3);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(3);
      expect(q.rationale.length).toBeGreaterThan(40);
      expect(q.hint.length).toBeGreaterThan(15);
      expect(q.source).toMatch(/^(https:\/\/|lesson:)/);
    }
  });

  it("agrees with the hinge, balance, inclusive naming, and local subdivision models", () => {
    const end = hingeEndpoint(73, 2);
    expect(Math.hypot(end.x, end.y)).toBeCloseTo(2, 12);
    expect(
      getQuestion("joints-hinge")?.choices[getQuestion("joints-hinge")!.correct]
    ).toBe("The forearm length");
    expect(balanceProjection(0.6, 0).status).toBe("inside");
    expect(balanceProjection(0.6, 0.7).status).toBe("outside");
    expect(classifyTriangle([1, 1, 1]).isIsosceles).toBe(true);
    expect(classifyTriangle([1, 1, Math.SQRT2]).angleClass).toBe("right");
    const split = splitTriangle(2);
    expect(split.blue.sideClass).toBe("scalene");
    [...split.blue.sides]
      .sort((a, b) => a - b)
      .forEach((side, index) =>
        expect(side).toBeCloseTo([1, 1.5, 2][index], 12)
      );
    expect(split.greenAreaRatio).toBeCloseTo(1 / 4, 12);
    expect(split.green.area + split.blue.area).toBeCloseTo(
      split.whole.area,
      12
    );
    const bySize = (sides: Triple) => [...sides].sort((a, b) => a - b);
    const whole = bySize(split.whole.sides),
      small = bySize(split.green.sides);
    small.forEach((side, index) =>
      expect(side / whole[index]).toBeCloseTo(1 / 2, 12)
    );
  });

  it("checks exact golden equalities, blue/green angle sets, and approximate precision", () => {
    expect(PHI - 1 / PHI).toBeCloseTo(1, 14);
    expect(1.618 - 1 / 1.618).not.toBe(1);
    const split = splitTriangle(PHI);
    expect(split.blue.sideClass).toBe("isosceles");
    expect(split.blue.angleClass).toBe("obtuse");
    expect([...split.blue.angles].sort((a, b) => a - b)[2]).toBeCloseTo(
      108,
      12
    );
    const green = [...split.green.angles].sort((a, b) => a - b);
    [36, 72, 72].forEach((angle, index) =>
      expect(green[index]).toBeCloseTo(angle, 12)
    );
    expect(
      getQuestion("golden-equality")!.choices[
        getQuestion("golden-equality")!.correct
      ]
    ).toContain("√5");
    expect(getQuestion("golden-equality")!.source).toBe(
      CHALLENGE_SOURCES.construction
    );
  });

  it("checks the pentagon ratio and all five admissible convex regular corner patterns", () => {
    const vertices = Array.from({ length: 5 }, (_, i) => ({
      x: Math.cos((2 * Math.PI * i) / 5),
      y: Math.sin((2 * Math.PI * i) / 5),
    }));
    const d = (i: number, j: number) =>
      Math.hypot(vertices[i].x - vertices[j].x, vertices[i].y - vertices[j].y);
    expect(d(0, 2) / d(0, 1)).toBeCloseTo(PHI, 12);
    const patterns: [number, number][] = [];
    for (let sides = 3; sides <= 20; sides++)
      for (let faces = 3; faces <= 8; faces++) {
        if (faces * (((sides - 2) * 180) / sides) < 360)
          patterns.push([sides, faces]);
      }
    expect(patterns).toEqual([
      [3, 3],
      [3, 4],
      [3, 5],
      [4, 3],
      [5, 3],
    ]);
    expect(8 - 12 + 6).toBe(2);
    expect(
      getQuestion("five-hexagons")!.choices[
        getQuestion("five-hexagons")!.correct
      ]
    ).toContain("lie flat");
  });
});
