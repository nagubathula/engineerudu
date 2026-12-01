"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { OutlineItem } from "@/lib/markdown";

/** Fixed top reading progress indicator matching the course reader bar. */
export function ReadingProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed top-16 inset-x-0 z-40 h-0.5 bg-transparent print:hidden">
      <div className="h-full bg-brand transition-[width] duration-150" style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Sticky right-rail table of contents with scroll-spy for H2 headings. */
export function BlogToc({ items }: { items: OutlineItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const elsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (!items.length) return;
    elsRef.current = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => !!el);

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const els = elsRef.current;
        if (!els.length) return;
        let current = els[0].id;
        for (const el of els) {
          if (el.getBoundingClientRect().top < 140) current = el.id;
          else break;
        }
        setActiveId(current);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  if (!items.length) return null;

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">On this page</p>
      <ul className="mt-3 flex flex-col border-l border-zinc-200">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => goTo(item.id)}
              className={`-ml-px block w-full border-l-2 py-1.5 pl-3 text-left text-[13px] leading-snug transition-colors ${
                activeId === item.id
                  ? "border-brand text-ink font-medium"
                  : "border-transparent text-zinc-500 hover:text-ink"
              }`}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Copies the current article URL to the clipboard. */
export function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-300 hover:text-ink transition-colors print:hidden"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-brand" /> : <Link2 className="w-3.5 h-3.5 text-zinc-500" />}
      {copied ? "Copied link" : "Copy link"}
    </button>
  );
}
