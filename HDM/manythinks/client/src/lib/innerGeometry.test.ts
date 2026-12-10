import { describe, expect, it } from "vitest";
import {
  binaryDigits,
  binaryValue,
  complementLines,
  flipLine,
  hammingDistance,
  linesFromValue,
  reflectLines,
  rotateLines,
  solidCount,
  teaRowPaths,
  trigramPair,
  type SixLines,
} from "./innerGeometry";

const patterns = Array.from({ length: 64 }, (_, value) =>
  linesFromValue(value)
);

describe("six-position binary lesson encoding", () => {
  it("has 64 unique patterns and round-trips every integer", () => {
    expect(new Set(patterns.map(lines => lines.join(""))).size).toBe(64);
    patterns.forEach((lines, value) => expect(binaryValue(lines)).toBe(value));
  });
  it("uses the bottom line as the least significant bit", () => {
    expect(linesFromValue(1)).toEqual([1, 0, 0, 0, 0, 0]);
    expect(binaryDigits(linesFromValue(1))).toBe("000001");
    expect(linesFromValue(32)).toEqual([0, 0, 0, 0, 0, 1]);
  });
  it("makes a unique lower/upper trigram pair for each pattern", () => {
    const pairs = patterns.map(trigramPair);
    expect(
      new Set(pairs.map(pair => `${pair.lowerValue}:${pair.upperValue}`)).size
    ).toBe(64);
    pairs.forEach((pair, value) =>
      expect(pair.lowerValue + 8 * pair.upperValue).toBe(value)
    );
  });
  it("complements all six bits and is an involution", () => {
    patterns.forEach(lines => {
      const complement = complementLines(lines);
      expect(complementLines(complement)).toEqual(lines);
      expect(hammingDistance(lines, complement)).toBe(6);
      expect(binaryValue(lines) + binaryValue(complement)).toBe(63);
      expect(solidCount(lines) + solidCount(complement)).toBe(6);
    });
  });
  it("changes exactly one position for every bit flip", () => {
    patterns.forEach(lines => {
      for (let index = 0; index < 6; index++) {
        const changed = flipLine(lines, index);
        expect(hammingDistance(lines, changed)).toBe(1);
        expect(flipLine(changed, index)).toEqual(lines);
        expect(Math.abs(binaryValue(changed) - binaryValue(lines))).toBe(
          2 ** index
        );
      }
    });
  });
  it("reflects twice to the original and preserves the solid count", () => {
    patterns.forEach(lines => {
      expect(reflectLines(reflectLines(lines))).toEqual(lines);
      expect(solidCount(reflectLines(lines))).toBe(solidCount(lines));
    });
    expect(reflectLines(linesFromValue(1))).toEqual(linesFromValue(32));
  });
  it("cycles in six steps, has an inverse, and preserves solid count", () => {
    patterns.forEach(lines => {
      expect(rotateLines(lines, 6)).toEqual(lines);
      expect(rotateLines(rotateLines(lines), -1)).toEqual(lines);
      expect(solidCount(rotateLines(lines))).toBe(solidCount(lines));
      expect(reflectLines(rotateLines(reflectLines(lines)))).toEqual(
        rotateLines(lines, -1)
      );
    });
    expect(rotateLines(linesFromValue(32))).toEqual(linesFromValue(1));
  });
  it("keeps all input arrays unchanged", () => {
    const lines = Object.freeze([1, 0, 1, 1, 0, 0]) as SixLines;
    const original = [...lines];
    flipLine(lines, 1);
    complementLines(lines);
    reflectLines(lines);
    rotateLines(lines);
    trigramPair(lines);
    expect(lines).toEqual(original);
  });
  it("rejects out-of-domain input", () => {
    [-1, 64, 1.5, NaN, Infinity].forEach(value =>
      expect(() => linesFromValue(value)).toThrow(RangeError)
    );
    expect(() => binaryValue([0, 1] as unknown as SixLines)).toThrow(
      RangeError
    );
    expect(() => flipLine(patterns[0], 6)).toThrow(RangeError);
    expect(() => flipLine(patterns[0], 0.5)).toThrow(RangeError);
    expect(() => rotateLines(patterns[0], 0.5)).toThrow(RangeError);
  });
});

describe("original row-to-cup SVG geometry", () => {
  it("keeps the six encoded rows through both endpoints of the visual transformation", () => {
    for (let index = 0; index < 6; index++) {
      for (const progress of [0, 0.5, 1]) {
        expect(teaRowPaths(index, 1, progress)).toHaveLength(1);
        expect(teaRowPaths(index, 0, progress)).toHaveLength(2);
        expect(teaRowPaths(index, 0, progress).join(" ")).not.toMatch(
          /NaN|Infinity/
        );
      }
    }
  });
  it("changes the rendered curves while preserving the encoded state", () => {
    expect(teaRowPaths(0, 1, 0)).not.toEqual(teaRowPaths(0, 1, 1));
    expect(() => teaRowPaths(6, 1, 0)).toThrow(RangeError);
    expect(() => teaRowPaths(0, 1, -0.1)).toThrow(RangeError);
  });
});
