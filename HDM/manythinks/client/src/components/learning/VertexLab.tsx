import { useId, useMemo, useState } from "react";
import { observe } from "@/lib/observe";

const polygons: Record<number, string> = {
  3: "Equilateral triangles",
  4: "Squares",
  5: "Regular pentagons",
  6: "Regular hexagons",
};
const candidates = [
  { sides: 3, count: 3, name: "Tetrahedron" },
  { sides: 4, count: 3, name: "Cube" },
  { sides: 3, count: 4, name: "Octahedron" },
  { sides: 5, count: 3, name: "Dodecahedron" },
  { sides: 3, count: 5, name: "Icosahedron" },
];
const colors = ["#e5e5e1", "#cacac6", "#b3b3af"];
const center = [260, 174] as const;
function polar(angle: number, radius: number): [number, number] {
  const radians = ((angle - 90) * Math.PI) / 180;
  return [
    center[0] + radius * Math.cos(radians),
    center[1] + radius * Math.sin(radians),
  ];
}
function sectorPath(
  start: number,
  end: number,
  outer: number,
  inner = 0
): string {
  const a = polar(start, outer);
  const b = polar(end, outer);
  const large = end - start > 180 ? 1 : 0;
  if (!inner)
    return `M ${center.join(" ")} L ${a.join(" ")} A ${outer} ${outer} 0 ${large} 1 ${b.join(" ")} Z`;
  const c = polar(end, inner);
  const d = polar(start, inner);
  return `M ${a.join(" ")} A ${outer} ${outer} 0 ${large} 1 ${b.join(" ")} L ${c.join(" ")} A ${inner} ${inner} 0 ${large} 0 ${d.join(" ")} Z`;
}

export default function VertexLab() {
  const id = useId();
  const [sides, setSides] = useState(3);
  const [count, setCount] = useState(3);
  const angle = ((sides - 2) * 180) / sides;
  const total = count * angle;
  const remaining = 360 - total;
  const candidate = candidates.find(
    item => item.sides === sides && item.count === count
  );
  const status =
    remaining > 0
      ? "A convex corner is possible"
      : remaining === 0
        ? "Flat meeting — exactly 360°"
        : "Angle total exceeds the convex-corner limit";
  const inspectCorner = (nextSides: number, nextCount: number) => {
    const sum = nextCount * (((nextSides - 2) * 180) / nextSides);
    setSides(nextSides);
    setCount(nextCount);
    observe(
      "five",
      sum < 360
        ? "corner-possible"
        : sum === 360
          ? "corner-flat"
          : "corner-excess"
    );
  };
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const start = index * angle;
        const end = start + angle;
        const parts: {
          index: number;
          start: number;
          end: number;
          ring: boolean;
        }[] = [];
        if (start < 360)
          parts.push({ index, start, end: Math.min(end, 360), ring: false });
        if (end > 360)
          parts.push({
            index,
            start: Math.max(start, 360) - 360,
            end: end - 360,
            ring: true,
          });
        return parts;
      }).flat(),
    [angle, count]
  );
  const format = (value: number) =>
    Number.isInteger(value) ? String(value) : value.toFixed(1);

  return (
    <section className="lab" aria-labelledby={`${id}-heading`}>
      <div className="lab-topline">
        <h3 id={`${id}-heading`}>Can these faces make a corner?</h3>
        <span className="chip">The 360° test</span>
      </div>
      <div
        className="lab-controls"
        style={{ display: "flex", flexWrap: "wrap", gap: 16 }}
      >
        <label
          htmlFor={`${id}-polygon`}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>Regular face</span>
          <select
            id={`${id}-polygon`}
            value={sides}
            onChange={event => inspectCorner(Number(event.target.value), count)}
          >
            {[3, 4, 5, 6].map(p => (
              <option key={p} value={p}>
                {polygons[p]} ({p} sides)
              </option>
            ))}
          </select>
        </label>
        <label
          htmlFor={`${id}-count`}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span>Faces at a vertex</span>
          <select
            id={`${id}-count`}
            value={count}
            onChange={event => inspectCorner(sides, Number(event.target.value))}
          >
            {[3, 4, 5, 6].map(n => (
              <option key={n} value={n}>
                {n} faces
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="lab-controls"
        role="group"
        aria-label="Compare the three angle-sum cases"
      >
        <button
          type="button"
          className="small-btn"
          onClick={() => inspectCorner(3, 3)}
        >
          Corner: 3 triangles
        </button>
        <button
          type="button"
          className="small-btn"
          onClick={() => inspectCorner(3, 6)}
        >
          Flat: 6 triangles
        </button>
        <button
          type="button"
          className="small-btn"
          onClick={() => inspectCorner(6, 4)}
        >
          Excess: 4 hexagons
        </button>
      </div>
      <svg
        className="demo-svg"
        viewBox="0 0 520 350"
        width="520"
        height="350"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>
          {count} {polygons[sides].toLowerCase()} at a corner: {format(total)}{" "}
          degrees
        </title>
        <desc id={`${id}-description`}>
          Each numbered sector is one polygon’s interior angle, {format(angle)}{" "}
          degrees. The total is {format(total)} degrees.{" "}
          {remaining > 0
            ? `${format(remaining)} degrees remain, allowing a convex corner.`
            : remaining === 0
              ? "The sectors fill one full turn exactly, giving a flat arrangement."
              : `${format(-remaining)} degrees exceed a full turn. Excess sectors are shown in an outer band to keep them readable; at the same vertex they would overlap.`}{" "}
          This angle diagram places face angles around one shared vertex.
        </desc>
        <rect width="520" height="350" rx="18" fill="#f9f8f4" />
        <text x="20" y="25" fill="#20211e" fontSize="14">
          One sector = one interior angle = {format(angle)}°
        </text>
        {remaining > 0 && (
          <path
            d={sectorPath(total, 360, 103)}
            fill="#f9f8f4"
            stroke="#20211e"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
        )}
        {pieces.map((piece, index) => {
          const label = polar(
            (piece.start + piece.end) / 2,
            piece.ring ? 128 : 65
          );
          return (
            <g key={index}>
              <path
                d={sectorPath(
                  piece.start,
                  piece.end,
                  piece.ring ? 142 : 103,
                  piece.ring ? 114 : 0
                )}
                fill={colors[piece.index % colors.length]}
                stroke="#20211e"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              {piece.end - piece.start >= 24 && (
                <text
                  x={label[0]}
                  y={label[1]}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="15"
                  fontWeight="700"
                  fill="#20211e"
                >
                  {piece.index + 1}
                </text>
              )}
            </g>
          );
        })}
        {remaining > 0 &&
          (() => {
            const label = polar(total + remaining / 2, 66);
            return (
              <text
                x={label[0]}
                y={label[1]}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#20211e"
                fontSize="14"
                fontWeight="700"
              >
                {format(remaining)}° gap
              </text>
            );
          })()}
        <circle cx={center[0]} cy={center[1]} r="4" fill="#c9a84c" />
        <text x="260" y="340" textAnchor="middle" fill="#20211e" fontSize="13">
          {remaining < 0
            ? "Outer band records excess angle at the same vertex"
            : "A full turn around the central vertex is 360°"}
        </text>
      </svg>
      <div className="lab-readout" aria-live="polite" aria-atomic="true">
        Interior angle = (p − 2) × 180° / p = ({sides} − 2) × 180° / {sides} ={" "}
        <strong>{format(angle)}°</strong>
        <br />
        Total = {count} × {format(angle)}° = <strong>{format(total)}°</strong>
        <br />
        Angular deficit (curvature remaining) = 360° − {format(total)}° ={" "}
        <strong>
          {remaining > 0 ? "+" : ""}
          {format(remaining)}°
        </strong>
        <br />
        <strong>
          {status}
          {candidate ? `: ${candidate.name}` : ""}.
        </strong>
        {candidate && (
          <>
            <br />
            The gaps of a whole solid always total 720°. 720° ÷{" "}
            {format(remaining)}° = <strong>{720 / remaining} corners</strong> on
            the {candidate.name.toLowerCase()}.
          </>
        )}
      </div>
      <p className="lab-note">
        {remaining > 0
          ? "Less than 360° leaves a gap in the flat angle diagram. The faces can lift out of the plane to close that gap into a convex corner. The positive angular deficit measures concentrated curvature at the vertex."
          : remaining === 0
            ? "Exactly 360° fills the full turn: the faces fit flat around the vertex. A strictly convex Platonic corner requires a positive angular deficit, so its angle total must be below 360°."
            : "More than 360° makes the face angles overlap in the plane. The outer band records that excess at the same vertex. A convex corner requires a total strictly below 360°."}
      </p>
      <p className="lab-note">
        <strong>At least three polygons must meet at every vertex.</strong> For
        identical regular faces, and the same number meeting everywhere, only
        five pairs (sides per face, faces per vertex) have a total below 360°.
      </p>
      <div
        className="lab-controls"
        role="group"
        aria-label="Explore the five Platonic combinations"
        style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
      >
        {candidates.map(item => {
          const active = item.sides === sides && item.count === count;
          return (
            <button
              key={item.name}
              type="button"
              className={`chip${active ? " active" : ""}`}
              aria-pressed={active}
              onClick={() => {
                inspectCorner(item.sides, item.count);
              }}
            >
              {item.name} ({item.sides}, {item.count})
            </button>
          );
        })}
      </div>
      <p className="lab-note">
        These are exactly the five possible regular convex Platonic
        combinations: (3, 3), (3, 4), (3, 5), (4, 3), and (5, 3). Six triangles
        already make 360°; three hexagons do too. More faces, or polygons with
        more than six sides, increase the angle sum. These five combinations
        exhaust the pairs that stay below 360°; each is realized by its named
        solid. We count changes of size and orientation as the same solid type.
      </p>
    </section>
  );
}
