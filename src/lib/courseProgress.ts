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

/** Reading size for lessons: 0 (small) to 2 (large). */
export function useTextSize() {
  const raw = useStored("engineerudu:textSize");
  const size = raw === null ? 1 : Math.min(2, Math.max(0, Number(raw) || 0));
  const change = (delta: number) => write("engineerudu:textSize", String(Math.min(2, Math.max(0, size + delta))));
  return { size, change };
}
