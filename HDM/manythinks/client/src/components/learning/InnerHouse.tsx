import { useEffect, useId, useMemo, useState } from "react";
import {
  binaryValue,
  complementLines,
  linesFromValue,
  reflectLines,
  type SixLines,
} from "@/lib/innerGeometry";
import {
  deepTeas,
  foundTreasures,
  innerSteep,
  isMirror,
  kettleChoice,
  leafFor,
  readShelf,
  INNER_KEY,
  teaLeaves,
  teaRing,
  treasures,
} from "@/lib/innerShelf";

const shelfOrder = [...teaLeaves].sort((a, b) => a.place - b.place);
const dot = (position: number, radius: number) => {
  const angle = ((position * 360) / 64 - 90) * (Math.PI / 180);
  return {
    x: 200 + radius * Math.cos(angle),
    y: 200 + radius * Math.sin(angle),
  };
};

/** The sixty-four teas: pour, turn over, steep again, collect. */
export default function InnerHouse({
  lines,
  onLines,
}: {
  lines: SixLines;
  onLines: (next: SixLines) => void;
}) {
  const id = useId();
  const [poured, setPoured] = useState<number[]>(() => {
    try {
      return readShelf(localStorage.getItem(INNER_KEY));
    } catch {
      return [];
    }
  });
  const [note, setNote] = useState("");
  const value = binaryValue(lines);
  const leaf = leafFor(lines);
  const mirror = isMirror(lines);
  const found = useMemo(() => foundTreasures(poured), [poured]);

  useEffect(() => {
    setPoured(current => {
      if (current.includes(value)) return current;
      const next = [...current, value];
      try {
        localStorage.setItem(INNER_KEY, JSON.stringify(next));
      } catch {
        /* The shelf lasts for this visit when storage is blocked. */
      }
      return next;
    });
  }, [value]);

  function pour(next: SixLines, message: string) {
    onLines(next);
    setNote(message);
  }
  const here = teaRing.indexOf(value);
  const a = dot(here, 150);
  const b = dot((here + 32) % 64, 150);

  return (
    <div className="inner-step tea-house">
      <p>
        You have earned the key to the house. Each of the sixty-four patterns is
        a tea, and each tea comes with a question. Your answer is the only
        ingredient the kettle is missing.
      </p>
      <div className="tea-table">
        <div className="tea-card" aria-live="polite" aria-atomic="true">
          <p className="mono">
            TEA {leaf.place} OF 64 · {leaf.name.toUpperCase()}
          </p>
          <h3>{leaf.tea}</h3>
          <svg
            viewBox="0 0 120 108"
            width="120"
            role="img"
            aria-label={`Lines from the bottom: ${lines.map(l => (l ? "solid" : "broken")).join(", ")}`}
          >
            {lines.map((line, i) => (
              <path
                key={i}
                d={
                  line
                    ? `M 8 ${98 - i * 18} H 112`
                    : `M 8 ${98 - i * 18} H 50 M 70 ${98 - i * 18} H 112`
                }
                stroke="currentColor"
                strokeWidth="8"
              />
            ))}
          </svg>
          <p className="tea-question">{leaf.question}</p>
          {note && <p className="tea-note">{note}</p>}
        </div>
        <svg
          className="tea-ring"
          viewBox="0 0 400 400"
          role="img"
          aria-label={`A ring of sixty-four teas. ${poured.length} poured. Use the list below to choose one by name.`}
        >
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#c9a84c" strokeWidth="2" />
          {teaRing.map((v, p) => {
            const { x, y } = dot(p, 150);
            const t = teaLeaves[v];
            return (
              <g
                key={v}
                className="tea-dot"
                onClick={() =>
                  pour(linesFromValue(v), "You picked this one from the ring.")
                }
              >
                <title>{`${t.place}. ${t.tea}`}</title>
                <circle cx={x} cy={y} r="11" fill="transparent" />
                <circle
                  cx={x}
                  cy={y}
                  r={v === value ? 8 : 5}
                  fill={
                    v === value
                      ? "#c9a84c"
                      : poured.includes(v)
                        ? "currentColor"
                        : "none"
                  }
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
          <text x="200" y="196" textAnchor="middle" fontSize="38" fill="currentColor" stroke="#eeeee8" strokeWidth="10" paintOrder="stroke">
            {poured.length}
          </text>
          <text x="200" y="222" textAnchor="middle" fontSize="14" fill="currentColor" stroke="#eeeee8" strokeWidth="10" paintOrder="stroke">
            of 64 poured
          </text>
        </svg>
      </div>
      <div className="chip-row" role="group" aria-label="Choose the next tea">
        <button
          type="button"
          className="primary-btn"
          onClick={() =>
            pour(
              kettleChoice(),
              "The kettle flipped six fair coins. Each tea had one chance in 64."
            )
          }
        >
          Let the kettle choose
        </button>
        <button
          type="button"
          className="small-btn"
          onClick={() =>
            pour(
              complementLines(lines),
              `Every line changed. ${value} + ${63 - value} = 63.`
            )
          }
        >
          Pour the other half
        </button>
        <button
          type="button"
          className="small-btn"
          onClick={() =>
            pour(
              reflectLines(lines),
              mirror
                ? "Turned over, and it is the same tea. This one is a mirror."
                : "You turned the pattern upside down."
            )
          }
        >
          Turn it upside down
        </button>
        <button
          type="button"
          className="small-btn"
          onClick={() => {
            const next = innerSteep(lines);
            const after = binaryValue(next);
            pour(
              next,
              after === value
                ? "Steeped again, and it stays itself. You are at the bottom of the pot."
                : deepTeas.includes(after) && deepTeas.includes(value)
                  ? "These two steep into each other, back and forth."
                  : "Lines 2, 3, 4 became the lower half. Lines 3, 4, 5 became the upper half."
            );
          }}
        >
          Steep again
        </button>
      </div>
      <label htmlFor={`${id}-tea`}>Or choose a tea by name </label>
      <select
        id={`${id}-tea`}
        value={value}
        onChange={e => pour(linesFromValue(Number(e.target.value)), "")}
      >
        {shelfOrder.map(t => (
          <option key={t.value} value={t.value}>
            {t.place}. {t.tea}
          </option>
        ))}
      </select>

      <h3 className="tea-heading">Treasures found: {found.length} of {treasures.length}</h3>
      <ul className="tea-treasures">
        {treasures.map(t => {
          const open = found.includes(t.id);
          return (
            <li key={t.id}>
              <strong>{open ? `◆ ${t.name}` : "◇ A treasure is waiting"}</strong>
              <span>{open ? t.found : t.hint}</span>
            </li>
          );
        })}
      </ul>

      <details className="inner-step">
        <summary>The triangle hiding in the tea</summary>
        <p>
          Cut the golden triangle, and a smaller copy waits inside. Steep a tea,
          and a smaller pattern waits inside: six lines hold four inner lines,
          and those four fold back into six.
        </p>
        <p>
          The golden triangle can be cut forever. The tea settles after two
          steeps, because only the two middle lines are left to decide. One
          journey keeps going; the other comes home.
        </p>
      </details>
      <details className="inner-step">
        <summary>Four houses, one number</summary>
        <p>
          <strong>The I Ching</strong> has kept sixty-four six-line figures for
          well over two thousand years. The tea names and questions here are
          new. The plain names above them follow the old figures.
        </p>
        <p>
          <strong>Human Design</strong>, received by Ra Uru Hu in 1987, sets the
          same sixty-four around a wheel and calls them gates. The ring above is
          that wheel: start anywhere, look straight across, and every line
          changes. Its body chart has nine centers, and five of them are drawn
          as triangles. Many things can be.
        </p>
        <p>
          <strong>The Gene Keys</strong>, by Richard Rudd, offers one
          contemplation for each of the sixty-four, read at three levels: a
          Shadow, a Gift and a Siddhi. Three points again. The figures facing
          each other across the wheel are called programming partners; here we
          can check that partners always total 63.
        </p>
        <p>
          <strong>DNA</strong> writes with four letters, three at a time: 4 × 4
          × 4 = 64. Two choices six times, or four choices three times: 2⁶ =
          4³. The equal count is arithmetic. Pairing a figure with a codon is a
          choice people make, and each house makes its own.
        </p>
        <p>
          Each house asks different things of the sixty-four. This one serves
          questions and leaves the answers with you.
        </p>
        <ul className="proof-source">
          <li>
            <a href="https://plato.stanford.edu/entries/chinese-change/" target="_blank" rel="noopener noreferrer">
              The I Ching · Stanford Encyclopedia of Philosophy
            </a>
          </li>
          <li>
            <a href="https://jovianarchive.com" target="_blank" rel="noopener noreferrer">
              Human Design · Jovian Archive
            </a>
          </li>
          <li>
            <a href="https://genekeys.com" target="_blank" rel="noopener noreferrer">
              The Gene Keys · Richard Rudd
            </a>
          </li>
        </ul>
      </details>
    </div>
  );
}
