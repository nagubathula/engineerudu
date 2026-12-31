"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const CHANGED = "engineerudu-storage-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGED, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGED, callback);
  };
}

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(CHANGED));
}

function useStored(key: string) {
  return useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null
  );
}

/** Which days of a course the student has ticked off. Saved in this browser. */
export function useCourseProgress(courseId: number) {
  const key = `engineerudu:days:${courseId}`;
  const raw = useStored(key);
  const done = useMemo<Record<string, boolean>>(() => {
    try {
      return JSON.parse(raw ?? "{}") ?? {};
    } catch {
      return {};
    }
  }, [raw]);
  const toggle = useCallback((id: string) => write(key, JSON.stringify({ ...done, [id]: !done[id] })), [key, done]);
  return { done, toggle };
}

/** Practice questions solved and quiz scores, saved in this browser. Quiz scores are kept as "day-5:quiz". */
export function useSolved(courseId: number) {
  const key = `engineerudu:solved:${courseId}`;
  const raw = useStored(key);
  const solved = useMemo<Record<string, number>>(() => {
    try {
      return JSON.parse(raw ?? "{}") ?? {};
    } catch {
      return {};
    }
  }, [raw]);
  const save = useCallback(
    (id: string, value = 1) => {
      let now: Record<string, number> = {};
      try {
        now = JSON.parse(read(key) ?? "{}") ?? {};
      } catch {
        /* start again */
      }
      if (now[id] !== value) write(key, JSON.stringify({ ...now, [id]: value }));
    },
    [key]
  );
  return { solved, save };
}

/** The code a student has typed for a question, so it is still there tomorrow. */
export function useDraft(courseId: number, id: string, starter: string) {
  const key = `engineerudu:code:${courseId}:${id}`;
  const raw = useStored(key);
  return [raw ?? starter, (value: string) => write(key, value)] as const;
}

/** Reading size for lessons: 0 (small) to 2 (large). */
export function useTextSize() {
  const raw = useStored("engineerudu:textSize");
  const size = raw === null ? 1 : Math.min(2, Math.max(0, Number(raw) || 0));
  const change = (delta: number) => write("engineerudu:textSize", String(Math.min(2, Math.max(0, size + delta))));
  return { size, change };
}
