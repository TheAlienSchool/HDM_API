import { useId, useMemo, useState } from "react";
import {
  centroid,
  cross,
  cubeNetPanels,
  rotatePoint,
  subtract,
} from "@/lib/solids";
import type { Vec3 } from "@/lib/solids";
import { observe } from "@/lib/observe";

export default function NetLab() {
  const id = useId();
  const [fold, setFold] = useState(0);
  const [yaw, setYaw] = useState(-28);
  const [pitch, setPitch] = useState(58);
  const scene = useMemo(() => {
    const panels = cubeNetPanels(fold)
      .map(panel => {
        const vertices = panel.vertices.map(point =>
          rotatePoint(point, yaw, pitch)
        );
        const center = centroid(vertices);
        const normal = cross(
          subtract(vertices[1], vertices[0]),
          subtract(vertices[2], vertices[0])
        );
        return { ...panel, vertices, center, visible: normal[2] > 1e-7 };
      })
      .sort((a, b) => a.center[2] - b.center[2]);
    const points = panels.flatMap(panel => panel.vertices);
    const xs = points.map(point => point[0]);
    const ys = points.map(point => point[1]);
    const minX = Math.min(...xs),
      maxX = Math.max(...xs);
    const minY = Math.min(...ys),
      maxY = Math.max(...ys);
    const scale = Math.min(
      430 / Math.max(maxX - minX, 0.1),
      236 / Math.max(maxY - minY, 0.1),
      96
    );
    return {
      panels,
      scale,
      centerX: (minX + maxX) / 2,
      centerY: (minY + maxY) / 2,
    };
  }, [fold, yaw, pitch]);
  const project = (point: Vec3): [number, number] => [
    260 + (point[0] - scene.centerX) * scene.scale,
    170 - (point[1] - scene.centerY) * scene.scale,
  ];
  const status =
    fold === 0 ? "Flat net" : fold === 1 ? "Closed cube" : "Folding in 3D";
  const foldDegrees = Math.round(fold * 90);
  const setStage = (value: number) => {
    setFold(value);
    if (value === 0) observe("solids", "net-flat");
    if (value === 1) observe("solids", "net-closed");
  };

  return (
    <section className="lab" aria-labelledby={`${id}-heading`}>
      <div className="lab-topline">
        <h3 id={`${id}-heading`}>From a net to a cube</h3>
        <span className="chip">Six squares · five hinges</span>
      </div>
      <p className="lab-note">
        A <strong>net</strong> is a flat arrangement of polygons that folds
        along shared edges to make a solid’s surface. Each panel covers a
        distinct face of the closed solid; neighboring faces share their edges.
      </p>
      <svg
        className="demo-svg"
        viewBox="0 0 520 330"
        width="520"
        height="330"
        style={{ width: "100%", height: "auto", display: "block" }}
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>
          Cube net: {status.toLowerCase()}, hinges at {foldDegrees} degrees
        </title>
        <desc id={`${id}-description`}>
          An orthographic projection of six square panels. Four walls rotate
          around the base edges; the lid rotates around the far edge of the back
          wall and moves with that wall. At zero percent all squares lie in one
          plane. At one hundred percent they form a cube. Every panel stays the
          same size.
        </desc>
        <rect width="520" height="330" rx="18" fill="#f9f8f4" />
        <line
          x1="22"
          y1="27"
          x2="53"
          y2="27"
          stroke="#20211e"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <text x="61" y="31" fill="#20211e" fontSize="13">
          Shared-edge hinge
        </text>
        {scene.panels.map(panel => {
          const [x, y] = project(panel.center);
          const hinges: [number, number][] =
            panel.name === "Base"
              ? [
                  [0, 1],
                  [1, 2],
                  [2, 3],
                  [3, 0],
                ]
              : panel.name === "Back"
                ? [[1, 2]]
                : [];
          return (
            <g key={panel.name}>
              <polygon
                points={panel.vertices
                  .map(point => project(point).join(","))
                  .join(" ")}
                fill={panel.color}
                stroke="#20211e"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {hinges.map(([a, b]) => {
                const start = project(panel.vertices[a]);
                const end = project(panel.vertices[b]);
                return (
                  <g key={`${a}-${b}`}>
                    <line
                      x1={start[0]}
                      y1={start[1]}
                      x2={end[0]}
                      y2={end[1]}
                      stroke="#f9f8f4"
                      strokeWidth="4"
                    />
                    <line
                      x1={start[0]}
                      y1={start[1]}
                      x2={end[0]}
                      y2={end[1]}
                      stroke="#20211e"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                    />
                  </g>
                );
              })}
              {(panel.visible || fold < 0.85) && (
                <text
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="13"
                  fontWeight="700"
                  fill="#20211e"
                  stroke={panel.color}
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {panel.name}
                </text>
              )}
            </g>
          );
        })}
        <text x="260" y="318" textAnchor="middle" fill="#20211e" fontSize="13">
          Orthographic projection of rigid 3D panels
        </text>
      </svg>
      <div className="lab-controls">
        <div className="range-row">
          <label htmlFor={`${id}-fold`}>Fold the net</label>
          <input
            id={`${id}-fold`}
            type="range"
            min="0"
            max="100"
            step="1"
            value={Math.round(fold * 100)}
            onChange={event => setStage(Number(event.target.value) / 100)}
            aria-valuetext={`${Math.round(fold * 100)} percent folded; each hinge ${foldDegrees} degrees`}
          />
          <output htmlFor={`${id}-fold`}>{Math.round(fold * 100)}%</output>
        </div>
        <div
          role="group"
          aria-label="Set the fold stage"
          style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
        >
          <button
            type="button"
            className="small-btn"
            aria-pressed={fold === 0}
            onClick={() => setStage(0)}
          >
            Flat net
          </button>
          <button
            type="button"
            className="small-btn"
            aria-pressed={fold === 0.5}
            onClick={() => setStage(0.5)}
          >
            Half folded
          </button>
          <button
            type="button"
            className="primary-btn"
            aria-pressed={fold === 1}
            onClick={() => setStage(1)}
          >
            Close the cube
          </button>
        </div>
        <div className="range-row">
          <label htmlFor={`${id}-yaw`}>View turn</label>
          <input
            id={`${id}-yaw`}
            type="range"
            min="-180"
            max="180"
            step="1"
            value={yaw}
            onChange={event => setYaw(Number(event.target.value))}
            aria-valuetext={`${yaw} degrees`}
          />
          <output htmlFor={`${id}-yaw`}>{yaw}°</output>
        </div>
        <div className="range-row">
          <label htmlFor={`${id}-pitch`}>View tilt</label>
          <input
            id={`${id}-pitch`}
            type="range"
            min="-80"
            max="80"
            step="1"
            value={pitch}
            onChange={event => setPitch(Number(event.target.value))}
            aria-valuetext={`${pitch} degrees`}
          />
          <output htmlFor={`${id}-pitch`}>{pitch}°</output>
        </div>
      </div>
      <div className="lab-readout" aria-live="polite" aria-atomic="true">
        <strong>{status}</strong> · Each hinge: {(fold * 90).toFixed(1)}° of 90°
        <br />
        6 congruent squares · every side remains 2 model units.
        <br />
        {fold === 1
          ? "The surface closes into a cube: 6 faces, 12 edges, 8 vertices."
          : "The base stays fixed; four walls lift and the attached lid folds with its wall."}
      </div>
      <p className="lab-note">
        <strong>Folding preserves each panel:</strong> a hinge rotates two
        panels around their shared edge. Every panel retains its side lengths
        and angles. The view automatically fits the drawing, so screen size
        changes while the model’s dimensions stay fixed.
      </p>
      <p className="lab-note">
        We can use the labelled slider or the three stage buttons to inspect
        each stage. At 0%, six squares lie flat. At 50%, every hinge bends 45°.
        At 100%, every hinge bends 90°, closing the cube. The lid undergoes two
        rotations because it is attached to a moving wall.
      </p>
    </section>
  );
}
