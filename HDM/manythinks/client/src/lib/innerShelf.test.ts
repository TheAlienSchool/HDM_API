import { describe, expect, it } from "vitest";
import {
  binaryValue,
  complementLines,
  linesFromValue,
  reflectLines,
} from "./innerGeometry";
import {
  deepTeas,
  foundTreasures,
  innerSteep,
  isMirror,
  kettleChoice,
  readShelf,
  teaLeaves,
  teaRing,
} from "./innerShelf";

const all = Array.from({ length: 64 }, (_, v) => v);
const byPlace = [...teaLeaves].sort((a, b) => a.place - b.place);

describe("the shelf", () => {
  it("holds each pattern once", () => {
    expect(teaLeaves.map(t => t.value)).toEqual(all);
    expect(new Set(teaLeaves.map(t => t.tea)).size).toBe(64);
  });
  it("follows the received order: each pair is turned over, or complemented when it is a mirror", () => {
    for (let i = 0; i < 64; i += 2) {
      const first = linesFromValue(byPlace[i].value);
      const expected = isMirror(first)
        ? complementLines(first)
        : reflectLines(first);
      expect(byPlace[i + 1].value).toBe(binaryValue(expected));
    }
  });
  it("has eight mirrors", () => {
    expect(all.filter(v => isMirror(linesFromValue(v)))).toHaveLength(8);
  });
});

describe("steeping", () => {
  it("narrows 64 to 16 to 4 and stays there", () => {
    const steep = (v: number) => binaryValue(innerSteep(linesFromValue(v)));
    const one = new Set(all.map(steep));
    const two = new Set([...one].map(steep));
    const three = new Set([...two].map(steep));
    expect([one.size, two.size, three.size]).toEqual([16, 4, 4]);
    expect([...two].sort((a, b) => a - b)).toEqual(deepTeas);
  });
});

describe("the ring", () => {
  it("holds every pattern and faces each with its complement", () => {
    expect([...teaRing].sort((a, b) => a - b)).toEqual(all);
    for (let p = 0; p < 32; p++) expect(teaRing[p] + teaRing[p + 32]).toBe(63);
  });
  it("matches the gate wheel of Human Design, up to turning and direction", () => {
    const wheel = [
      41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3, 27, 24, 2,
      23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56, 31, 33, 7, 4, 29, 59,
      40, 64, 47, 6, 46, 18, 48, 57, 32, 50, 28, 44, 1, 43, 14, 34, 9, 5, 26,
      11, 10, 58, 38, 54, 61, 60,
    ].map(n => byPlace[n - 1].value);
    for (let p = 0; p < 32; p++) expect(wheel[p] + wheel[p + 32]).toBe(63);
    const turns = [wheel, [...wheel].reverse()].flatMap(w =>
      all.map(k => [...w.slice(k), ...w.slice(0, k)].join())
    );
    expect(turns).toContain(teaRing.join());
  });
});

describe("keeping cups", () => {
  it("reads only whole labels from 0 to 63", () => {
    expect(readShelf("[1,1,64,-1,2.5,\"x\",0]")).toEqual([1, 0]);
    expect(readShelf("nonsense")).toEqual([]);
    expect(readShelf(null)).toEqual([]);
  });
  it("finds treasures", () => {
    expect(foundTreasures([])).toEqual([]);
    expect(foundTreasures([13])).toEqual([]);
    expect(foundTreasures([13, 50])).toEqual(["pair"]);
    expect(foundTreasures([...deepTeas])).toContain("deep");
    expect(foundTreasures(all)).toEqual([
      "pair",
      "mirror",
      "deep",
      "crossing",
      "full",
    ]);
  });
  it("lets the kettle choose any pattern", () => {
    expect(binaryValue(kettleChoice(() => 0.9))).toBe(63);
    expect(binaryValue(kettleChoice(() => 0.1))).toBe(0);
  });
});
