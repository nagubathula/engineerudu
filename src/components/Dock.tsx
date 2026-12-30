"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { site } from "@/lib/site";

const menu = [
  { href: "/", label: "Home", match: "/" },
  { href: "/courses", label: "Courses", match: "/courses" },
  { href: "/resources/free/students", label: "Resources", match: "/resources" },
  { href: "/projects", label: "Projects", match: "/projects" },
  { href: "/blog", label: "Blog", match: "/blog" },
];

const faq = [
  { q: "Is Engineerudu free?", a: "Yes. Every course is free — no sign-up needed." },
  { q: "What's available right now?", a: "30 Days of Python, 30 Days of SQL, 20-day Advanced SQL, and 15 Days of Git & GitHub — all free in simple Tenglish. More courses are on the way." },
  { q: "What language are courses in?", a: "Simple Tenglish — Telugu explanations with English technical terms." },
  { q: "Do I need experience?", a: "No. Courses start from zero and build up day by day." },
];

/** Floating bottom navigation dock: primary Start action, menu and help. */
export default function Dock() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<"menu" | "help" | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panel) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  // The course reader has its own navigation; keep the dock out of the way there.
  if (/^\/courses\/[^/]+/.test(pathname)) return null;

  const toggle = (p: "menu" | "help") => setPanel((cur) => (cur === p ? null : p));
  const isActive = (item: (typeof menu)[number]) =>
    item.match === "/" ? pathname === "/" : pathname.startsWith(item.match);

  return (
    <div ref={ref} className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 print:hidden">
      {panel && (
        <div
          className="dock absolute bottom-full mb-3 left-0 right-0 p-2 animate-fade-rise"
          style={{ background: "rgba(255,255,255,0.88)" }}
        >
          {panel === "menu" ? (
            <nav className="flex flex-col" aria-label="Site">
              {menu.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  onClick={() => setPanel(null)}
                  className={`flex items-center justify-between rounded-[14px] px-4 py-3 text-[17px] tracking-tight transition-colors ${
                    isActive(m) ? "bg-white text-ink shadow-sm" : "text-ink/70 hover:bg-white/70 hover:text-ink"
                  }`}
                >
                  {m.label}
                  {isActive(m) && <span className="w-1.5 h-1.5 rounded-full bg-brand" />}
                </Link>
              ))}
              {site.githubUrl && (
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-[14px] px-4 py-3 text-[17px] tracking-tight text-ink/70 hover:bg-white/70 hover:text-ink"
                >
                  GitHub <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </nav>
          ) : (
            <div className="flex flex-col gap-1 p-2">
              {faq.map((f) => (
                <div key={f.q} className="rounded-[14px] bg-white/70 px-4 py-3">
                  <p className="text-[15px] text-ink tracking-tight">{f.q}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-mist">{f.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="dock flex items-center gap-2 p-[7px]">
        <Link
          href="/courses"
          className="dock-start flex items-center justify-center gap-2.5 h-[54px] sm:h-[62px] w-[190px] sm:w-[280px] text-white text-[16px] sm:text-[17px] tracking-tight"
        >
          <Play className="w-3.5 h-3.5 fill-current" /> Start learning
        </Link>
        <button
          type="button"
          onClick={() => toggle("menu")}
          aria-label="Menu"
          aria-expanded={panel === "menu"}
          className={`dock-key grid place-items-center w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] ${panel === "menu" ? "!bg-zinc-100" : ""}`}
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`block h-[2px] w-[18px] rounded bg-ink transition-transform ${panel === "menu" ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`block h-[2px] w-[18px] rounded bg-ink transition-transform ${panel === "menu" ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </span>
        </button>
        <button
          type="button"
          onClick={() => toggle("help")}
          aria-label="Help"
          aria-expanded={panel === "help"}
          className={`dock-key grid place-items-center w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] text-[24px] text-ink ${panel === "help" ? "!bg-zinc-100" : ""}`}
        >
          ?
        </button>
      </div>
    </div>
  );
}
