import { useId, useState } from "react";
import {
  balanceProjection,
  fitPoints,
  hingeEndpoint,
  parallelogram,
} from "@/lib/geometry";
import { observe } from "@/lib/observe";

export type MechanicsLabProps = { mode?: "hinge" | "brace" | "balance" };
const ink = "#20211e",
  green = "#e5e5e1",
  blue = "#cacac6",
  coral = "#c9a84c",
  cream = "#f9f8f4";
const fmt = (n: number) => n.toFixed(2);

export default function MechanicsLab({ mode = "hinge" }: MechanicsLabProps) {
  const id = useId();
  const [angle, setAngle] = useState(55);
  const [shear, setShear] = useState(0.35);
  const [braced, setBraced] = useState(false);
  const [stance, setStance] = useState(0.8);
  const [lean, setLean] = useState(0.3);
  const arm = hingeEndpoint(angle);
  const pivot = { x: 180, y: 262 };
  const end = { x: pivot.x + arm.x * 140, y: pivot.y + arm.y * 140 };
  const arcEnd = { x: pivot.x + arm.x * 60, y: pivot.y + arm.y * 60 };
  const linkage = parallelogram(shear);
  const map = fitPoints(linkage.vertices, 480, 340, 64);
  const corners = linkage.vertices.map(map);
  const balance = balanceProjection(stance, lean);
  const centerX = 240 + balance.center.x * 160;
  const bodyX = 240 + lean * 160;
  const footprintWidth = stance * 160;
  const title =
    mode === "hinge"
      ? "A point becomes a pivot"
      : mode === "brace"
        ? "Four bars. Add one constraint."
        : "Where does the weight land?";
  const summary =
    mode === "hinge"
      ? `Angle ${angle} degrees. Arm AB remains 1 unit long.`
      : mode === "brace"
        ? `${braced ? "Brace fixes the shape" : "Pins allow racking"}. Top-edge shift approximately ${fmt(shear)} units; bar lengths stay fixed.`
        : `Center-of-mass projection ${balance.status === "inside" ? "inside support: static support possible" : balance.status === "edge" ? "on the edge: tipping boundary" : "outside support: tips in this model"}.`;
  const changeAngle = (value: number) => {
    if (value === angle) return;
    setAngle(value);
    observe("joints", "hinge-change");
  };
  const changeBalance = (control: "stance" | "lean", value: number) => {
    if (value === (control === "stance" ? stance : lean)) return;
    if (control === "stance") setStance(value);
    else setLean(value);
    observe("joints", "balance-change");
  };

  return (
    <section className="lab" aria-labelledby={`${id}-title`}>
      <div className="lab-topline">
        <h3 id={`${id}-title`}>{title}</h3>
        <span className="chip">
          {mode === "balance" ? "Ideal static model" : "Ideal rigid links"}
        </span>
      </div>
      <svg
        className="demo-svg"
        viewBox="0 0 480 340"
        role="img"
        aria-labelledby={`${id}-svg-title`}
        style={{ width: "100%", height: "auto" }}
      >
        <title id={`${id}-svg-title`}>{summary}</title>
        {mode === "hinge" && (
          <>
            <line
              x1={pivot.x}
              y1={pivot.y}
              x2={320}
              y2={pivot.y}
              stroke={ink}
              strokeWidth={2}
              strokeDasharray="5 5"
            />
            <path
              d={`M ${pivot.x + 60} ${pivot.y} A 60 60 0 0 0 ${arcEnd.x} ${arcEnd.y}`}
              fill="none"
              stroke={coral}
              strokeWidth={3}
            />
            <line
              x1={pivot.x}
              y1={pivot.y}
              x2={end.x}
              y2={end.y}
              stroke={blue}
              strokeWidth={16}
              strokeLinecap="round"
            />
            <line
              x1={pivot.x}
              y1={pivot.y}
              x2={end.x}
              y2={end.y}
              stroke={ink}
              strokeWidth={2}
            />
            <circle
              cx={pivot.x}
              cy={pivot.y}
              r={7}
              fill={coral}
              stroke={ink}
              strokeWidth={2}
            />
            <circle cx={end.x} cy={end.y} r={5} fill={coral} />
            <g fill={ink} fontFamily="inherit" fontSize={15}>
              <text x={pivot.x - 10} y={pivot.y + 29}>
                A: pivot
              </text>
              <text x={end.x + 10} y={end.y - 12}>
                B
              </text>
              <text
                x={(pivot.x + end.x) / 2 - 12}
                y={(pivot.y + end.y) / 2 - 22}
              >
                AB = 1 u
              </text>
              <text x={327} y={pivot.y + 5}>
                reference
              </text>
              <text x={240} y={55} textAnchor="middle">
                {angle}° at A
              </text>
            </g>
          </>
        )}
        {mode === "brace" && (
          <>
            <polygon
              points={corners.map(p => `${p.x},${p.y}`).join(" ")}
              fill={cream}
              stroke={blue}
              strokeWidth={12}
              strokeLinejoin="round"
            />
            <polygon
              points={corners.map(p => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke={ink}
              strokeWidth={2}
            />
            {braced && (
              <line
                x1={corners[0].x}
                y1={corners[0].y}
                x2={corners[2].x}
                y2={corners[2].y}
                stroke={coral}
                strokeWidth={3}
              />
            )}
            {corners.map((p, i) => (
              <g key={i}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6}
                  fill={green}
                  stroke={ink}
                  strokeWidth={2}
                />
                <text
                  x={p.x + (i === 0 || i === 3 ? -20 : 14)}
                  y={p.y + (i < 2 ? 22 : -12)}
                  fill={ink}
                  fontSize={15}
                >
                  {["A", "B", "C", "D"][i]}
                </text>
              </g>
            ))}
            <g
              fill={ink}
              fontSize={15}
              fontFamily="inherit"
              textAnchor="middle"
            >
              <text x={(corners[0].x + corners[1].x) / 2} y={corners[0].y + 28}>
                AB = 2 u
              </text>
              <text x={(corners[2].x + corners[3].x) / 2} y={corners[3].y - 25}>
                CD = 2 u
              </text>
              <text x={240} y={28}>
                {braced
                  ? "Diagonal AC fixes this shape"
                  : "Pin joints can rotate"}
              </text>
            </g>
          </>
        )}
        {mode === "balance" && (
          <>
            <rect
              x={240 - footprintWidth / 2}
              y={142}
              width={footprintWidth}
              height={96}
              fill={green}
              fillOpacity={0.55}
              stroke={ink}
              strokeWidth={2}
            />
            <line
              x1={55}
              y1={190}
              x2={425}
              y2={190}
              stroke={ink}
              strokeDasharray="4 5"
            />
            <circle
              cx={240}
              cy={190}
              r={10}
              fill={blue}
              stroke={ink}
              strokeWidth={2}
            />
            <circle
              cx={bodyX}
              cy={190}
              r={12}
              fill={blue}
              stroke={ink}
              strokeWidth={2}
            />
            <line x1={bodyX} y1={190} x2={bodyX} y2={106} stroke={ink} />
            <circle
              cx={centerX}
              cy={190}
              r={7}
              fill={balance.status === "inside" ? green : coral}
              stroke={ink}
              strokeWidth={2}
            />
            <line x1={centerX} y1={199} x2={centerX} y2={271} stroke={ink} />
            <g
              fill={ink}
              fontSize={15}
              fontFamily="inherit"
              textAnchor="middle"
            >
              <text x={240} y={36}>
                Top view: rectangular support footprint
              </text>
              <text x={240} y={62}>
                Base: 1 kg at x = 0
              </text>
              <text x={bodyX} y={94}>
                Body: 2 kg
              </text>
              <text x={centerX} y={291}>
                COM projection: {fmt(balance.center.x)} m
              </text>
              <text x={240} y={321}>
                Footprint: {fmt(stance)} m × 0.60 m
              </text>
            </g>
          </>
        )}
      </svg>
      <div className="lab-controls">
        {mode === "hinge" && (
          <label className="range-row" htmlFor={`${id}-angle`}>
            <span>Angle at pivot A</span>
            <input
              id={`${id}-angle`}
              type="range"
              min={0}
              max={180}
              step={1}
              value={angle}
              aria-valuetext={`${angle} degrees`}
              onChange={event => changeAngle(Number(event.target.value))}
            />
            <output htmlFor={`${id}-angle`}>{angle}°</output>
          </label>
        )}
        {mode === "brace" && (
          <>
            <label className="range-row" htmlFor={`${id}-shear`}>
              <span>Top-edge shift</span>
              <input
                id={`${id}-shear`}
                type="range"
                min={-1.1}
                max={1.1}
                step={0.05}
                value={shear}
                disabled={braced}
                aria-valuetext={`${fmt(shear)} length units${braced ? ", locked by brace" : ""}`}
                onChange={event => {
                  if (!braced) setShear(Number(event.target.value));
                }}
              />
              <output htmlFor={`${id}-shear`}>{fmt(shear)} u</output>
            </label>
            <button
              type="button"
              className="primary-btn"
              aria-pressed={braced}
              onClick={() => {
                if (!braced) observe("joints", "brace-on");
                setBraced(!braced);
              }}
            >
              {braced ? "Remove diagonal brace" : "Add diagonal brace"}
            </button>
          </>
        )}
        {mode === "balance" && (
          <>
            <label className="range-row" htmlFor={`${id}-stance`}>
              <span>Stance / footprint width</span>
              <input
                id={`${id}-stance`}
                type="range"
                min={0.4}
                max={1.4}
                step={0.05}
                value={stance}
                aria-valuetext={`${fmt(stance)} metres`}
                onChange={event =>
                  changeBalance("stance", Number(event.target.value))
                }
              />
              <output htmlFor={`${id}-stance`}>{fmt(stance)} m</output>
            </label>
            <label className="range-row" htmlFor={`${id}-lean`}>
              <span>Body lean / horizontal offset</span>
              <input
                id={`${id}-lean`}
                type="range"
                min={-0.9}
                max={0.9}
                step={0.05}
                value={lean}
                aria-valuetext={`${fmt(lean)} metres`}
                onChange={event =>
                  changeBalance("lean", Number(event.target.value))
                }
              />
              <output htmlFor={`${id}-lean`}>{fmt(lean)} m</output>
            </label>
            <button
              type="button"
              className="small-btn"
              onClick={() => changeBalance("lean", 0)}
            >
              Center the body
            </button>
          </>
        )}
      </div>
      <div className="lab-readout">
        <p aria-live="polite" aria-atomic="true">
          <strong>{summary}</strong>
        </p>
        {mode === "brace" && (
          <p>
            AB = CD = 2 u; BC = DA = 1.5 u. Diagonal AC ≈{" "}
            {fmt(linkage.diagonal)} u.
            {braced
              ? " Its current length is now fixed."
              : " Its length changes as the frame racks (leans sideways)."}
          </p>
        )}
        {mode === "balance" && (
          <p>
            Center of mass (COM), horizontal position x_COM = (1 × 0 + 2 ×{" "}
            {fmt(lean)}) / 3 ≈ {fmt(balance.center.x)} m. Side-edge margin ≈{" "}
            {fmt(balance.margin)} m; negative means outside.
          </p>
        )}
        <p>Decimal readouts are rounded measurements of this ideal model.</p>
      </div>
      <p className="lab-note">
        {mode === "hinge"
          ? "A point marks an exact location with zero dimensions. Segment AB joins two endpoints in a straight path. An angle measures the turn between two directions at a shared point. We rotate AB around A while its length stays 1 unit. Degrees measure the angle; length units measure AB."
          : mode === "brace"
            ? "Four rigid bars joined by ideal pins form a parallelogram. Side lengths stay fixed while angles change. We attach a rigid diagonal at the current position to fix its length and lock this toy linkage. We remove it to rack the frame again. This model uses perfectly rigid bars and freely rotating, precise pin joints."
            : "COM means center of mass; x_COM is its horizontal position. m means metres for length, and kg means kilograms for mass. This toy model has a rigid 1 kg base at x = 0 and a 2 kg body at x = lean, both at y = 0. Stance sets a continuous rectangular support footprint with depth 0.60 m. We assume uniform gravity, flat ground, static equilibrium, and gravity as the sole applied load. A COM projection strictly inside allows static support; the edge is the tipping boundary. These results describe the simplified toy model. Human balance and safety require a fuller assessment of forces, movement, and ground contact."}
      </p>
    </section>
  );
}
