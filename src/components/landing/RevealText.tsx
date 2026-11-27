"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "./useScrollProgress";

const FAINT = "#c9ccd1";
const FAINT_DARK = "#3a3d42";
const WAVE = ["#7ed90a", "#2fc46a", "#00a33a"];
const ACCENT_FROM = [0, 163, 58];
const ACCENT_TO = [92, 196, 20];

const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;

type Props = {
  text: string;
  /** Words (exact, including punctuation) that settle in the brand gradient instead of ink. */
  accent?: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** "scroll" scrubs with scroll position; "load" plays once on mount. */
  trigger?: "scroll" | "load";
  dark?: boolean;
  /** Insert a line break before these word indexes. */
  breaks?: number[];
};

/**
 * Headline whose letters sweep from faint grey to ink, led by a green "wave".
 */
export default function RevealText({
  text,
  accent = [],
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  dark = false,
  breaks = [],
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const scrollP = useScrollProgress(ref, "reveal");
  const [loadP, setLoadP] = useState(0);

  useEffect(() => {
    if (trigger !== "load") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 1 : 1700;
    const delay = reduce ? 0 : 250;
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0 - delay) / duration));
      setLoadP(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [trigger]);

  const p = trigger === "load" ? loadP : scrollP;
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length;
  const band = 5;
  const head = p * (total + band);
  const ink = dark ? "#ffffff" : "#1b1d1c";
  let idx = 0;

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, wi) => {
        const isAccent = accent.includes(word);
        const chars = [...word];
        return (
          <React.Fragment key={wi}>
            {breaks.includes(wi) && <br />}
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              {chars.map((ch, ci) => {
                const i = idx++;
                const d = head - i;
                let color: string;
                if (d <= 0) color = dark ? FAINT_DARK : FAINT;
                else if (d < band) color = WAVE[Math.min(WAVE.length - 1, Math.floor((d / band) * WAVE.length))];
                else color = isAccent ? mix(ACCENT_FROM, ACCENT_TO, chars.length > 1 ? ci / (chars.length - 1) : 0) : ink;
                return (
                  <span key={ci} style={{ color, transition: "color 180ms linear" }}>
                    {ch}
                  </span>
                );
              })}
            </span>
            {wi < words.length - 1 && " "}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
