import { useId, useMemo, useRef, useState } from "react";
import {
  PLATONIC_SOLIDS,
  centroid,
  cross,
  dot,
  rotatePoint,
  subtract,
} from "@/lib/solids";
import type { SolidId } from "@/lib/solids";
import { observe } from "@/lib/observe";

const colors = [
  "#a3a3a0",
  "#b5b5b1",
  "#cacac6",
  "#d4d4d0",
  "#dededa",
  "#e5e5e1",
];
const clampPitch = (value: number) => Math.max(-90, Math.min(90, value));
const wrapYaw = (value: number) => ((((value + 180) % 360) + 360) % 360) - 180;

export default function SolidsLab() {
  const id = useId();
  const [selected, setSelected] = useState<SolidId>("cube");
  const seen = useRef(new Set<SolidId>(["cube"]));
  const [seenCount, setSeenCount] = useState(1);
  const [yaw, setYaw] = useState(35);
  const [pitch, setPitch] = useState(22);
  const [wireframe, setWireframe] = useState(false);
  const [numberFaces, setNumberFaces] = useState(false);
  const drag = useRef<{
    x: number;
    y: number;
    yaw: number;
    pitch: number;
  } | null>(null);
  const solid = PLATONIC_SOLIDS.find(item => item.id === selected)!;
  const geometry = useMemo(() => {
    const vertices = solid.vertices.map(point =>
      rotatePoint(point, yaw, pitch)
    );
    const faces = solid.faces
      .map((face, index) => {
        const points = face.map(i => vertices[i]);
        const normal = cross(
          subtract(points[1], points[0]),
          subtract(points[2], points[0])
        );
        return {
          index,
          face,
          center: centroid(points),
          visible: dot(normal, [0, 0, 1]) > 1e-7,
          shade: Math.max(
            0,
            Math.min(
              1,
              dot(normal, [0.35, -0.45, 1]) /
                (Math.hypot(...normal) * Math.hypot(0.35, -0.45, 1))
            )
          ),
        };
      })
      .sort((a, b) => a.center[2] - b.center[2]);
    const visibleEdges = new Set<string>();
    faces
      .filter(face => face.visible)
      .forEach(({ face }) =>
        face.forEach((a, i) => {
          const b = face[(i + 1) % face.length];
          visibleEdges.add([Math.min(a, b), Math.max(a, b)].join(","));
        })
      );
    return { vertices, faces, visibleEdges };
  }, [solid, yaw, pitch]);
  const project = (index: number) =>
    `${260 + geometry.vertices[index][0] * 126},${168 - geometry.vertices[index][1] * 126}`;
  const v = solid.vertices.length;
  const e = solid.edges.length;
  const f = solid.faces.length;

  return (
    <section className="lab" aria-labelledby={`${id}-heading`}>
      <div className="lab-topline">
        <h3 id={`${id}-heading`}>The five regular solids</h3>
        <span className="chip">3D geometry · 2D projection</span>
      </div>
      <div
        className="lab-controls"
        role="group"
        aria-label="Choose a Platonic solid"
        style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
      >
        {PLATONIC_SOLIDS.map(item => (
          <button
            key={item.id}
            type="button"
            className={`chip${selected === item.id ? " active" : ""}`}
            aria-pressed={selected === item.id}
            onClick={() => {
              setSelected(item.id);
              seen.current.add(item.id);
              setSeenCount(seen.current.size);
              if (seen.current.size === PLATONIC_SOLIDS.length) {
                observe("solids", "solid-all");
              }
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <svg
        className="demo-svg"
        viewBox="0 0 520 330"
        width="520"
        height="330"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          cursor: "grab",
          touchAction: "pan-y",
        }}
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
        onPointerDown={event => {
          if (event.button !== 0) return;
          drag.current = { x: event.clientX, y: event.clientY, yaw, pitch };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (!drag.current) return;
          setYaw(
            wrapYaw(drag.current.yaw + (event.clientX - drag.current.x) * 0.6)
          );
          setPitch(
            clampPitch(
              drag.current.pitch + (event.clientY - drag.current.y) * 0.6
            )
          );
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <title id={`${id}-title`}>
          {solid.name}: {f} faces, {e} edges, {v} vertices
        </title>
        <desc id={`${id}-description`}>
          An orthographic projection of a mathematically constructed
          three-dimensional {solid.name.toLowerCase()}. Drag, use arrow keys
          when focused, or use the labelled rotation sliders. {solid.atVertex}{" "}
          {solid.polygon} meet at each vertex.
        </desc>
        <rect width="520" height="330" rx="18" fill="#f9f8f4" />
        {!wireframe &&
          geometry.faces.map(({ index, face, center, visible, shade }) => (
            <g key={index}>
              <polygon
                points={face.map(project).join(" ")}
                fill={colors[Math.round(shade * (colors.length - 1))]}
                stroke="#20211e"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {numberFaces && visible && (
                <text
                  x={260 + center[0] * 126}
                  y={168 - center[1] * 126}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#20211e"
                  fontSize="17"
                  fontWeight="700"
                  stroke="#f9f8f4"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {index + 1}
                </text>
              )}
            </g>
          ))}
        {wireframe &&
          solid.edges.map(([a, b]) => {
            const visible = geometry.visibleEdges.has([a, b].join(","));
            return (
              <line
                key={`${a}-${b}`}
                x1={260 + geometry.vertices[a][0] * 126}
                y1={168 - geometry.vertices[a][1] * 126}
                x2={260 + geometry.vertices[b][0] * 126}
                y2={168 - geometry.vertices[b][1] * 126}
                stroke="#20211e"
                strokeWidth={visible ? 2.8 : 1.8}
                strokeDasharray={visible ? undefined : "5 5"}
                opacity={visible ? 1 : 0.45}
              />
            );
          })}
        {wireframe &&
          geometry.vertices.map((point, index) => (
            <circle
              key={index}
              cx={260 + point[0] * 126}
              cy={168 - point[1] * 126}
              r="3.5"
              fill="#c9a84c"
            />
          ))}
        <rect x="15" y="14" width="125" height="31" rx="8" fill="#20211e" />
        <text x="27" y="35" fill="#f9f8f4" fontSize="14" fontWeight="700">
          {f} total faces
        </text>
        <text x="260" y="317" textAnchor="middle" fill="#20211e" fontSize="13">
          Orthographic view of a solid in three dimensions
        </text>
      </svg>
      <div className="lab-controls">
        <div className="range-row">
          <label htmlFor={`${id}-yaw`}>Turn (yaw)</label>
          <input
            id={`${id}-yaw`}
            type="range"
            min="-180"
            max="180"
            step="1"
            value={yaw}
            aria-valuetext={`${Math.round(yaw)} degrees`}
            onChange={event => setYaw(Number(event.target.value))}
          />
          <output htmlFor={`${id}-yaw`}>{Math.round(yaw)}°</output>
        </div>
        <div className="range-row">
          <label htmlFor={`${id}-pitch`}>Tilt (pitch)</label>
          <input
            id={`${id}-pitch`}
            type="range"
            min="-90"
            max="90"
            step="1"
            value={pitch}
            aria-valuetext={`${Math.round(pitch)} degrees`}
            onChange={event => setPitch(Number(event.target.value))}
          />
          <output htmlFor={`${id}-pitch`}>{Math.round(pitch)}°</output>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={wireframe}
              onChange={event => setWireframe(event.target.checked)}
            />{" "}
            Wireframe (hidden edges dashed)
          </label>
          <label>
            <input
              type="checkbox"
              checked={numberFaces}
              disabled={wireframe}
              onChange={event => setNumberFaces(event.target.checked)}
            />{" "}
            Number visible faces
          </label>
          <button
            type="button"
            className="small-btn"
            onClick={() => {
              setYaw(35);
              setPitch(22);
            }}
          >
            Reset view
          </button>
        </div>
      </div>
      <div className="lab-readout" aria-live="polite" aria-atomic="true">
        <strong>{solid.name}</strong> · {f} faces · {e} edges · {v} vertices
        <br />
        {solid.polygon}; {solid.atVertex} meet at every vertex.
        <br />
        <strong>
          Euler check: V − E + F = {v} − {e} + {f} = {v - e + f}
        </strong>
        <span>
          V counts vertices, E counts edges, and F counts faces. Euler’s
          relation gives 2 for every convex polyhedron. It checks these counts;
          the Platonic definition also requires congruent regular faces and the
          same face count at every vertex.
        </span>
        <span>
          Viewed {seenCount} of 5 solids. The cube is our starting model; we
          select each other solid to compare its faces and corners.
        </span>
      </div>
      <p className="lab-note">
        The picture is a 2D projection of an actual 3D mathematical model, with
        nearer faces covering farther ones. Rotate it to see faces that are
        hidden. Gray shading follows face direction to help us read depth. The
        sliders turn the solid too.
      </p>
      <dl className="lab-note">
        <div>
          <dt style={{ display: "inline", fontWeight: 700 }}>Regular: </dt>
          <dd style={{ display: "inline", margin: 0 }}>
            every face is the same regular polygon (equal sides and angles),
            and every corner has the same arrangement.
          </dd>
        </div>
        <div>
          <dt style={{ display: "inline", fontWeight: 700 }}>Congruent: </dt>
          <dd style={{ display: "inline", margin: 0 }}>
            all faces have exactly the same shape and size.
          </dd>
        </div>
        <div>
          <dt style={{ display: "inline", fontWeight: 700 }}>Convex: </dt>
          <dd style={{ display: "inline", margin: 0 }}>
            a segment joining any two points in the solid stays entirely inside
            the solid.
          </dd>
        </div>
      </dl>
      <p className="lab-note">
        {selected === "dodecahedron" || selected === "icosahedron"
          ? "Golden ratio φ = (1 + √5)/2 ≈ 1.618: it appears in a regular pentagon’s diagonal-to-side ratio and in the exact coordinate constructions of the dodecahedron and icosahedron shown here."
          : "This solid uses simpler coordinates. Golden ratio φ appears in regular pentagons and in the coordinate constructions of the dodecahedron and icosahedron. Each solid has its own geometric construction."}
      </p>
    </section>
  );
}
