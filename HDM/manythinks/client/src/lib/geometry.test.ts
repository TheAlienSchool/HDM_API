import { describe, expect, it } from "vitest";
import {
  balanceProjection,
  classifyTriangle,
  distance,
  fitPoints,
  hingeEndpoint,
  isoscelesTriangle,
  parallelogram,
  PHI,
  RIGHT_ISOSCELES_RATIO,
  splitTriangle,
} from "./geometry";

describe("triangle classification", () => {
  it("uses inclusive isosceles independently of its angle classification", () => {
    expect(isoscelesTriangle(1).whole).toMatchObject({
      sideClass: "equilateral",
      isIsosceles: true,
      angleClass: "acute",
    });
    expect(isoscelesTriangle(RIGHT_ISOSCELES_RATIO).whole).toMatchObject({
      sideClass: "isosceles",
      angleClass: "right",
    });
    expect(isoscelesTriangle(0.55).whole.angleClass).toBe("obtuse");
    expect(isoscelesTriangle(2.5).whole.angleClass).toBe("acute");
    expect(classifyTriangle([3, 4, 5])).toMatchObject({
      sideClass: "scalene",
      angleClass: "right",
    });
  });
  it("rejects impossible or degenerate triangles", () => {
    for (const r of [0.5, 0, NaN, Infinity])
      expect(() => isoscelesTriangle(r)).toThrow(RangeError);
    expect(() => classifyTriangle([1, 2, 3])).toThrow(RangeError);
    expect(() => classifyTriangle([-1, 2, 2])).toThrow(RangeError);
  });
});

describe("the BC = 1 split construction", () => {
  it.each([1.05, 1.2, 1.62, PHI, 2, 3])(
    "preserves lengths, areas, and ABC ~ BDC at r=%s",
    r => {
      const m = splitTriangle(r);
      expect(distance(m.A, m.B)).toBeCloseTo(r, 12);
      expect(distance(m.A, m.C)).toBeCloseTo(r, 12);
      expect(distance(m.B, m.C)).toBeCloseTo(1, 12);
      expect(distance(m.C, m.D)).toBeCloseTo(1 / r, 12);
      expect(distance(m.A, m.D)).toBeCloseTo(r - 1 / r, 12);
      expect(m.bd).toBeCloseTo(1, 12);
      expect(m.green.area + m.blue.area).toBeCloseTo(m.whole.area, 12);
      expect(m.green.area / m.whole.area).toBeCloseTo(1 / (r * r), 12);
      expect(m.blue.area / m.whole.area).toBeCloseTo(1 - 1 / (r * r), 12);
      // Green vertices are B,C,D: correspondence A→B, B→D, C→C.
      expect(m.whole.angles[0]).toBeCloseTo(m.green.angles[0], 10);
      expect(m.whole.angles[1]).toBeCloseTo(m.green.angles[2], 10);
      expect(m.whole.angles[2]).toBeCloseTo(m.green.angles[1], 10);
      expect(m.green.sides[0] / m.whole.sides[2]).toBeCloseTo(m.scale, 12);
      expect(m.green.sides[1] / m.whole.sides[1]).toBeCloseTo(m.scale, 12);
      expect(m.green.sides[2] / m.whole.sides[0]).toBeCloseTo(m.scale, 12);
      expect(m.whole.angles.reduce((a, b) => a + b, 0)).toBeCloseTo(180, 10);
    }
  );
  it("distinguishes exact phi from nearby scalene triangles", () => {
    expect(splitTriangle(PHI).isGolden).toBe(true);
    expect(splitTriangle(PHI).blue.sideClass).toBe("isosceles");
    for (const r of [1.61, 1.62, PHI - 0.000001, PHI + 0.000001, 2]) {
      expect(splitTriangle(r).isGolden).toBe(false);
      expect(splitTriangle(r).blue.sideClass).toBe("scalene");
    }
    expect(() => splitTriangle(1)).toThrow(RangeError);
  });
  it("defaults to a genuinely scalene blue complement at r=2", () => {
    const m = splitTriangle(2);
    m.blue.sides.forEach((side, i) =>
      expect(side).toBeCloseTo([2, 1, 1.5][i], 12)
    );
    expect(m.blue.sideClass).toBe("scalene");
    expect(m.greenAreaRatio).toBe(0.25);
    expect(m.blueAreaRatio).toBe(0.75);
  });
  it.each([0.55, 1, 2, 3])(
    "fits all vertices with room for labels at r=%s",
    r => {
      const { A, B, C } = isoscelesTriangle(r);
      const map = fitPoints([A, B, C]);
      for (const point of [A, B, C].map(map)) {
        expect(point.x).toBeGreaterThanOrEqual(44 - 1e-10);
        expect(point.x).toBeLessThanOrEqual(436 + 1e-10);
        expect(point.y).toBeGreaterThanOrEqual(44 - 1e-10);
        expect(point.y).toBeLessThanOrEqual(296 + 1e-10);
      }
      expect(distance(map(A), map(B)) / distance(map(B), map(C))).toBeCloseTo(
        r,
        12
      );
    }
  );
});

describe("ideal mechanics", () => {
  it.each([0, 30, 90, 150, 180])(
    "keeps the hinged arm length fixed at %s degrees",
    degrees => {
      expect(distance({ x: 0, y: 0 }, hingeEndpoint(degrees, 2))).toBeCloseTo(
        2,
        12
      );
    }
  );
  it.each([-1.1, 0, 1.1])(
    "preserves four-bar side lengths under shear %s",
    shear => {
      const { vertices, diagonal } = parallelogram(shear);
      expect(
        vertices.map((p, i) => distance(p, vertices[(i + 1) % 4]))
      ).toEqual([2, 1.5, 2, 1.5]);
      expect(diagonal).toBeCloseTo(distance(vertices[0], vertices[2]), 12);
    }
  );
  it("changes the diagonal length as an unbraced linkage shears", () => {
    expect(parallelogram(0.5).diagonal).not.toBeCloseTo(
      parallelogram(0).diagonal,
      6
    );
    expect(() => parallelogram(1.5)).toThrow(RangeError);
  });
  it("projects the mass-weighted center into the support footprint", () => {
    expect(balanceProjection(0.8, 0.3)).toMatchObject({
      center: { y: 0 },
      status: "inside",
    });
    expect(balanceProjection(0.8, 0.3).center.x).toBeCloseTo(0.2, 12);
    expect(balanceProjection(0.8, 0.6).status).toBe("edge");
    expect(balanceProjection(0.8, 0.9).status).toBe("outside");
    expect(balanceProjection(0.8, -0.9).status).toBe("outside");
    expect(balanceProjection(1.4, 0.9).status).toBe("inside");
    expect(() => balanceProjection(0, 0)).toThrow(RangeError);
  });
});
