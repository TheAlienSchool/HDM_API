import { useEffect, useId, useRef, useState } from "react";
import { chapters, type ChapterId } from "@/lib/learningContent";
import { getQuestion } from "@/lib/challengeBank";
import {
  ASSESSED_CHAPTERS,
  MIN_REFLECTION_LENGTH,
  MAX_REFLECTION_LENGTH,
  chapterStatus,
  eligibility,
  isAssessedChapter,
  nextMission,
  nextQuestion,
  practicePoints,
  questionProgress,
  reduceJourney,
  transferStatus,
  type JourneyEvent,
  type JourneyState,
} from "@/lib/journeyEngine";

export type MissionConsoleProps = {
  chapter: ChapterId;
  state: JourneyState;
  dispatch: (event: JourneyEvent) => void;
  onGo: (id: ChapterId) => void;
};
type Feedback = {
  questionId: string;
  choice: number;
  hinted: boolean;
  accepted: boolean;
  earned: number;
  index: number;
};

export default function MissionConsole(props: MissionConsoleProps) {
  return <ChapterMission key={props.chapter} {...props} />;
}

function ChapterMission({
  chapter,
  state,
  dispatch,
  onGo,
}: MissionConsoleProps) {
  const status = chapterStatus(state, chapter);
  const gate = eligibility(state);
  const transfer = transferStatus(state);
  const assessed = isAssessedChapter(chapter);
  const title = chapters.find(item => item.id === chapter)?.short ?? "Chapter";
  const [reflection, setReflection] = useState(status.reflection);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hinted, setHinted] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const feedbackHeading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const reflectionId = useId();
  const reflectionHelpId = useId();
  const questionLabelId = useId();
  const candidate = nextQuestion(state, chapter);
  const question = activeId ? (getQuestion(activeId) ?? candidate) : candidate;
  const progress = question ? questionProgress(state, question.id) : null;
  const mission = nextMission(state);

  useEffect(() => {
    if (focusNext.current) {
      questionHeading.current?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [question?.id, feedback]);
  useEffect(() => {
    // Answering disables the chosen option, so focus moves to the explanation.
    if (feedback) feedbackHeading.current?.focus();
  }, [feedback]);
  useEffect(() => {
    // A reset/import can replace the evidence while this station stays mounted.
    if (
      feedback?.accepted &&
      !state.answers.some(
        answer =>
          answer.index === feedback.index &&
          answer.questionId === feedback.questionId
      )
    ) {
      setFeedback(null);
      setActiveId(null);
      setHinted(false);
    }
  }, [state.answers, feedback]);
  useEffect(() => {
    setReflection(status.reflection);
  }, [status.reflection]);

  function answer(choice: number) {
    if (!question || feedback) return;
    const event: JourneyEvent = {
      type: "answer",
      questionId: question.id,
      choice,
      hinted,
      round: question.chapter === "return" ? state.transferRound : 0,
    };
    const after = reduceJourney(state, event);
    const beforeCredits = questionProgress(state, question.id).credits;
    const afterCredits = questionProgress(after, question.id).credits;
    setActiveId(question.id);
    setFeedback({
      questionId: question.id,
      choice,
      hinted,
      accepted: after !== state,
      earned: afterCredits - beforeCredits,
      index: after.answers.length,
    });
    dispatch(event);
  }
  function continuePractice() {
    focusNext.current = true;
    setFeedback(null);
    setActiveId(null);
    setHinted(false);
    dispatch({ type: "turn" });
  }
  function beginNewTransfer() {
    setFeedback(null);
    setActiveId(null);
    setHinted(false);
    focusNext.current = true;
    dispatch({ type: "transfer-round" });
  }

  if (chapter === "letter")
    return (
      <section
        className="mission-console"
        aria-labelledby="invitation-mission-title"
      >
        <div className="mission-header">
          <span className="eyebrow">
            Mission console · Evidence over arrival
          </span>
          <h2 id="invitation-mission-title">We begin by noticing.</h2>
        </div>
        <p>
          Each station gives us a relationship to investigate. We read,
          experiment, put the relationship into our own words, and retrieve it
          again with other ideas in between.
        </p>
        <p>
          The return is earned by understanding carried into new settings. The
          attachment has brought a triangle. We bring the attention.
        </p>
        <button
          type="button"
          className="primary-btn"
          onClick={() => onGo("joints")}
        >
          Enter the toy workshop
        </button>
      </section>
    );

  return (
    <section
      className="mission-console"
      aria-labelledby="mission-console-title"
    >
      <header className="mission-header">
        <span className="eyebrow">
          Mission console · {chapter === "return" ? "The return trial" : title}
        </span>
        <h2 id="mission-console-title">
          {chapter === "return"
            ? "We carry the pattern onward."
            : status.mastered
              ? "The relationship holds on return."
              : "We turn a discovery into understanding."}
        </h2>
        <p className="mono">
          {gate.masteredChapters} / 7 foundations mastered ·{" "}
          {practicePoints(state)} local practice points
        </p>
        <p>
          Practice points recognize learning inside this adventure. They are
          app-local credit, rather than accreditation.
        </p>
      </header>

      {assessed && (
        <>
          <ol className="mission-steps" aria-label="Evidence for this chapter">
            <li className={`mission-row ${status.guide ? "mission-done" : ""}`}>
              <span>
                <strong>01 · Guidance</strong>
                <br />
                We read the chapter explanation and chapter guidance.
              </span>
              <button
                type="button"
                className="small-btn"
                aria-pressed={status.guide}
                disabled={status.guide}
                onClick={() => dispatch({ type: "guide", chapter })}
              >
                {status.guide ? "Guidance acknowledged" : "Guidance read"}
              </button>
            </li>
            <li
              className={`mission-row ${status.observationCount === 3 ? "mission-done" : ""}`}
            >
              <div>
                <strong>
                  02 · Experiments · {status.observationCount} / 3
                </strong>
                <p>The lab records each action as we use its controls.</p>
                <ul aria-label="Required experiments">
                  {status.observations.map(item => (
                    <li
                      className={item.done ? "mission-done" : ""}
                      key={item.key}
                    >
                      <span className="mono">
                        {item.done ? "Recorded" : "To explore"}
                      </span>{" "}
                      · {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li
              className={`mission-row ${status.reflectionReady ? "mission-done" : ""}`}
            >
              <div className="reflection-box">
                <label htmlFor={reflectionId}>
                  <strong>03 · Our reflection</strong>
                </label>
                <p id={reflectionHelpId}>
                  We name what changed, what stayed the same, and the evidence
                  connecting them. At least 20 characters after trimming. This
                  is self-reported reflection, rather than semantic grading.
                </p>
                <textarea
                  id={reflectionId}
                  aria-describedby={reflectionHelpId}
                  rows={3}
                  maxLength={MAX_REFLECTION_LENGTH}
                  value={reflection}
                  onChange={event => setReflection(event.target.value)}
                  placeholder="We noticed this relationship because…"
                />
                <div className="mission-row">
                  <span className="mono">
                    {reflection.trim().length} / {MIN_REFLECTION_LENGTH}{" "}
                    characters minimum
                  </span>
                  <button
                    type="button"
                    className="small-btn"
                    disabled={
                      reflection.trim().length < MIN_REFLECTION_LENGTH ||
                      reflection.trim() === status.reflection
                    }
                    onClick={() =>
                      dispatch({ type: "reflect", chapter, text: reflection })
                    }
                  >
                    {status.reflectionReady &&
                    reflection.trim() === status.reflection
                      ? "Reflection saved"
                      : "Save our reflection"}
                  </button>
                </div>
              </div>
            </li>
            <li
              className={`mission-row ${status.retainedCount === 3 ? "mission-done" : ""}`}
            >
              <div>
                <strong>
                  04 · Spaced retrieval · {status.retrievalCredits} / 6 credits
                </strong>
                <p>
                  We answer each of three core questions correctly and
                  independently twice. Each return follows at least three other
                  scored answers. An independent answer comes before opening a
                  hint.
                </p>
                <ul aria-label="Core retrieval progress">
                  {status.coreQuestions.map(item => (
                    <li key={item.questionId}>
                      <span className="mono">{item.credits} / 2</span> ·{" "}
                      {getQuestion(item.questionId)?.prompt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ol>
          <details>
            <summary>How we earn mastery</summary>
            <p>
              Guidance acknowledged, all three experiments recorded, a saved
              reflection of at least 20 trimmed characters, and two spaced
              unhinted successes for each of three core questions together earn
              chapter mastery. The fourth question is optional practice and
              helps place other ideas between returns.
            </p>
            <p>
              Wrong answers and hinted answers teach and count as intervening
              practice, while retrieval credit comes from successful unhinted
              answers. Each scored return requires three other answers between
              attempts. The existing evidence stays available through calendar
              gaps and time away. We return to the truth; the truth has kept its
              appointment.
            </p>
          </details>
        </>
      )}

      {chapter === "return" && !gate.foundationsReady && (
        <div className="mission-feedback" role="status">
          <h3>We build the return from seven foundations.</h3>
          <p>
            {gate.masteredChapters} of seven stations have all their evidence.
            The transfer set opens when every station is mastered; visiting a
            room alone leaves the reasoning still to discover.
          </p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onGo(mission.chapter)}
          >
            Continue our next mission
          </button>
          <ul>
            {ASSESSED_CHAPTERS.map(id => (
              <li key={id}>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => onGo(id)}
                >
                  {chapters.find(item => item.id === id)?.short} ·{" "}
                  {chapterStatus(state, id).mastered
                    ? "Mastered"
                    : "Evidence in progress"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {chapter === "return" && gate.foundationsReady && (
        <div className="mission-feedback">
          <h3>
            {gate.eligible
              ? "Our return is earned."
              : "Eight new settings. One carried understanding."}
          </h3>
          <p>
            We complete eight distinct transfer questions across seven domains.
            At least six successful unhinted answers across at least five
            domains earn the return. Each question has one attempt in this
            round.
          </p>
          <p className="mono">
            Round {transfer.round} · {transfer.answered} / 8 answered ·{" "}
            {transfer.correct} unhinted correct · {transfer.domains} domains
          </p>
          {gate.eligible && (
            <p>
              All seven stations and the transfer set meet their requirements.
              The evidence is local to this adventure, and the relationships are
              ours to keep exploring.
            </p>
          )}
        </div>
      )}

      {question && (assessed || gate.foundationsReady) && (
        <div className="question-card">
          <span className="eyebrow">
            {question.chapter === "return"
              ? `Transfer · ${question.domain}`
              : question.core
                ? "Core retrieval"
                : "Optional interleaved practice"}
          </span>
          <h3 id={questionLabelId} tabIndex={-1} ref={questionHeading}>
            {question.prompt}
          </h3>
          {question.chapter !== "return" && (
            <p className="mono">
              {progress?.credits} / {progress?.needed}{" "}
              {question.core
                ? "spaced retrieval credits"
                : "unique practice credit"}
            </p>
          )}
          <fieldset
            className="question-options"
            aria-labelledby={questionLabelId}
            disabled={!!feedback}
          >
            <legend className="eyebrow">
              We choose the explanation that fits.
            </legend>
            {question.choices.map((choice, index) => (
              <button
                key={`${question.id}-${index}`}
                type="button"
                className={`question-option ${feedback?.accepted ? (index === question.correct ? "correct" : feedback.choice === index ? "retry" : "") : ""}`}
                aria-pressed={feedback ? feedback.choice === index : undefined}
                disabled={!!feedback || !progress?.available}
                onClick={() => answer(index)}
              >
                <span className="mono">{String.fromCharCode(65 + index)}</span>{" "}
                · {choice}
                {feedback?.accepted &&
                  (index === question.correct || index === feedback.choice) && (
                    <span className="mono question-mark">
                      {index === question.correct ? "Answer" : "Our choice"}
                    </span>
                  )}
              </button>
            ))}
          </fieldset>
          {!feedback && (
            <>
              <button
                type="button"
                className="text-button"
                disabled={hinted}
                onClick={() => {
                  setActiveId(question.id);
                  setHinted(true);
                }}
              >
                {hinted
                  ? "Hint in use · supported practice"
                  : "Use a hint · supported practice"}
              </button>
              {hinted && (
                <p className="mission-feedback" role="status">
                  {question.hint}
                </p>
              )}
            </>
          )}
          {feedback && (
            <div className="mission-feedback">
              <h4 tabIndex={-1} ref={feedbackHeading}>
                {!feedback.accepted
                  ? "We give this question room before returning."
                  : feedback.choice !== question.correct
                    ? `The answer is ${String.fromCharCode(65 + question.correct)}. Here is why.`
                    : feedback.hinted
                      ? "The relationship is clear with support."
                      : feedback.earned > 0
                        ? "Our reasoning has evidence."
                        : "The relationship holds in practice."}
              </h4>
              <p>{question.rationale}</p>
              <p>
                {!feedback.accepted
                  ? "The existing evidence stays unchanged. We answer three other scored questions before returning to this question."
                  : feedback.choice !== question.correct
                    ? "We carry this explanation into other questions and return after at least three other scored answers. The earlier evidence remains."
                    : feedback.hinted
                      ? "This supported answer teaches the relationship. Retention and transfer credit come from an independent answer before opening a hint."
                      : question.chapter === "return"
                        ? "One distinct unhinted transfer success is recorded for this round."
                        : feedback.earned > 0
                          ? "An unhinted retrieval credit is recorded. We place at least three other scored answers before the next attempt on this question."
                          : "This question has its available credit already. Continued practice strengthens understanding; the recorded points stay unchanged."}
              </p>
              <button
                type="button"
                className="primary-btn"
                onClick={continuePractice}
              >
                Continue
              </button>
            </div>
          )}
          <details>
            <summary>Question source and reasoning</summary>
            <p>
              {question.source.startsWith("lesson:") ? (
                question.source.replace(
                  "lesson:",
                  "Local coordinate construction: "
                )
              ) : (
                <a href={question.source} target="_blank" rel="noreferrer">
                  Read the mathematical reference
                </a>
              )}
            </p>
            <p>
              Answer explanations appear after we choose. The option order stays
              fixed so the recorded choice always matches its explanation.
            </p>
          </details>
        </div>
      )}

      {chapter === "return" &&
        gate.foundationsReady &&
        transfer.complete &&
        !transfer.passed &&
        !feedback && (
          <div className="mission-feedback" role="status">
            <h3>We prepare a stronger return.</h3>
            <p>
              This round is complete. We keep the foundations and the
              explanations, then take another varied round to meet six unhinted
              successes across five domains.
            </p>
            <button
              type="button"
              className="primary-btn"
              onClick={beginNewTransfer}
            >
              Begin the next transfer round
            </button>
            <button
              type="button"
              className="text-button"
              onClick={() => onGo("joints")}
            >
              Revisit a foundation
            </button>
          </div>
        )}
      {assessed && status.mastered && !feedback && (
        <div className="mission-feedback" role="status">
          <p>
            Guidance, experiment, reflection, and retained retrieval are all
            recorded here. We may continue practising or carry the relationship
            to the next station.
          </p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => onGo(mission.chapter)}
          >
            {mission.chapter === "return"
              ? "Carry our understanding to the return"
              : "Continue our next mission"}
          </button>
        </div>
      )}
      {assessed && !question && !feedback && (
        <div className="mission-feedback" role="status">
          <p>
            We give this station space by answering another scored question. A
            Continue click alone leaves the spacing unchanged.
          </p>
          <button
            type="button"
            className="small-btn"
            onClick={() => onGo(nextQuestion(state)?.chapter ?? "joints")}
          >
            Practice another relationship
          </button>
        </div>
      )}
    </section>
  );
}
