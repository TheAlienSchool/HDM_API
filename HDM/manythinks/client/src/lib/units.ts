export const UNIT_CHOICES = [5, 10, 20] as const;
export type UnitCentimetres = (typeof UNIT_CHOICES)[number];

/** Convert a fixed physical measure into units of the indicated dimension. */
export function inChosenUnits(
  physicalMeasure: number,
  unitLength: number,
  dimension: 1 | 2 | 3 = 1
): number {
  if (!Number.isFinite(physicalMeasure) || physicalMeasure < 0)
    throw new RangeError(
      "The physical measure must be finite and nonnegative."
    );
  if (!Number.isFinite(unitLength) || unitLength <= 0)
    throw new RangeError("A reference length must be finite and positive.");
  return physicalMeasure / unitLength ** dimension;
}

export function unitModel(unitCm: UnitCentimetres) {
  return {
    unitCm,
    railCm: 20,
    railUnits: inChosenUnits(20, unitCm),
    baseCm: 10,
    baseUnits: inChosenUnits(10, unitCm),
    ratio: inChosenUnits(20, unitCm) / inChosenUnits(10, unitCm),
    squareSideCm: 10,
    squareAreaCm2: 10 ** 2,
    squareAreaUnits: inChosenUnits(10 ** 2, unitCm, 2),
    cubeEdgeCm: 10,
    cubeVolumeCm3: 10 ** 3,
    cubeVolumeUnits: inChosenUnits(10 ** 3, unitCm, 3),
    unitAreaCm2: unitCm ** 2,
    unitVolumeCm3: unitCm ** 3,
  };
}
