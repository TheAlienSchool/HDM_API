/** Exact coordinate constructions; faces are recovered as supporting planes. */
export type Vec3 = readonly [number, number, number];
export type SolidId =
  | "tetrahedron"
  | "cube"
  | "octahedron"
  | "dodecahedron"
  | "icosahedron";
export interface SolidMesh {
  id: SolidId;
  name: string;
  polygon: string;
  polygonSides: number;
  atVertex: number;
  vertices: Vec3[];
  faces: number[][];
  edges: [number, number][];
}

export const GOLDEN_RATIO = (1 + Math.sqrt(5)) / 2;
const EPSILON = 1e-7;
export const subtract = (a: Vec3, b: Vec3): Vec3 => [
  a[0] - b[0],
  a[1] - b[1],
  a[2] - b[2],
];
export const dot = (a: Vec3, b: Vec3) =>
  a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const magnitude = (a: Vec3) => Math.hypot(...a);
export const normalize = (a: Vec3): Vec3 => {
  const length = magnitude(a);
  return [a[0] / length, a[1] / length, a[2] / length];
};
export const centroid = (points: readonly Vec3[]): Vec3 => [
  points.reduce((sum, p) => sum + p[0], 0) / points.length,
  points.reduce((sum, p) => sum + p[1], 0) / points.length,
  points.reduce((sum, p) => sum + p[2], 0) / points.length,
];

/** Order each coplanar supporting face counterclockwise, viewed from outside. */
function convexFaces(vertices: Vec3[]): number[][] {
  const planes = new Map<string, number[]>();
  for (let a = 0; a < vertices.length - 2; a++) {
    for (let b = a + 1; b < vertices.length - 1; b++) {
      for (let c = b + 1; c < vertices.length; c++) {
        const raw = cross(
          subtract(vertices[b], vertices[a]),
          subtract(vertices[c], vertices[a])
        );
        if (magnitude(raw) < EPSILON) continue;
        let normal = normalize(raw);
        const distances = vertices.map(point =>
          dot(normal, subtract(point, vertices[a]))
        );
        if (
          distances.some(d => d > EPSILON) &&
          distances.some(d => d < -EPSILON)
        )
          continue;
        if (distances.some(d => d > EPSILON))
          normal = [-normal[0], -normal[1], -normal[2]];
        const indices = distances.flatMap((distance, index) =>
          Math.abs(distance) < EPSILON ? [index] : []
        );
        const key = indices.join(",");
        if (planes.has(key)) continue;
        const center = centroid(indices.map(i => vertices[i]));
        const u = normalize(subtract(vertices[indices[0]], center));
        const v = cross(normal, u);
        indices.sort((i, j) => {
          const left = subtract(vertices[i], center);
          const right = subtract(vertices[j], center);
          return (
            Math.atan2(dot(left, v), dot(left, u)) -
            Math.atan2(dot(right, v), dot(right, u))
          );
        });
        planes.set(key, indices);
      }
    }
  }
  return [...planes.values()];
}

const signs = [-1, 1];
const cubeVertices: Vec3[] = signs.flatMap(x =>
  signs.flatMap(y => signs.map(z => [x, y, z] as Vec3))
);
function cyclicCoordinates(a: number, b: number): Vec3[] {
  return signs.flatMap(s =>
    signs.flatMap(t => [
      [0, s * a, t * b] as Vec3,
      [t * b, 0, s * a] as Vec3,
      [s * a, t * b, 0] as Vec3,
    ])
  );
}
function makeSolid(
  id: SolidId,
  name: string,
  polygon: string,
  polygonSides: number,
  atVertex: number,
  coordinates: Vec3[]
): SolidMesh {
  const vertices = coordinates.map(normalize);
  const faces = convexFaces(vertices);
  const edgeMap = new Map<string, [number, number]>();
  faces.forEach(face =>
    face.forEach((a, i) => {
      const b = face[(i + 1) % face.length];
      const edge: [number, number] = a < b ? [a, b] : [b, a];
      edgeMap.set(edge.join(","), edge);
    })
  );
  return {
    id,
    name,
    polygon,
    polygonSides,
    atVertex,
    vertices,
    faces,
    edges: [...edgeMap.values()],
  };
}
export const PLATONIC_SOLIDS: readonly SolidMesh[] = [
  makeSolid("tetrahedron", "Tetrahedron", "equilateral triangles", 3, 3, [
    [1, 1, 1],
    [1, -1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
  ]),
  makeSolid("cube", "Cube", "squares", 4, 3, cubeVertices),
  makeSolid("octahedron", "Octahedron", "equilateral triangles", 3, 4, [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ]),
  makeSolid("dodecahedron", "Dodecahedron", "regular pentagons", 5, 3, [
    ...cubeVertices,
    ...cyclicCoordinates(1 / GOLDEN_RATIO, GOLDEN_RATIO),
  ]),
  makeSolid(
    "icosahedron",
    "Icosahedron",
    "equilateral triangles",
    3,
    5,
    cyclicCoordinates(1, GOLDEN_RATIO)
  ),
];

/** Orthographic camera: positive z is nearer to the viewer. Angles are degrees. */
export function rotatePoint(point: Vec3, yaw: number, pitch: number): Vec3 {
  const y = (yaw * Math.PI) / 180;
  const p = (pitch * Math.PI) / 180;
  const x1 = point[0] * Math.cos(y) + point[2] * Math.sin(y);
  const z1 = -point[0] * Math.sin(y) + point[2] * Math.cos(y);
  return [
    x1,
    point[1] * Math.cos(p) - z1 * Math.sin(p),
    point[1] * Math.sin(p) + z1 * Math.cos(p),
  ];
}

export interface NetPanel {
  name: string;
  color: string;
  vertices: Vec3[];
}
function square(x0: number, y0: number): Vec3[] {
  // Clockwise winding: the base's outside points down, away from the cube interior.
  return [
    [x0, y0, 0],
    [x0, y0 + 2, 0],
    [x0 + 2, y0 + 2, 0],
    [x0 + 2, y0, 0],
  ];
}
function hingeX(point: Vec3, y: number, angle: number): Vec3 {
  const dy = point[1] - y;
  return [
    point[0],
    y + dy * Math.cos(angle) - point[2] * Math.sin(angle),
    dy * Math.sin(angle) + point[2] * Math.cos(angle),
  ];
}
function hingeY(point: Vec3, x: number, angle: number): Vec3 {
  const dx = point[0] - x;
  return [
    x + dx * Math.cos(angle) + point[2] * Math.sin(angle),
    point[1],
    -dx * Math.sin(angle) + point[2] * Math.cos(angle),
  ];
}
/** Six rigid squares, joined by five hinges. 0 = flat net; 1 = closed cube. */
export function cubeNetPanels(fold: number): NetPanel[] {
  const angle = (Math.max(0, Math.min(1, fold)) * Math.PI) / 2;
  return [
    { name: "Base", color: "#e5e5e1", vertices: square(-1, -1) },
    {
      name: "Left",
      color: "#cacac6",
      vertices: square(-3, -1).map(p => hingeY(p, -1, angle)),
    },
    {
      name: "Right",
      color: "#cacac6",
      vertices: square(1, -1).map(p => hingeY(p, 1, -angle)),
    },
    {
      name: "Front",
      color: "#aaa9a4",
      vertices: square(-1, -3).map(p => hingeX(p, -1, -angle)),
    },
    {
      name: "Back",
      color: "#aaa9a4",
      vertices: square(-1, 1).map(p => hingeX(p, 1, angle)),
    },
    // The lid's local hinge moves with its parent, the back panel.
    {
      name: "Lid",
      color: "#e5e5e1",
      vertices: square(-1, 3).map(p => hingeX(hingeX(p, 3, angle), 1, angle)),
    },
  ];
}
