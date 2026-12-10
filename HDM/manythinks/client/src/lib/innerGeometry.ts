/** Original lesson encoding. Position 0 is the bottom line, with weight 2^0. */
export type BinaryLine = 0 | 1;
export type SixLines = readonly [
  BinaryLine,
  BinaryLine,
  BinaryLine,
  BinaryLine,
  BinaryLine,
  BinaryLine,
];
export type ThreeLines = readonly [BinaryLine, BinaryLine, BinaryLine];

function validateLines(lines: readonly number[], size = 6): void {
  if (lines.length !== size || !lines.every(line => line === 0 || line === 1)) {
    throw new RangeError(`Use exactly ${size} binary lines.`);
  }
}

export function linesFromValue(value: number): SixLines {
  if (!Number.isInteger(value) || value < 0 || value > 63) {
    throw new RangeError("Use an integer from 0 through 63.");
  }
  return Array.from(
    { length: 6 },
    (_, index) => ((value >> index) & 1) as BinaryLine
  ) as unknown as SixLines;
}

/** This 0–63 label is our lesson encoding, rather than a traditional sequence number. */
export function binaryValue(lines: SixLines): number {
  validateLines(lines);
  return lines.reduce<number>(
    (value, line, index) => value + line * 2 ** index,
    0
  );
}

/** Standard numeral typography: most significant bit appears first. */
export function binaryDigits(lines: SixLines): string {
  validateLines(lines);
  return [...lines].reverse().join("");
}

export function flipLine(lines: SixLines, index: number): SixLines {
  validateLines(lines);
  if (!Number.isInteger(index) || index < 0 || index > 5) {
    throw new RangeError("Use a line index from 0 through 5.");
  }
  return lines.map((line, position) =>
    position === index ? ((1 - line) as BinaryLine) : line
  ) as unknown as SixLines;
}

export function complementLines(lines: SixLines): SixLines {
  validateLines(lines);
  return lines.map(line => (1 - line) as BinaryLine) as unknown as SixLines;
}

/** Reflection of the six-position order exchanges bottom and top. */
export function reflectLines(lines: SixLines): SixLines {
  validateLines(lines);
  return [...lines].reverse() as unknown as SixLines;
}

/** Cyclic permutation: a positive step moves each bit one position upward; top wraps to bottom. */
export function rotateLines(lines: SixLines, steps = 1): SixLines {
  validateLines(lines);
  if (!Number.isInteger(steps))
    throw new RangeError("Use a whole-number rotation step.");
  const shift = ((steps % 6) + 6) % 6;
  return lines.map(
    (_, index) => lines[(index - shift + 6) % 6]
  ) as unknown as SixLines;
}

export function hammingDistance(first: SixLines, second: SixLines): number {
  validateLines(first);
  validateLines(second);
  return first.reduce<number>(
    (count, line, index) => count + Number(line !== second[index]),
    0
  );
}

export function solidCount(lines: SixLines): number {
  validateLines(lines);
  return lines.reduce<number>((count, line) => count + line, 0);
}

export function trigramPair(lines: SixLines): {
  lower: ThreeLines;
  upper: ThreeLines;
  lowerValue: number;
  upperValue: number;
} {
  validateLines(lines);
  const lower = lines.slice(0, 3) as unknown as ThreeLines;
  const upper = lines.slice(3, 6) as unknown as ThreeLines;
  const value = (trigram: ThreeLines) =>
    trigram.reduce<number>((sum, line, index) => sum + line * 2 ** index, 0);
  return { lower, upper, lowerValue: value(lower), upperValue: value(upper) };
}

/** Original SVG art: a quadratic stripe interpolates from a straight row to a cup bowl. */
export function teaRowPaths(
  index: number,
  line: BinaryLine,
  progress: number
): string[] {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index > 5 ||
    (line !== 0 && line !== 1)
  ) {
    throw new RangeError("Use a valid binary line and index.");
  }
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError("Use a transformation progress from 0 through 1.");
  }
  const center = 154;
  const halfWidth = 92 + progress * (38 + index * 11 - 92);
  const y =
    224 - index * 25 + progress * (218 - index * 19 - (224 - index * 25));
  const bend = progress * (12 + index * 1.5);
  const point = (t: number) => ({
    x: center - halfWidth + 2 * halfWidth * t,
    y: y + 4 * bend * t * (1 - t),
  });
  const segment = (start: number, end: number) => {
    const a = point(start),
      b = point(end);
    const derivativeY = 4 * bend * (1 - 2 * start);
    const control = {
      x: a.x + halfWidth * (end - start),
      y: a.y + (derivativeY * (end - start)) / 2,
    };
    return `M ${a.x} ${a.y} Q ${control.x} ${control.y} ${b.x} ${b.y}`;
  };
  const gap = 9 / (2 * halfWidth);
  return line === 1
    ? [segment(0, 1)]
    : [segment(0, 0.5 - gap), segment(0.5 + gap, 1)];
}
