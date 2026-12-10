import { describe, expect, it } from "vitest";
import { resolveNavigation } from "./navigation";

describe("chapter navigation restoration", () => {
  it("starts a fresh root entry at the cover", () => {
    expect(resolveNavigation(null, "")).toEqual({
      chapter: "letter",
      history: [],
      lastScene: "joints",
    });
  });
  it("makes a fresh direct chapter entry the Resume target", () => {
    expect(resolveNavigation(null, "?chapter=solids")).toEqual({
      chapter: "solids",
      history: [],
      lastScene: "solids",
    });
  });
  it("supersedes an older Resume target with a direct chapter entry", () => {
    expect(
      resolveNavigation(
        { chapter: "names", history: ["letter", "joints"], lastScene: "names" },
        "?chapter=golden"
      )
    ).toEqual({
      chapter: "golden",
      history: ["letter", "joints"],
      lastScene: "golden",
    });
  });
  it("reopens the root cover while preserving the last scene", () => {
    expect(
      resolveNavigation(
        { chapter: "pentagon", history: ["joints"], lastScene: "pentagon" },
        ""
      ).lastScene
    ).toBe("pentagon");
    expect(
      resolveNavigation(
        { chapter: "pentagon", history: [], lastScene: "pentagon" },
        ""
      ).chapter
    ).toBe("letter");
  });
  it("keeps the existing Resume target for an explicit cover entry", () => {
    expect(
      resolveNavigation(
        { chapter: "five", history: [], lastScene: "five" },
        "?chapter=letter"
      )
    ).toEqual({ chapter: "letter", history: [], lastScene: "five" });
  });
  it("uses the cover for unknown and additional-content query values", () => {
    for (const query of [
      "?chapter=unknown",
      "?chapter=additional",
      "?chapter=%2Fsolids",
    ]) {
      expect(resolveNavigation(null, query)).toEqual({
        chapter: "letter",
        history: [],
        lastScene: "joints",
      });
    }
  });
  it("rejects malformed saves and filters invalid history entries", () => {
    for (const saved of [
      null,
      [],
      "solids",
      { chapter: "unknown", lastScene: "five" },
    ]) {
      expect(resolveNavigation(saved, "")).toEqual({
        chapter: "letter",
        history: [],
        lastScene: "joints",
      });
    }
    expect(
      resolveNavigation(
        {
          chapter: "letter",
          history: ["joints", null, "unknown", "names"],
          lastScene: "letter",
        },
        ""
      )
    ).toEqual({
      chapter: "letter",
      history: ["joints", "names"],
      lastScene: "joints",
    });
  });
  it("bounds history while retaining the most recent valid chapters", () => {
    const history = [...Array.from({ length: 60 }, () => "joints"), "five"];
    const navigation = resolveNavigation(
      { chapter: "five", history, lastScene: "five" },
      ""
    );
    expect(navigation.history).toHaveLength(50);
    expect(navigation.history.at(-1)).toBe("five");
  });
});
