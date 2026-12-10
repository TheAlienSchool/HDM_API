import { useEffect, useId, useState } from "react";
import {
  fitPoints,
  isoscelesTriangle,
  PHI,
  RIGHT_ISOSCELES_RATIO,
  splitTriangle,
  type Point,
} from "@/lib/geometry";
import { observe } from "@/lib/observe";

export type TriangleLabProps = { mode?: "classify" | "split" | "golden" };
/** At this ratio the remainder's angles are in the exact ratio 1 : 2 : 4. */
const HEPTAGONAL_RATIO = 1 / (2 * Math.sin(Math.PI / 14));
type Selection = "whole" | "green" | "blue" | "cut";
const ink = "#20211e",
  copyFill = "#e5e5e1",
  remainderFill = "#cacac6",
  gold = "#c9a84c",
  cream = "#f9f8f4";
const diagramButton =
  "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#64721f]";
const fmt = (n: number) => n.toFixed(3);
/** "=" when the printed decimal is the whole value, "≈" when it is rounded. */
const eq = (n: number, digits = 3) =>
  Math.abs(n - Number(n.toFixed(digits))) < 1e-9 ? "=" : "≈";
const points = (vertices: Point[]) =>
  vertices.map(p => `${p.x},${p.y}`).join(" ");

export default function TriangleLab({ mode = "split" }: TriangleLabProps) {
  const id = useId();
  const [ratio, setR] = useState(
    mode === "classify" ? 1.25 : 2
  );
  const [revealed, setRevealed] = useState(mode === "golden");
  const [ruler, setRuler] = useState(100);
  const [selection, setSelection] = useState<Selection>("whole");
  useEffect(() => {
    setR(mode === "classify" ? 1.25 : 2);
    setRevealed(mode === "golden");
    setRuler(100);
    setSelection("whole");
  }, [mode]);
  const classify = mode === "classify";
  const r = Math.min(
    classify ? 2.5 : 3,
    Math.max(classify ? 0.55 : 1.05, ratio)
  );
  const model = isoscelesTriangle(r);
  const split = classify ? null : splitTriangle(r);
  const map = fitPoints([model.A, model.B, model.C]);
  const A = map(model.A),
    B = map(model.B),
    C = map(model.C);
  const D = split ? map(split.D) : C;
  const inspected =
    selection === "green" && split
      ? split.green
      : selection === "blue" && split
        ? split.blue
        : model.whole;
  const name =
    selection === "green"
      ? "Copy BCD"
      : selection === "blue"
        ? "Remainder ABD"
        : "Whole ABC";
  const vertices =
    selection === "green"
      ? ["B", "C", "D"]
      : selection === "blue"
        ? ["A", "B", "D"]
        : ["A", "B", "C"];
  const sideNames =
    selection === "green"
      ? ["BC", "CD", "DB"]
      : selection === "blue"
        ? ["AB", "BD", "DA"]
        : ["AB", "BC", "CA"];
  const areaRatio =
    selection === "green" && split
      ? split.greenAreaRatio
      : selection === "blue" && split
        ? split.blueAreaRatio
        : 1;
  const choose = (value: Selection) => {
    if (value !== "whole" && (!revealed || !split)) return;
    setSelection(value);
    if (mode === "split" && revealed) {
      if (value === "green") observe("split", "inspect-green");
      if (value === "blue") observe("split", "inspect-blue");
    }
    if (mode === "golden" && revealed && value === "blue" && r === PHI) {
      observe("golden", "golden-blue");
    }
  };
  const keyboard =
    (value: Selection) => (event: React.KeyboardEvent<SVGElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose(value);
      }
    };
  const changeRatio = (value: number) => {
    if (value === r) return;
    setR(value);
    if (classify && value < RIGHT_ISOSCELES_RATIO) {
      observe("names", "classify-obtuse");
    }
    if (
      mode === "golden" &&
      value !== PHI &&
      Math.abs(value - PHI) < 0.05
    ) {
      observe("golden", "golden-near");
    }
  };
  const setClassification = (value: number, key: string) => {
    setR(value);
    observe("names", key);
  };
  const revealCut = () => {
    if (!revealed && mode === "split") observe("split", "split-reveal");
    setRevealed(!revealed);
    setSelection("whole");
  };
  const setGolden = () => {
    setR(PHI);
    setRevealed(true);
    setSelection("whole");
    if (mode === "golden") {
      observe("golden", "golden-exact");
    } else if (mode === "split") {
      observe("split", "split-reveal");
    }
  };
  const gap = r - 1 / r - 1; // AD minus BD
  const nearSeven = !classify && Math.abs(r - HEPTAGONAL_RATIO) < 0.02;
  const summary =
    selection === "cut"
      ? "Segment BD has length 1 base unit."
      : `${name}: ${inspected.sideClass}${inspected.sideClass === "equilateral" ? ", also isosceles" : ""}; ${inspected.angleClass}.`;

  return (
    <section className="lab" aria-labelledby={`${id}-title`}>
      <div className="lab-topline">
        <h3 id={`${id}-title`}>
          {classify
            ? "One triangle, two classifications"
            : mode === "golden"
              ? "Hunt for the golden setting"
              : "Cut once. Find the same shape."}
        </h3>
        <span className="chip">BC = 1 unit</span>
      </div>
      <svg
        className="demo-svg"
        viewBox="0 0 480 340"
        role="group"
        aria-labelledby={`${id}-svg-title`}
        style={{ width: "100%", height: "auto" }}
      >
        <title
          id={`${id}-svg-title`}
        >{`Isosceles ABC: AB = AC ${r === PHI ? "= exact phi" : `${eq(r)} ${fmt(r)}`}, BC = 1.${revealed ? " Cut BD divides Remainder ABD and Copy BCD. Select a piece to inspect its measurements." : ""}`}</title>
        <polygon
          className={diagramButton}
          points={points([A, B, C])}
          fill={cream}
          stroke={ink}
          strokeWidth={selection === "whole" ? 3 : 2}
          role="button"
          tabIndex={0}
          aria-label="Inspect whole triangle ABC"
          aria-pressed={selection === "whole"}
          onClick={() => choose("whole")}
          onKeyDown={keyboard("whole")}
        />
        {revealed && split && (
          <>
            <polygon
              className={diagramButton}
              points={points([A, B, D])}
              fill={remainderFill}
              stroke={ink}
              strokeWidth={selection === "blue" ? 3 : 1.5}
              role="button"
              tabIndex={0}
              aria-label="Inspect Remainder ABD"
              aria-pressed={selection === "blue"}
              onClick={() => choose("blue")}
              onKeyDown={keyboard("blue")}
            />
            <polygon
              className={diagramButton}
              points={points([B, C, D])}
              fill={copyFill}
              stroke={ink}
              strokeWidth={selection === "green" ? 3 : 1.5}
              role="button"
              tabIndex={0}
              aria-label="Inspect Copy BCD"
              aria-pressed={selection === "green"}
              onClick={() => choose("green")}
              onKeyDown={keyboard("green")}
            />
            <line
              className={diagramButton}
              x1={B.x}
              y1={B.y}
              x2={D.x}
              y2={D.y}
              stroke="transparent"
              strokeWidth={18}
              role="button"
              tabIndex={0}
              aria-label="Inspect segment BD"
              aria-pressed={selection === "cut"}
              onClick={() => choose("cut")}
              onKeyDown={keyboard("cut")}
            />
            <line
              x1={B.x}
              y1={B.y}
              x2={D.x}
              y2={D.y}
              stroke={ink}
              strokeWidth={selection === "cut" ? 4 : 3}
              pointerEvents="none"
            />
            <circle cx={D.x} cy={D.y} r={4} fill={gold} stroke={ink} strokeWidth={1.5} pointerEvents="none" />
          </>
        )}
        <g fill={ink} fontSize={15} fontFamily="inherit" pointerEvents="none">
          <text x={A.x} y={A.y - 16} textAnchor="middle">
            A
          </text>
          <text x={B.x - 20} y={B.y + 6}>
            B
          </text>
          <text x={C.x + 16} y={C.y + 8}>
            C
          </text>
          <text x={(A.x + B.x) / 2 - 18} y={(A.y + B.y) / 2} textAnchor="end">
            {r === PHI ? "r = φ" : `r ${eq(r)} ${fmt(r)}`}
          </text>
          <text x={(B.x + C.x) / 2} y={B.y + 28} textAnchor="middle">
            BC = 1
          </text>
          {revealed && (
            <>
              <text x={D.x + 16} y={D.y - 6}>
                D
              </text>
              <text
                x={(B.x + D.x) / 2 - 8}
                y={(B.y + D.y) / 2 - 12}
                textAnchor="middle"
              >
                BD = 1
              </text>
            </>
          )}
        </g>
      </svg>
      <div className="lab-controls">
        <label className="range-row" htmlFor={`${id}-ratio`}>
          <span>Equal side length r</span>
          <input
            id={`${id}-ratio`}
            type="range"
            min={classify ? 0.55 : ruler === 100 ? 1.05 : 1 + 1 / ruler}
            max={classify ? 2.5 : 3}
            step={1 / ruler}
            value={r}
            aria-valuetext={
              r === PHI
                ? "Exact golden ratio phi"
                : `${eq(r) === "=" ? "" : "Approximately "}${fmt(r)} base units`
            }
            onChange={event => changeRatio(Number(event.target.value))}
          />
          <output htmlFor={`${id}-ratio`}>
            {r === PHI
              ? "φ (exact)"
              : Math.abs(r - Math.SQRT2) < 1e-9
                ? "√2 (exact)"
                : `r ${eq(r)} ${fmt(r)} u`}
          </output>
        </label>
        {classify ? (
          <div
            className="chip-row"
            role="group"
            aria-label="Set a classification example"
          >
            <button
              type="button"
              className="small-btn"
              onClick={() => setClassification(1, "classify-equilateral")}
            >
              Equilateral: r = 1
            </button>
            <button
              type="button"
              className="small-btn"
              onClick={() =>
                setClassification(RIGHT_ISOSCELES_RATIO, "classify-right")
              }
            >
              Right: r = 1/√2
            </button>
            <button
              type="button"
              className="small-btn"
              onClick={() => setClassification(0.6, "classify-obtuse")}
            >
              Obtuse: r = 0.6
            </button>
          </div>
        ) : (
          <div
            className="chip-row"
            role="group"
            aria-label="Set a split example"
          >
            <button
              type="button"
              className="primary-btn"
              aria-expanded={revealed}
              onClick={revealCut}
            >
              {revealed ? "Hide cut" : "Reveal cut BD"}
            </button>
            <button type="button" className="small-btn" onClick={setGolden}>
              Exact golden ratio φ
            </button>
            {mode === "split" && (
              <button
                type="button"
                className="small-btn"
                onClick={() => {
                  setR(Math.SQRT2);
                  if (!revealed) revealCut();
                }}
              >
                Equal areas: r = √2
              </button>
            )}
            {mode === "golden" && (
              <button
                type="button"
                className="small-btn"
                onClick={() => changeRatio(1.62)}
              >
                Nearby: r = 1.62
              </button>
            )}
          </div>
        )}
        {mode === "golden" && (
          <div className="phi-hunt">
            <p aria-live="polite">
              <strong>
                {r === PHI
                  ? "AD = BD. The remainder has two equal sides. You found the golden setting."
                  : Math.abs(gap) < 0.02
                    ? `Very warm. AD and BD differ by about ${Math.abs(gap) < 0.0005 ? Math.abs(gap).toExponential(1) : fmt(Math.abs(gap))} u.`
                    : `AD is ${gap > 0 ? "longer" : "shorter"} than BD by about ${fmt(Math.abs(gap))} u. Make them match.`}
              </strong>
            </p>
            <div role="group" aria-label="Choose a ruler" className="chip-row">
              {[3, 7, 10, 100].map(n => (
                <button
                  key={n}
                  type="button"
                  className={`chip${ruler === n ? " active" : ""}`}
                  aria-pressed={ruler === n}
                  onClick={() => {
                    setRuler(n);
                    if (n === 100) return;
                    setSelection("whole");
                    changeRatio(Math.max(1 + 1 / n, Math.round(r * n) / n));
                  }}
                >
                  Ruler marked in 1/{n}s
                </button>
              ))}
            </div>
            <details>
              <summary>Can any ruler land on it?</summary>
              <p>
                Suppose it could: r = p/q, in lowest terms. The golden test r −
                1/r = 1 becomes p² − pq − q² = 0. In lowest terms, p and q are
                both odd, or one is odd and one is even. In every case p² − pq −
                q² comes out odd. Zero is even. So every mark on every such
                ruler misses, and the button sets φ exactly.
              </p>
            </details>
          </div>
        )}
        <div role="group" aria-label="Inspect a shape">
          {(
            [
              "whole",
              ...(revealed && !classify ? ["green", "blue", "cut"] : []),
            ] as Selection[]
          ).map(value => (
            <button
              type="button"
              key={value}
              className={`chip${selection === value ? " active" : ""}`}
              aria-pressed={selection === value}
              onClick={() => choose(value)}
            >
              {value === "whole"
                ? "Whole ABC"
                : value === "green"
                  ? "Copy BCD"
                  : value === "blue"
                    ? "Remainder ABD"
                    : "Line BD"}
            </button>
          ))}
        </div>
      </div>
      <div className="lab-readout">
        <p aria-live="polite" aria-atomic="true">
          <strong>{summary}</strong>
        </p>
        {selection === "cut" ? (
          <p>
            BD = 1 u. B and D are its endpoints. We measure this segment by
            length; we measure each triangular region by area and interior
            angles.
          </p>
        ) : (
          <>
            <p>
              {sideNames
                .map((side, i) => `${side} ${eq(inspected.sides[i])} ${fmt(inspected.sides[i])} u`)
                .join(" · ")}
            </p>
            <p>
              {vertices
                .map(
                  (vertex, i) =>
                    `∠${vertex} ${eq(inspected.angles[i], 1)} ${inspected.angles[i].toFixed(1)}°`
                )
                .join(" · ")}
            </p>
            <p>
              Area {eq(inspected.area)} {fmt(inspected.area)} u² · fraction of ABC{" "}
              {eq(areaRatio)}{" "}
              {fmt(areaRatio)} ({(areaRatio * 100).toFixed(1)}%).
            </p>
            <p>= marks an exact value. ≈ marks a rounded one.</p>
          </>
        )}
      </div>
      {classify ? (
        <p className="lab-note">
          We classify sides and angles separately. Isosceles means at least two
          equal sides, so every equilateral triangle also qualifies as
          isosceles. The exact buttons set equality directly. The model uses
          full-precision lengths for classification; rounded readouts help us
          compare measurements.
        </p>
      ) : (
        <div className="lab-note">
          <p>
            D lies on AC: CD = 1/r {eq(1 / r)} {fmt(1 / r)} u; AD = r − 1/r{" "}
            {eq(r - 1 / r)}{" "}
            {fmt(r - 1 / r)} u. BD stays 1 u.
          </p>
          <p>
            ABC ∼ BDC: A↔B, B↔D, C↔C. Copy BCD has the same shape, scale 1/r,
            and area ratio 1/r². Remainder ABD fills the complementary area, 1 −
            1/r², and has its own side lengths and angles. Its angle set differs
            from ABC throughout this construction.
          </p>
          {Math.abs(r - Math.SQRT2) < 1e-9 && (
            <p>
              <strong>The line has a new job.</strong> At r = √2, D is the
              midpoint of AC, so BD is a median: both pieces hold exactly half
              the area.
            </p>
          )}
          {r === PHI && (
            <p>
              <strong>The line has a new job.</strong> At φ, BD cuts the 72°
              angle at B into 36° and 36°: it is an angle bisector.
            </p>
          )}
          {nearSeven && (
            <p>
              <strong>You found a hidden neighbor.</strong>{" "}
              {r === HEPTAGONAL_RATIO ? (
                "The remainder’s angles are exactly 1, 2 and 4 sevenths of 180°. φ lives in the five-sided polygon. This one lives in the seven-sided polygon."
              ) : (
                <button
                  type="button"
                  className="small-btn"
                  onClick={() => {
                    setR(HEPTAGONAL_RATIO);
                    setRevealed(true);
                    setSelection("blue");
                  }}
                >
                  Meet it exactly
                </button>
              )}
            </p>
          )}
          <p>
            {r === PHI
              ? "At exact φ, φ − 1/φ = 1, so AD = BD = 1. Remainder ABD is isosceles and obtuse, with angles 36°, 36°, and 108°: a golden gnomon. Copy BCD and whole ABC are acute golden triangles."
              : "Remainder ABD is scalene at this value. Near φ, AD and BD can look almost equal. Exact equality requires r = φ; nearby slider values retain three different side lengths."}
          </p>
          {mode === "golden" && (
            <p>
              We hunt with the slider, try another ruler, then set exact φ and
              inspect Remainder ABD.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
