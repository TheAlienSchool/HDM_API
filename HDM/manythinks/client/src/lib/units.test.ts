import { describe, expect, it } from "vitest";
import { inChosenUnits, unitModel, UNIT_CHOICES } from "./units";

describe("chosen reference units", () => {
  it.each(UNIT_CHOICES)(
    "keeps physical lengths and ratios fixed for 1 u = %s cm",
    unit => {
      const model = unitModel(unit);
      expect(model.railUnits * unit).toBe(model.railCm);
      expect(model.baseUnits * unit).toBe(model.baseCm);
      expect(model.ratio).toBe(model.railCm / model.baseCm);
      expect(model.squareAreaUnits * model.unitAreaCm2).toBe(
        model.squareAreaCm2
      );
      expect(model.cubeVolumeUnits * model.unitVolumeCm3).toBe(
        model.cubeVolumeCm3
      );
    }
  );
  it("uses the dimension of the measure in a unit conversion", () => {
    expect(inChosenUnits(20, 10)).toBe(20 / 10);
    expect(inChosenUnits(100, 10, 2)).toBe(100 / 10 ** 2);
    expect(inChosenUnits(1000, 10, 3)).toBe(1000 / 10 ** 3);
    expect(inChosenUnits(0, 10)).toBe(0);
  });
  it("a larger reference gives a smaller numerical measure for the same object", () => {
    const small = unitModel(5);
    const large = unitModel(20);
    expect(large.railUnits).toBeLessThan(small.railUnits);
    expect(large.squareAreaUnits).toBeLessThan(small.squareAreaUnits);
    expect(large.cubeVolumeUnits).toBeLessThan(small.cubeVolumeUnits);
    expect(large.railCm).toBe(small.railCm);
  });
  it("rejects invalid reference lengths and physical measures", () => {
    for (const reference of [0, -1, NaN, Infinity])
      expect(() => inChosenUnits(20, reference)).toThrow(RangeError);
    for (const measure of [-1, NaN, Infinity])
      expect(() => inChosenUnits(measure, 10)).toThrow(RangeError);
  });
});
