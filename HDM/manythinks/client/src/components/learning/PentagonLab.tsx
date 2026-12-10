import { useId, useState } from "react";
import { observe } from "@/lib/observe";

export default function PentagonLab() {
  const id = useId();
  const [view, setView] = useState<"triangle" | "star" | "rotate">("triangle");
  const [turn, setTurn] = useState(0);
  const points = Array.from({ length: 5 }, (_, i) => {
    const a = ((-90 + i * 72 + turn) * Math.PI) / 180;
    return { x: 230 + 153 * Math.cos(a), y: 193 + 153 * Math.sin(a) };
  });
  const path = (ids: number[]) =>
    ids.map(i => `${points[i].x},${points[i].y}`).join(" ");
  const phi = (1 + Math.sqrt(5)) / 2;
  const rotate = (value: number) => {
    if (value === turn) return;
    setTurn(value);
    if (value > 0) observe("pentagon", "pentagon-rotate");
  };
  return (
    <section className="lab" aria-labelledby={`${id}-heading`}>
      <div className="lab-topline">
        <h3 id={`${id}-heading`}>A triangle inside five sides</h3>
        <span className="chip">Regular pentagon</span>
      </div>
      <svg
        className="demo-svg"
        viewBox="0 0 460 400"
        role="img"
        aria-label={
          view === "star"
            ? "A regular pentagon with five diagonals forming a star"
            : `A regular pentagon turned ${turn} degrees, with a golden triangle formed by two diagonals and one side`
        }
      >
        <polygon
          points={path([0, 1, 2, 3, 4])}
          fill="#f9f8f4"
          stroke="#20211e"
          strokeWidth="2"
        />
        {view === "star" ? (
          <polygon
            points={path([0, 2, 4, 1, 3])}
            fill="none"
            stroke="#20211e"
            strokeWidth="2"
          />
        ) : (
          <polygon
            points={path([0, 2, 3])}
            fill="#e5e5e1"
            fillOpacity=".6"
            stroke="#20211e"
            strokeWidth="2.5"
          />
        )}
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#c9a84c"
              stroke="#20211e"
              strokeWidth="1"
            />
            <text
              x={230 + (p.x - 230) * 1.12}
              y={193 + (p.y - 193) * 1.12 + 5}
              textAnchor="middle"
            >
              {"PQRST"[i]}
            </text>
          </g>
        ))}
        {turn === 0 && view !== "star" && (
          <>
            <text x="230" y="89" textAnchor="middle">
              36°
            </text>
            <text x="177" y="299" textAnchor="middle">
              72°
            </text>
            <text x="282" y="299" textAnchor="middle">
              72°
            </text>
            <text x="230" y="355" textAnchor="middle">
              side = 1
            </text>
            <text x="283" y="189" transform="rotate(72 283 189)">
              diagonal = φ
            </text>
          </>
        )}
      </svg>
      <div className="lab-controls">
        <div className="chip-row">
          {(["triangle", "star", "rotate"] as const).map(v => (
            <button
              type="button"
              className={`chip ${view === v ? "active" : ""}`}
              aria-pressed={view === v}
              onClick={() => {
                setView(v);
                setTurn(0);
                if (v === "triangle") observe("pentagon", "pentagon-triangle");
                if (v === "star") observe("pentagon", "pentagon-star");
              }}
              key={v}
            >
              {v === "triangle"
                ? "Find the triangle"
                : v === "star"
                  ? "Reveal the star"
                  : "Test symmetry"}
            </button>
          ))}
        </div>
        {view === "rotate" && (
          <div className="range-row">
            <label htmlFor={`${id}-turn`}>
              Rotate about the center <strong>{turn}°</strong>
            </label>
            <input
              id={`${id}-turn`}
              type="range"
              min="0"
              max="360"
              step="72"
              value={turn}
              aria-valuetext={`${turn} degrees, ${turn / 72} fifth-turns`}
              onChange={e => rotate(Number(e.target.value))}
            />
            <button
              type="button"
              className="small-btn"
              onClick={() => rotate((turn + 72) % 360)}
            >
              Turn another 72°
            </button>
          </div>
        )}
        <div className="lab-readout">
          <strong>diagonal ÷ side = φ ≈ {phi.toFixed(6)}</strong>
          <span>
            {view === "rotate"
              ? "Each 72° turn brings the pentagon back onto itself. That is rotational symmetry."
              : view === "star"
                ? "The five diagonals form a star. More golden triangles appear inside it."
                : "Two equal diagonals and one side make a golden triangle: 36°–72°–72°."}
          </span>
        </div>
        <p className="lab-note">
          We use an ideal regular pentagon with equal sides and equal interior
          angles. Its diagonal-to-side relationship equals exactly φ. The
          displayed decimal is a rounded approximation. We select Test symmetry
          and turn the model to check how its outline matches after 72°.
        </p>
      </div>
    </section>
  );
}
