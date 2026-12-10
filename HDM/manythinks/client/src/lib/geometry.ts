export const PHI = (1 + Math.sqrt(5)) / 2;
export const RIGHT_ISOSCELES_RATIO = Math.SQRT1_2;
export type Point = { x: number; y: number };
export type Triple = [number, number, number];
export type SideClass = "equilateral" | "isosceles" | "scalene";
export type AngleClass = "acute" | "right" | "obtuse";

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Tolerance handles floating-point roundoff, not a visually 'close' equality. */
export function classifyTriangle(sides: Triple) {
  const sorted = [...sides].sort((a, b) => a - b);
  const [a, b, c] = sorted;
  if (!sides.every(s => Number.isFinite(s) && s > 0) || a + b <= c) {
    throw new RangeError(
      "Three positive lengths must satisfy the triangle inequality."
    );
  }
  const tolerance = 32 * Number.EPSILON * c;
  const equal = (x: number, y: number) => Math.abs(x - y) <= tolerance;
  const isIsosceles = equal(a, b) || equal(b, c) || equal(a, c);
  const sideClass: SideClass =
    equal(a, b) && equal(b, c)
      ? "equilateral"
      : isIsosceles
        ? "isosceles"
        : "scalene";
  const difference = c * c - a * a - b * b;
  const angleClass: AngleClass =
    Math.abs(difference) <= tolerance * c
      ? "right"
      : difference > 0
        ? "obtuse"
        : "acute";
  return { sideClass, angleClass, isIsosceles };
}

export function measureTriangle(vertices: [Point, Point, Point]) {
  const [a, b, c] = vertices;
  const sides: Triple = [distance(a, b), distance(b, c), distance(c, a)];
  const angle = (u: number, v: number, opposite: number) => {
    const cosine = (u * u + v * v - opposite * opposite) / (2 * u * v);
    return (Math.acos(Math.max(-1, Math.min(1, cosine))) * 180) / Math.PI;
  };
  const angles: Triple = [
    angle(sides[0], sides[2], sides[1]),
    angle(sides[0], sides[1], sides[2]),
    angle(sides[1], sides[2], sides[0]),
  ];
  const area =
    Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2;
  return { vertices, sides, angles, area, ...classifyTriangle(sides) };
}

/** Coordinates use a base of one length unit; negative y points upwards in SVG. */
export function isoscelesTriangle(r: number) {
  if (!Number.isFinite(r) || r <= 0.5)
    throw new RangeError("r must be greater than 0.5.");
  const height = Math.sqrt(r * r - 0.25);
  const A = { x: 0.5, y: -height };
  const B = { x: 0, y: 0 };
  const C = { x: 1, y: 0 };
  return { A, B, C, height, whole: measureTriangle([A, B, C]) };
}

/** ABC ~ BDC: A↔B, B↔D, C↔C. The small triangle's apex is B. */
export function splitTriangle(r: number) {
  if (!Number.isFinite(r) || r <= 1)
    throw new RangeError("A nondegenerate split requires r > 1.");
  const triangle = isoscelesTriangle(r);
  const { A, B, C } = triangle;
  const scale = 1 / r;
  const D = { x: C.x + (A.x - C.x) * scale * scale, y: A.y * scale * scale };
  return {
    ...triangle,
    D,
    scale,
    bd: distance(B, D),
    green: measureTriangle([B, C, D]),
    blue: measureTriangle([A, B, D]),
    greenAreaRatio: scale * scale,
    blueAreaRatio: 1 - scale * scale,
    isGolden: r === PHI,
  };
}

/** Fit all vertices in a readable viewport with a fixed label-safe pixel margin. */
export function fitPoints(
  points: Point[],
  width = 480,
  height = 340,
  padding = 44
) {
  const xs = points.map(p => p.x),
    ys = points.map(p => p.y);
  const minX = Math.min(...xs),
    maxX = Math.max(...xs);
  const minY = Math.min(...ys),
    maxY = Math.max(...ys);
  const scale = Math.min(
    (width - 2 * padding) / Math.max(maxX - minX, 1e-9),
    (height - 2 * padding) / Math.max(maxY - minY, 1e-9)
  );
  const offsetX = (width - (maxX - minX) * scale) / 2;
  const offsetY = (height - (maxY - minY) * scale) / 2;
  return (p: Point): Point => ({
    x: offsetX + (p.x - minX) * scale,
    y: offsetY + (p.y - minY) * scale,
  });
}

export function hingeEndpoint(degrees: number, length = 1): Point {
  if (!Number.isFinite(degrees) || !Number.isFinite(length) || length <= 0) {
    throw new RangeError("Use a finite angle and positive arm length.");
  }
  const radians = (degrees * Math.PI) / 180;
  return { x: length * Math.cos(radians), y: -length * Math.sin(radians) };
}

/** Four ideal pin-jointed bars: horizontal bars 2 u, upright bars 1.5 u. */
export function parallelogram(shear: number, base = 2, side = 1.5) {
  if (
    ![shear, base, side].every(Number.isFinite) ||
    base <= 0 ||
    side <= 0 ||
    Math.abs(shear) >= side
  ) {
    throw new RangeError(
      "Use positive bar lengths and |shear| smaller than the side length."
    );
  }
  const height = Math.sqrt(side * side - shear * shear);
  const vertices: [Point, Point, Point, Point] = [
    { x: 0, y: 0 },
    { x: base, y: 0 },
    { x: base + shear, y: -height },
    { x: shear, y: -height },
  ];
  return {
    vertices,
    base,
    side,
    height,
    diagonal: distance(vertices[0], vertices[2]),
  };
}

/** Toy model: 1 kg base at (0,0), 2 kg body at (lean,0); footprint depth 0.6 m. */
export function balanceProjection(stance: number, lean: number) {
  if (!Number.isFinite(stance) || stance <= 0 || !Number.isFinite(lean)) {
    throw new RangeError(
      "Stance must be positive and lean finite, both in metres."
    );
  }
  const center: Point = { x: (2 * lean) / 3, y: 0 };
  const margin = stance / 2 - Math.abs(center.x);
  const status =
    Math.abs(margin) <= 32 * Number.EPSILON
      ? "edge"
      : margin > 0
        ? "inside"
        : "outside";
  return {
    center,
    margin,
    status,
    footprint: { width: stance, depth: 0.6 },
    baseMass: 1,
    bodyMass: 2,
  };
}
