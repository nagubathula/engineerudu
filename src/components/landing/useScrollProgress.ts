"use client";

import { RefObject, useEffect, useState } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Scroll-linked progress (0 → 1) for an element.
 * - "reveal": starts when the element's top reaches `start` of the viewport, ends at `end`.
 * - "through": how far the viewport middle has travelled through the element's height.
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  mode: "reveal" | "through" = "reveal",
  start = 0.9,
  end = 0.45
) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        if (reduce) return setProgress(1);
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        setProgress(
          mode === "reveal"
            ? clamp((vh * start - r.top) / (vh * (start - end)))
            : clamp((vh * 0.55 - r.top) / r.height)
        );
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, mode, start, end]);

  return progress;
}
