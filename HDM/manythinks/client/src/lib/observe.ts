import type { ChapterId } from "./learningContent";

/** An observation records a deliberate experiment action, independently of navigation. */
export function observe(chapter: ChapterId, key: string) {
  window.dispatchEvent(
    new CustomEvent("manythinks:observation", { detail: { chapter, key } })
  );
}
