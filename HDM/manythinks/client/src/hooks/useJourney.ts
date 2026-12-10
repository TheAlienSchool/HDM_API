import { useCallback, useEffect, useReducer, useState } from "react";
import {
  freshJourney,
  isChapterId,
  normalizeJourney,
  reduceJourney,
  type JourneyEvent,
  type JourneyState,
} from "@/lib/journeyEngine";
import { INNER_KEY } from "@/lib/storageKeys";

export const JOURNEY_STORAGE_KEY = "many-thinks-journey-v2";
export const LEGACY_STORAGE_KEY = "many-thinks-adventure-v1";
/** Holds the raw text of a save this version could read only in part. */
export const BACKUP_STORAGE_KEY = `${JOURNEY_STORAGE_KEY}-backup`;
export type ImportResult = { ok: boolean; message: string };
export type SavePreview = ImportResult & { answers: number };

/** True when loading this raw value would leave recorded evidence behind. */
export function losesEvidence(raw: unknown, loaded: JourneyState): boolean {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return true;
  const save = raw as Record<string, unknown>;
  if (save.version !== 2) return true;
  return (
    Array.isArray(save.answers) && save.answers.length > loaded.answers.length
  );
}
type InternalAction =
  | JourneyEvent
  | { type: "replace-save"; state: JourneyState };
function reducer(state: JourneyState, action: InternalAction): JourneyState {
  return action.type === "replace-save"
    ? action.state
    : reduceJourney(state, action);
}
function loadJourney(): { state: JourneyState; storageAvailable: boolean } {
  if (typeof window === "undefined")
    return { state: freshJourney(), storageAvailable: false };
  try {
    const current = window.localStorage.getItem(JOURNEY_STORAGE_KEY);
    const old =
      current === null ? window.localStorage.getItem(LEGACY_STORAGE_KEY) : null;
    let raw: unknown = null;
    try {
      raw = JSON.parse(current ?? old ?? "null");
    } catch {
      /* Corrupted JSON grants no progress. */
    }
    const state = normalizeJourney(raw);
    // Keep the original text before the first write replaces it.
    if (current !== null && losesEvidence(raw, state))
      window.localStorage.setItem(BACKUP_STORAGE_KEY, current);
    return { state, storageAvailable: true };
  } catch {
    return { state: freshJourney(), storageAvailable: false };
  }
}

export default function useJourney() {
  const [initial] = useState(loadJourney);
  const [state, internalDispatch] = useReducer(reducer, initial.state);
  const [earlierSave, setEarlierSave] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(BACKUP_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [storageAvailable, setStorageAvailable] = useState(
    initial.storageAvailable
  );
  const dispatch = useCallback(
    (event: JourneyEvent) => internalDispatch(event),
    []
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(JOURNEY_STORAGE_KEY, JSON.stringify(state));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }, [state]);

  useEffect(() => {
    function observe(event: Event) {
      const detail: unknown = (event as CustomEvent<unknown>).detail;
      if (!detail || typeof detail !== "object" || Array.isArray(detail))
        return;
      const { chapter, key } = detail as Record<string, unknown>;
      if (isChapterId(chapter) && typeof key === "string")
        dispatch({ type: "observe", chapter, key });
    }
    window.addEventListener("manythinks:observation", observe);
    return () => window.removeEventListener("manythinks:observation", observe);
  }, [dispatch]);

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(JOURNEY_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      window.localStorage.removeItem(BACKUP_STORAGE_KEY);
      window.localStorage.removeItem(INNER_KEY);
      setEarlierSave(null);
    } catch {
      setStorageAvailable(false);
    }
    internalDispatch({ type: "replace-save", state: freshJourney() });
  }, []);
  const exportSave = useCallback(() => JSON.stringify(state, null, 2), [state]);
  const importSave = useCallback((text: string): ImportResult => {
    const { state: incoming, ...result } = readSave(text);
    if (incoming) internalDispatch({ type: "replace-save", state: incoming });
    return result;
  }, []);
  const previewSave = useCallback((text: string): SavePreview => {
    const { state: incoming, ...result } = readSave(text);
    return { ...result, answers: incoming?.answers.length ?? 0 };
  }, []);

  return {
    state,
    dispatch,
    storageAvailable,
    reset,
    exportSave,
    importSave,
    previewSave,
    earlierSave,
  };
}

/** Reads and validates a save file; the caller decides whether to apply it. */
export function readSave(
  text: string
): ImportResult & { state?: JourneyState } {
    if (typeof text !== "string" || text.length > 2000000)
      return {
        ok: false,
        message: "We can import a journey JSON file smaller than 2 MB.",
      };
    try {
      let raw: unknown = JSON.parse(text);
      if (!raw || typeof raw !== "object" || Array.isArray(raw))
        return { ok: false, message: "We need a journey save object." };
      let object = raw as Record<string, unknown>;
      if (
        object.version === 2 &&
        object.state &&
        typeof object.state === "object" &&
        !Array.isArray(object.state)
      ) {
        raw = object.state;
        object = raw as Record<string, unknown>;
      }
      const v2 =
        object.version === 2 &&
        Array.isArray(object.visits) &&
        Array.isArray(object.answers) &&
        !!object.chapters &&
        typeof object.chapters === "object" &&
        !Array.isArray(object.chapters);
      const legacy =
        (object.version === undefined || object.version === 1) &&
        Array.isArray(object.visited);
      if (!v2 && !legacy)
        return {
          ok: false,
          message:
            "We recognize version 2 evidence saves and earlier visit-only saves.",
        };
      const normalized = normalizeJourney(raw);
      return {
        ok: true,
        state: normalized,
        message: legacy
          ? "We restored earlier visits. Guidance, experiments, and spaced retrieval are earned here."
          : "We restored validated evidence and recalculated every mastery requirement.",
      };
    } catch {
      return {
        ok: false,
        message:
          "We can restore a valid JSON journey save. The current journey remains here.",
      };
    }
}
