import { describe, expect, it } from "vitest";
import { resolvePractice } from "@/components/learning/PracticePath";

describe("optional practice path", () => {
  it("starts new visitors in free exploration", () => {
    expect(resolvePractice(null, 0)).toBe(false);
    expect(resolvePractice("unexpected", 0)).toBe(false);
  });
  it("keeps the path open for visitors who already have answers", () => {
    expect(resolvePractice(null, 3)).toBe(true);
  });
  it("lets a visitor's saved choice win", () => {
    expect(resolvePractice("off", 40)).toBe(false);
    expect(resolvePractice("on", 0)).toBe(true);
  });
});
