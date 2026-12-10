import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
export type AbacusRow = {
  label: string;
  value: number;
  max: number;
  detail: string;
};
export default function AnalogAbacus({
  rows,
  points,
  onPractice,
}: {
  rows: AbacusRow[];
  points: number;
  onPractice: () => void;
}) {
  const [selected, setSelected] = useState(0);
  const [turns, setTurns] = useState(0);
  const active = rows[selected] || rows[0];
  function crank() {
    setSelected(v => (v + 1) % rows.length);
    setTurns(v => v + 1);
  }
  return (
    <section
      className="analog-abacus"
      aria-label="Manual learning progress mechanism"
    >
      <div className="abacus-top">
        <span className="eyebrow">THE UNDERSTANDING ENGINE</span>
        <span className="abacus-serial">MODEL 01 / HAND-OPERATED</span>
      </div>
      <div className="abacus-body">
        <div className="abacus-rails">
          {rows.map((row, i) => (
            <button
              className={`abacus-rail ${i === selected ? "engaged" : ""}`}
              key={row.label}
              onClick={() => setSelected(i)}
              aria-pressed={i === selected}
              aria-label={`${row.label}: ${row.value} of ${row.max}. Inspect this stage.`}
            >
              <span className="rail-label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="rail-track">
                {Array.from({ length: 7 }, (_, b) => (
                  <span
                    className={`abacus-bead ${b < Math.round((row.value / Math.max(1, row.max)) * 7) ? "charged" : ""}`}
                    key={b}
                  />
                ))}
              </span>
              <span className="rail-count">
                {row.value}/{row.max}
              </span>
            </button>
          ))}
        </div>
        <div className="crank-assembly">
          <button
            className="hand-crank"
            onClick={crank}
            aria-label="Turn the hand crank to inspect the next learning stage"
          >
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              style={{ transform: `rotate(${turns * 52}deg)` }}
            >
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d="M50 7V16"
                  stroke="currentColor"
                  strokeWidth="5"
                  transform={`rotate(${i * 30} 50 50)`}
                />
              ))}
              <circle cx="50" cy="50" r="9" fill="currentColor" />
              <path d="M50 50L78 33" stroke="currentColor" strokeWidth="6" />
              <circle cx="78" cy="33" r="8" fill="#c9a84c" />
            </svg>
          </button>
          <span>TURN TO INSPECT</span>
          <strong>
            {points}
            <small>PRACTICE POINTS</small>
          </strong>
        </div>
      </div>
      <div className="abacus-caption" aria-live="polite">
        <span className="engine-active-label">{active.label}</span>
        <p>{active.detail}</p>
        <span className="engine-caption-note">
          The crank selects a view. Experiments and answers move the evidence.
        </span>
      </div>
      <div className="abacus-bottom">
        <button
          onClick={() => setSelected(v => (v + rows.length - 1) % rows.length)}
          aria-label="Inspect previous learning stage"
        >
          <ChevronLeft size={16} />
        </button>
        <span>OBSERVE → EXPLAIN → RETURN → CONNECT</span>
        <button onClick={crank} aria-label="Inspect next learning stage">
          <ChevronRight size={16} />
        </button>
      </div>
      <button className="abacus-practice" onClick={onPractice}>
        Find the next useful practice <RotateCw size={14} />
      </button>
    </section>
  );
}
