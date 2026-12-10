import { useEffect, useId, useRef, useState } from "react";
import {
  binaryDigits,
  binaryValue,
  complementLines,
  flipLine,
  hammingDistance,
  linesFromValue,
  reflectLines,
  rotateLines,
  solidCount,
  teaRowPaths,
  trigramPair,
  type SixLines,
} from "@/lib/innerGeometry";
import { readShelf, INNER_KEY } from "@/lib/innerShelf";
import InnerHouse from "./InnerHouse";

export type InnerChapterProps = { eligible: boolean; onExit: () => void };
type Stage = "build" | "transform" | "reflect" | "house";
type Operation = "flip" | "complement" | "rotate" | "reflect";
const stageTitles: Record<Stage, string> = {
  build: "01 / Build a deliberate pattern",
  transform: "02 / Transform, then compare",
  reflect: "03 / Brew a better question",
  house: "04 / The house of sixty-four teas",
};

/** Parent owns eligibility and conditional import. The guard also protects direct mounting. */
export default function InnerChapter({ eligible, onExit }: InnerChapterProps) {
  if (!eligible) return null;
  return <EligibleChapter onExit={onExit} />;
}

function CupPattern({
  lines,
  progress,
}: {
  lines: SixLines;
  progress: number;
}) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 360 300"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
      style={{
        display: "block",
        width: "100%",
        maxWidth: 460,
        height: "auto",
        color: "currentColor",
      }}
    >
      <title id={`${id}-title`}>
        {progress === 0
          ? "Six-line pattern"
          : "Six encoded rows becoming a tea cup"}
      </title>
      <desc id={`${id}-description`}>
        From bottom to top:{" "}
        {lines
          .map(
            (line, index) => `line ${index + 1} ${line ? "solid" : "broken"}`
          )
          .join(", ")}
        . The drawing changes its shape while the six binary states stay the
        same.
      </desc>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      >
        {lines.map((line, index) => (
          <g key={index}>
            {teaRowPaths(index, line, progress).map((path, piece) => (
              <path key={piece} d={path} />
            ))}
          </g>
        ))}
        <g opacity={progress} strokeWidth="3">
          <ellipse cx="154" cy="117" rx="96" ry="12" />
          <path d="M 58 118 Q 73 204 115 240 Q 154 255 193 240 Q 234 205 250 118" />
          <path d="M 248 134 C 315 114 324 192 226 204" />
          <path d="M 62 266 Q 159 285 257 266" />
          <path
            d="M 123 84 C 105 66 140 58 128 37 M 177 90 C 161 76 193 59 180 46"
            strokeWidth="2"
          />
        </g>
      </g>
      <circle cx="281" cy="266" r="3" fill="#c9a84c" opacity={progress} />
    </svg>
  );
}

function EligibleChapter({ onExit }: { onExit: () => void }) {
  const [stage, setStage] = useState<Stage>(() => {
    try {
      return readShelf(localStorage.getItem(INNER_KEY)).length
        ? "house"
        : "build";
    } catch {
      return "build";
    }
  });
  const [lines, setLines] = useState<SixLines>(() => linesFromValue(13));
  const [previous, setPrevious] = useState<SixLines | null>(null);
  const [lastOperation, setLastOperation] = useState<Operation | null>(null);
  const [hasBuilt, setHasBuilt] = useState(false);
  const [countAnswer, setCountAnswer] = useState<number | null>(null);
  const [invariantAnswer, setInvariantAnswer] = useState<string | null>(null);
  const [transforms, setTransforms] = useState<Operation[]>([]);
  const [brew, setBrew] = useState(0);
  const [reflection, setReflection] = useState("");
  const [saved, setSaved] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const id = useId();
  const pair = trigramPair(lines);
  const value = binaryValue(lines);
  const count = solidCount(lines);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [stage]);

  function change(next: SixLines, operation: Operation) {
    setPrevious(lines);
    setLines(next);
    setLastOperation(operation);
    setSaved(false);
    if (operation === "flip") setHasBuilt(true);
    if (stage === "transform")
      setTransforms(current =>
        current.includes(operation) ? current : [...current, operation]
      );
  }

  function saveReflection() {
    const note = [
      "A deliberate pattern :: personal field note",
      `Bottom-to-top lines: ${lines.join(" ")}`,
      `Lesson encoding: ${binaryDigits(lines)}₂ = ${value}`,
      `Solid lines: ${count}. Lower group: ${pair.lowerValue}. Upper group: ${pair.upperValue}.`,
      "",
      reflection.trim(),
      "",
      "This is an original reflective exercise and computational pattern record.",
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([note], { type: "text/plain;charset=utf-8" })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "a-deliberate-pattern.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
  }

  const comparison = previous ? hammingDistance(previous, lines) : 0;
  const canReflect =
    brew === 1 &&
    transforms.includes("rotate") &&
    transforms.includes("reflect") &&
    transforms.includes("complement") &&
    invariantAnswer === "count";

  return (
    <section className="inner-chapter" aria-labelledby={`${id}-title`}>
      <header className="inner-hero">
        <span className="eyebrow">A PAUSE EARNED THROUGH EVIDENCE</span>
        <h1 id={`${id}-title`}>The Legend of The Tea Ching</h1>
        <p>
          We have followed definitions through changing shapes. Now we can carry
          the same care into six lines, one warm cup, and a question worth
          keeping.
        </p>
        <p>The kettle has an excellent memory. We supply the questions.</p>
        <button type="button" className="text-button" onClick={onExit}>
          Return to the book
        </button>
      </header>

      <p className="mono" aria-live="polite">
        {stageTitles[stage]}
      </p>
      <h2 ref={heading} tabIndex={-1}>
        {stage === "build"
          ? "Two possibilities. Six positions."
          : stage === "transform"
            ? "Change the order. Track the invariant."
            : stage === "reflect"
              ? "Let the question breathe."
              : "The kettle is on."}
      </h2>

      <div
        className="inner-hero"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 28,
          alignItems: "center",
        }}
      >
        <figure
          style={{ flex: "1 1 240px", margin: 0, minWidth: 0, maxWidth: 460 }}
        >
          <CupPattern lines={lines} progress={brew} />
          <figcaption className="mono">
            {brew === 0
              ? "Six positions, read from the bottom upward."
              : "The cup changes the drawing. Our six encoded states remain."}
          </figcaption>
        </figure>
        <div style={{ flex: "1 1 240px", minWidth: 0 }}>
          <div
            className="inner-lines"
            role="group"
            aria-label="Six lines. Line 1 is at the bottom; solid is 1 and broken is 0."
          >
            <p className="mono">TOP / LINE 6</p>
            {[5, 4, 3, 2, 1, 0].map(index => (
              <button
                key={index}
                type="button"
                className="inner-line"
                aria-pressed={lines[index] === 1}
                aria-label={`Line ${index + 1}, ${index === 0 ? "bottom, " : index === 5 ? "top, " : ""}${lines[index] ? "solid" : "broken"}. Change to ${lines[index] ? "broken" : "solid"}.`}
                onClick={() => change(flipLine(lines, index), "flip")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "10px 12px",
                  width: "100%",
                  minHeight: 44,
                  background: "transparent",
                  borderBottom: "1px solid currentColor",
                }}
              >
                <span className="mono" aria-hidden="true">
                  {index + 1}
                </span>
                <svg
                  viewBox="0 0 180 16"
                  width="180"
                  height="16"
                  aria-hidden="true"
                  style={{ flex: "1 1 150px", maxWidth: 240 }}
                >
                  <path
                    d={
                      lines[index] ? "M 4 8 H 176" : "M 4 8 H 78 M 102 8 H 176"
                    }
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                  />
                </svg>
                <span className="mono">{lines[index]}</span>
              </button>
            ))}
            <p className="mono">BOTTOM / LINE 1 · FIRST POSITION</p>
          </div>
          <p className="proof-math" aria-live="polite">
            Our lesson encoding: {binaryDigits(lines)}₂ = {value}. Solid lines:{" "}
            {count}.
          </p>
          <p className="mono">
            Line 1 has weight 1; the successive weights are 2, 4, 8, 16, and 32.
            The printed numeral places the largest weight first.
          </p>
        </div>
      </div>

      {stage === "build" && (
        <div className="inner-step">
          <p>
            A solid line has value 1; a broken line has value 0. Change a line
            deliberately. Six independent choices, each with two states, give 2
            × 2 × 2 × 2 × 2 × 2 = 2⁶ = 64 patterns.
          </p>
          <p>
            Group the bottom three lines and the top three lines. Each group has
            2³ = 8 possibilities. Pairing a lower group with an upper group
            gives 8 × 8 = 64 again.
          </p>
          <p className="proof-math">
            Lower group = {pair.lowerValue}; upper group = {pair.upperValue}.{" "}
            {pair.lowerValue} + 8 × {pair.upperValue} = {value}.
          </p>
          <p>
            We are counting the same collection in two ways, just as a triangle
            can carry several compatible descriptions.
          </p>
          <fieldset>
            <legend>How many six-line patterns can we build?</legend>
            <div role="group" aria-label="Pattern-count answer">
              {[32, 64, 128].map(answer => (
                <button
                  key={answer}
                  type="button"
                  className="small-btn"
                  aria-pressed={countAnswer === answer}
                  onClick={() => setCountAnswer(answer)}
                >
                  {answer}
                </button>
              ))}
            </div>
          </fieldset>
          {countAnswer !== null && (
            <p role="status">
              {countAnswer === 64
                ? "Yes. Six binary positions give 64, and two groups of eight give the same 64."
                : "We can count one factor of two for each of the six positions: 2⁶ = 64."}
            </p>
          )}
          <button
            type="button"
            className="primary-btn"
            disabled={!hasBuilt || countAnswer !== 64}
            onClick={() => setStage("transform")}
          >
            Carry the pattern forward
          </button>
          {(!hasBuilt || countAnswer !== 64) && (
            <p className="mono">
              Change at least one line and check the count to continue.
            </p>
          )}
        </div>
      )}

      {stage === "transform" && (
        <div className="inner-step">
          <p>
            We can change a state or rearrange positions. A one-line change has
            Hamming distance 1: exactly one position differs. Complementing all
            six lines has distance 6 and changes every solid line to broken and
            every broken line to solid.
          </p>
          <div
            role="group"
            aria-label="Transform the six-position sequence"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <button
              type="button"
              className="small-btn"
              onClick={() => change(complementLines(lines), "complement")}
            >
              Complement all six
            </button>
            <button
              type="button"
              className="small-btn"
              onClick={() => change(rotateLines(lines), "rotate")}
            >
              Cycle one position upward
            </button>
            <button
              type="button"
              className="small-btn"
              onClick={() => change(reflectLines(lines), "reflect")}
            >
              Reflect bottom ↔ top
            </button>
          </div>
          <p>
            The cycle moves each state up one position and wraps the top to the
            bottom. This is a cyclic permutation of a sequence. Reflection
            reverses the six-position order. Applying reflection twice returns
            the original; six upward cycles do the same.
          </p>
          {previous && (
            <div aria-live="polite" className="proof-math">
              <p>
                Before: {binaryDigits(previous)}₂ = {binaryValue(previous)}.
                After: {binaryDigits(lines)}₂ = {value}.
              </p>
              <p>
                Changed positions: {comparison}. Solid count:{" "}
                {solidCount(previous)} → {count}.
              </p>
              <p>
                {lastOperation === "complement"
                  ? `Complement check: ${binaryValue(previous)} + ${value} = 63. Solid counts sum to 6.`
                  : lastOperation === "flip"
                    ? "One chosen state changed. Hamming distance is exactly 1."
                    : "Reordering preserves the number of solid lines. The weighted binary label may change or stay equal for a symmetric pattern."}
              </p>
            </div>
          )}
          <details className="inner-step">
            <summary>Compare the order of two operations</summary>
            <p>
              Reflection followed by one upward cycle yields{" "}
              {binaryDigits(rotateLines(reflectLines(lines)))}₂. One upward
              cycle followed by reflection yields{" "}
              {binaryDigits(reflectLines(rotateLines(lines)))}₂.
            </p>
            <p>
              The two sequences can differ. Algebraically, reflecting, cycling
              upward, and reflecting again has the same effect as cycling
              downward. For symmetric starting patterns some results coincide;
              the operation rules still differ.
            </p>
          </details>
          <label htmlFor={`${id}-brew`}>
            Let the six rows become a cup :: {Math.round(brew * 100)}%
          </label>
          <input
            id={`${id}-brew`}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={brew}
            onChange={event => setBrew(Number(event.target.value))}
            aria-valuetext={`${Math.round(brew * 100)} percent transformed; binary states preserved`}
          />
          <button
            type="button"
            className="small-btn"
            onClick={() => setBrew(brew === 1 ? 0 : 1)}
          >
            {brew === 1
              ? "Unfold the cup into rows"
              : "Complete the cup transformation"}
          </button>
          <p>
            The cup is original interface art. Bending these drawn rows
            preserves our recorded states; a rigid geometric rotation separately
            preserves lengths and angles. Each transformation has its own
            invariant.
          </p>
          <fieldset>
            <legend>
              Which quantity survives every cyclic shift and reflection of the
              line order?
            </legend>
            <button
              type="button"
              className="small-btn"
              aria-pressed={invariantAnswer === "value"}
              onClick={() => setInvariantAnswer("value")}
            >
              The weighted binary value
            </button>{" "}
            <button
              type="button"
              className="small-btn"
              aria-pressed={invariantAnswer === "count"}
              onClick={() => setInvariantAnswer("count")}
            >
              The number of solid lines
            </button>
          </fieldset>
          {invariantAnswer && (
            <p role="status">
              {invariantAnswer === "count"
                ? "Yes. We permute positions and preserve the count. The position weights can give the same bits a different numeric value."
                : "Weights belong to positions. Moving a solid line can change its contribution; counting solid lines gives the invariant."}
            </p>
          )}
          <p className="mono">
            Comparison record:{" "}
            {transforms.includes("complement")
              ? "complement observed"
              : "explore complement"}{" "}
            ·{" "}
            {transforms.includes("rotate") ? "cycle observed" : "explore cycle"}{" "}
            ·{" "}
            {transforms.includes("reflect")
              ? "reflection observed"
              : "explore reflection"}
            .
          </p>
          <button
            type="button"
            className="primary-btn"
            disabled={!canReflect}
            onClick={() => setStage("reflect")}
          >
            Set the cup down. Keep the question.
          </button>
          {!canReflect && (
            <p className="mono">
              Compare all three operations, complete the cup, and identify the
              invariant to continue.
            </p>
          )}
          <p>
            <button
              type="button"
              className="text-button"
              onClick={() => setStage("build")}
            >
              Revisit the counting step
            </button>
          </p>
        </div>
      )}

      {stage === "reflect" && (
        <div className="inner-reflection">
          <p>
            We can pause with a warm drink, or with the drawing alone. The
            useful practice is deliberate: choose an observation, name the
            operation, and record what survives.
          </p>
          <details className="inner-step" open>
            <summary>A bridge earned all along</summary>
            <p>
              In the triangle lab, matching vertices established ΔABC ∼ ΔBDC. In
              this six-line maker, matching line positions establishes an
              encoding. Sampling or reading in a different order changes the
              record unless we carry the convention with us.
            </p>
            <p>
              The pentagon returns onto itself after a 72° geometric rotation.
              Our line sequence cycles through six positions. Both invite us to
              track order; their step sizes and structures belong to different
              constructions.
            </p>
            <p>
              The golden equality came from r − 1/r = 1. The 64-pattern count
              comes from six binary choices. Each conclusion carries its own
              evidence. A shared feeling of beauty opens an inquiry; a named
              constraint supplies the proof.
            </p>
            <p>
              Likewise, 2⁶ counts possible patterns rather than their
              likelihood. Choosing each line freely defines this maker. A
              probability claim would require a specified sampling procedure and
              evidence about that procedure.
            </p>
          </details>
          <label htmlFor={`${id}-reflection`}>
            What question becomes clearer when we name the frame? We can record
            one observed change, one invariant, and one deliberate next move.
          </label>
          <textarea
            id={`${id}-reflection`}
            rows={5}
            value={reflection}
            maxLength={4000}
            placeholder="We changed … We preserved … Our next question is …"
            onChange={event => {
              setReflection(event.target.value);
              setSaved(false);
            }}
            style={{
              width: "100%",
              padding: 14,
              background: "transparent",
              color: "inherit",
              border: "1px solid currentColor",
              margin: "14px 0",
            }}
          />
          <p className="mono">
            This note stays in this visit. Downloading creates a text file on
            our device.
          </p>
          <button
            type="button"
            className="small-btn"
            disabled={!reflection.trim()}
            onClick={saveReflection}
          >
            Keep this field note
          </button>
          {saved && (
            <p role="status">
              The field note is ready in the downloaded text file.
            </p>
          )}
          <p>
            One small practice travels well: name the frame, change one thing,
            check the invariant. We can return to the proof and pass the
            question along.
          </p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => setStage("house")}
          >
            There is one more door
          </button>{" "}
          <button type="button" className="text-button" onClick={onExit}>
            Return with a deliberate question
          </button>{" "}
          <button
            type="button"
            className="text-button"
            onClick={() => setStage("transform")}
          >
            Explore another transformation
          </button>
        </div>
      )}

      {stage === "house" && (
        <>
          <InnerHouse
            lines={lines}
            onLines={next => {
              setPrevious(lines);
              setLines(next);
            }}
          />
          <button type="button" className="primary-btn" onClick={onExit}>
            Return to the book
          </button>{" "}
          <button
            type="button"
            className="text-button"
            onClick={() => setStage("build")}
          >
            Revisit the first lesson
          </button>
        </>
      )}

      <details className="inner-step">
        <summary>A respectful historical reference</summary>
        <p>
          The I Ching, also called the Yijing or Book of Changes, is a Chinese
          classic with divinatory and philosophical histories. The historical
          text uses 64 figures made from six broken or solid lines; each figure
          pairs two three-line trigrams. The conventional line order begins at
          the bottom.
        </p>
        <p>
          Our maker is an original computational bridge and reflective tool,
          distinct from traditional divination and interpretation. We supply the
          pattern and the questions ourselves. The numerical labels here use our
          lesson encoding from 0 to 63. The King Wen sequence orders the figures
          differently: the all-solid figure is first in that sequence and has
          value 63 here; the all-broken figure is second and has value 0 here.
        </p>
        <p>
          Our reflections are original prompts. Historical meanings can be
          studied through the sources and their cultural context.
        </p>
        <ul className="proof-source">
          <li>
            <a
              href="https://plato.stanford.edu/entries/chinese-change/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Tze-Ki Hon’s Chinese Philosophy of Change · Stanford
              Encyclopedia of Philosophy
            </a>
          </li>
          <li>
            <a
              href="https://plato.stanford.edu/entries/chinese-change/appendix.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspect the bottom-to-top convention and the traditional figures ·
              Stanford appendices
            </a>
          </li>
          <li>
            <a
              href="https://sam.nmartmuseum.org/objects/20967/woodstock-new-york--hexagram-4--mengyouthful-folly"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore a modern artistic interpretation and the six-line
              structure · New Mexico Museum of Art
            </a>
          </li>
        </ul>
      </details>
    </section>
  );
}
