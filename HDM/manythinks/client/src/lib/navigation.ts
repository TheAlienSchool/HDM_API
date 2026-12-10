import { chapters, type ChapterId } from "./learningContent";

export type Navigation = {
  chapter: ChapterId;
  history: ChapterId[];
  lastScene: ChapterId;
};

function isChapter(id: unknown): id is ChapterId {
  return chapters.some(chapter => chapter.id === id);
}

/** Root entries show the cover; a direct chapter entry also becomes the Resume target. */
export function resolveNavigation(saved: unknown, search: string): Navigation {
  let restored: Navigation = {
    chapter: "letter",
    history: [],
    lastScene: "joints",
  };
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    const raw = saved as Record<string, unknown>;
    if (isChapter(raw.chapter)) {
      restored = {
        chapter: raw.chapter,
        history: Array.isArray(raw.history)
          ? raw.history.filter(isChapter).slice(-50)
          : [],
        lastScene:
          isChapter(raw.lastScene) && raw.lastScene !== "letter"
            ? raw.lastScene
            : "joints",
      };
    }
  }
  const query = new URLSearchParams(search).get("chapter");
  restored.chapter = isChapter(query) ? query : "letter";
  if (restored.chapter !== "letter") restored.lastScene = restored.chapter;
  return restored;
}
