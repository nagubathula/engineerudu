"use client";

import React, { use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ListTree,
  Loader2,
  Minus,
  Plus,
  Printer,
  X,
} from "lucide-react";
import { coursesData, Lesson } from "@/lib/coursesData";
import { parseMarkdown, Block } from "@/lib/markdown";
import { MarkdownBlocks } from "@/components/Markdown";

type Heading = Extract<Block, { type: "heading" }>;
type Group = { phase: Heading | null; days: Heading[] };

const SIZES = ["text-[15px]", "text-[16.5px]", "text-[18px]"] as const;
type DayInfo = { num: string; title: string };
const DAY_RE = /^day\s*(\d+)\s*[—–:-]?\s*(.*)$/i;

// A "day" is an H2 like "Day 3 — Topic", or the first H2 under an H1 that names a day
// (e.g. "# FINAL DAY — Day 30: Capstone" followed by "## Capstone Project").
function buildDayMap(headings: Heading[]) {
  const map = new Map<string, DayInfo>();
  let pendingNum: string | null = null;
  for (const h of headings) {
    const text = h.text.replace(/\*\*/g, "");
    if (h.level === 1) {
      const m = text.match(/day\s*(\d+)/i);
      pendingNum = m ? m[1] : null;
    } else if (h.level === 2) {
      const m = text.match(DAY_RE);
      if (m) map.set(h.id, { num: m[1], title: m[2] || text });
      else if (pendingNum) map.set(h.id, { num: pendingNum, title: text });
      pendingNum = null;
    }
  }
  return map;
}

export default function CoursePlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const courseId = Number(id);
  const course = coursesData.find((c) => c.id === courseId);
  const lessons = useMemo(() => course?.modules.flatMap((m) => m.lessons) ?? [], [course]);

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(lessons[0] ?? null);
  const [content, setContent] = useState<string | null>(null);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [activeId, setActiveId] = useState<string>("");
  const [readPct, setReadPct] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const storageKey = `engineerudu:days:${courseId}`;

  const selectLesson = (l: Lesson) => {
    setContent(null);
    setActiveLesson(l);
    window.scrollTo({ top: 0 });
  };

  // Fetch lesson content, then restore saved progress + reading size (browser-only state)
  useEffect(() => {
    if (!activeLesson) return;
    let cancelled = false;
    const load = activeLesson.overviewUrl
      ? fetch(activeLesson.overviewUrl)
          .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return r.text();
          })
          .catch(() => activeLesson.overview)
      : Promise.resolve(activeLesson.overview);

    load.then((text) => {
      if (cancelled) return;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) setDone(JSON.parse(saved));
        const size = localStorage.getItem("engineerudu:textSize");
        if (size) setSizeIdx(Math.min(2, Math.max(0, Number(size))));
      } catch {
        /* ignore corrupt storage */
      }
      setContent(text);
    });
    return () => {
      cancelled = true;
    };
  }, [activeLesson, storageKey]);

  const blocks = useMemo(() => (content ? parseMarkdown(content) : []), [content]);
  const headings = useMemo(() => blocks.filter((b): b is Heading => b.type === "heading"), [blocks]);
  const dayMap = useMemo(() => buildDayMap(headings), [headings]);

  // Group days under phases (H1)
  const groups = useMemo<Group[]>(() => {
    const out: Group[] = [];
    let cur: Group = { phase: null, days: [] };
    headings.forEach((h, idx) => {
      if (h.level === 1) {
        if (idx === 0) return; // skip document title
        if (cur.phase || cur.days.length) out.push(cur);
        cur = { phase: h, days: [] };
      } else if (h.level === 2) {
        cur.days.push(h);
      }
    });
    if (cur.phase || cur.days.length) out.push(cur);
    return out;
  }, [headings]);

  const dayHeadings = useMemo(() => {
    const d = headings.filter((h) => dayMap.has(h.id));
    return d.length ? d : headings.filter((h) => h.level === 2);
  }, [headings, dayMap]);

  // Scroll spy + reading progress
  const headingEls = useRef<HTMLElement[]>([]);
  useEffect(() => {
    if (!blocks.length) return;
    headingEls.current = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const els = headingEls.current;
        let current = els[0]?.id ?? "";
        for (const el of els) {
          if (el.getBoundingClientRect().top < 130) current = el.id;
          else break;
        }
        setActiveId(current);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setReadPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [blocks, headings]);

  // Open links like /courses/7#day-12 (or any heading id) at the right place once content has loaded
  useEffect(() => {
    if (!blocks.length) return;
    const jump = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const num = hash.match(/^day-(\d+)$/)?.[1];
      const target = num ? headings.find((h) => dayMap.get(h.id)?.num === num)?.id : hash;
      if (target) document.getElementById(target)?.scrollIntoView({ block: "start" });
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, [blocks, headings, dayMap]);

  // Which day (H2) is the reader currently in, and its sub-sections (H3)
  const { currentDay, subHeadings } = useMemo(() => {
    const idx = headings.findIndex((h) => h.id === activeId);
    let day: Heading | null = null;
    for (let i = idx; i >= 0; i--) {
      if (headings[i].level === 2) {
        day = headings[i];
        break;
      }
      if (headings[i].level === 1) break;
    }
    const subs: Heading[] = [];
    if (day) {
      const start = headings.indexOf(day);
      for (let i = start + 1; i < headings.length && headings[i].level > 2; i++)
        if (headings[i].level === 3) subs.push(headings[i]);
    }
    return { currentDay: day, subHeadings: subs };
  }, [headings, activeId]);

  const toggleDone = useCallback(
    (dayId: string) => {
      setDone((prev) => {
        const next = { ...prev, [dayId]: !prev[dayId] };
        localStorage.setItem(storageKey, JSON.stringify(next));
        return next;
      });
    },
    [storageKey]
  );

  const changeSize = (delta: number) => {
    setSizeIdx((s) => {
      const n = Math.min(2, Math.max(0, s + delta));
      localStorage.setItem("engineerudu:textSize", String(n));
      return n;
    });
  };

  const goTo = (hid: string) => {
    setDrawerOpen(false);
    document.getElementById(hid)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-5">
        <h2 className="text-2xl font-semibold text-zinc-900">Course not found</h2>
        <p className="mt-2 text-zinc-600">The course you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/courses" className="mt-6 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white">
          Back to courses
        </Link>
      </div>
    );
  }

  const completed = dayHeadings.filter((d) => done[d.id]).length;
  const pct = dayHeadings.length ? Math.round((completed / dayHeadings.length) * 100) : 0;
  const currentDayIdx = currentDay ? dayHeadings.findIndex((d) => d.id === currentDay.id) : -1;
  const prevDay = currentDayIdx > 0 ? dayHeadings[currentDayIdx - 1] : null;
  const nextDay =
    currentDayIdx >= 0 && currentDayIdx < dayHeadings.length - 1
      ? dayHeadings[currentDayIdx + 1]
      : currentDayIdx === -1 && dayHeadings.length
        ? dayHeadings[0]
        : null;
  const lessonIdx = activeLesson ? lessons.findIndex((l) => l.id === activeLesson.id) : -1;

  const sidebar = (
    <div className="flex flex-col gap-5">
      {/* Progress */}
      <div className="rounded-xl border border-border bg-white p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-zinc-900">Your progress</span>
          <span className="font-mono text-xs text-zinc-500">
            {completed}/{dayHeadings.length}
          </span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-zinc-100 overflow-hidden">
          <div className="h-full rounded-full bg-brand-gradient transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs text-zinc-500">{pct === 100 ? "Course complete — great work!" : `${pct}% complete`}</p>
      </div>

      {lessons.length > 1 && (
        <div className="flex flex-col gap-1">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">Lessons</p>
          {lessons.map((l) => (
            <button
              key={l.id}
              onClick={() => selectLesson(l)}
              className={`text-left rounded-lg px-3 py-2 text-sm ${
                l.id === activeLesson?.id ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {l.title}
            </button>
          ))}
        </div>
      )}

      {/* Curriculum */}
      <nav className="flex flex-col gap-3" aria-label="Course contents">
        {groups.map((g, gi) => {
          const key = g.phase?.id ?? `group-${gi}`;
          const isCollapsed = collapsed[key];
          const phaseDays = g.days.filter((d) => dayMap.has(d.id));
          const phaseDone = phaseDays.filter((d) => done[d.id]).length;
          return (
            <div key={key}>
              {g.phase && (
                <button
                  onClick={() => setCollapsed((c) => ({ ...c, [key]: !c[key] }))}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 text-left"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500 leading-snug">
                    {g.phase.text.replace(/\*\*/g, "")}
                  </span>
                  <span className="flex items-center gap-1.5 flex-shrink-0">
                    {phaseDays.length > 0 && (
                      <span className="font-mono text-[10px] text-zinc-400">
                        {phaseDone}/{phaseDays.length}
                      </span>
                    )}
                    <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${isCollapsed ? "-rotate-90" : ""}`} />
                  </span>
                </button>
              )}
              {!isCollapsed && (
                <ul className="mt-1 flex flex-col gap-0.5">
                  {g.days.map((d) => {
                    const active = currentDay?.id === d.id;
                    const info = dayMap.get(d.id);
                    return (
                      <li key={d.id}>
                        <button
                          onClick={() => goTo(d.id)}
                          className={`w-full flex items-start gap-2.5 rounded-lg px-2 py-2 text-left text-[13.5px] transition-colors ${
                            active ? "bg-brand-soft text-brand-dark" : "text-zinc-700 hover:bg-zinc-100"
                          }`}
                        >
                          <span
                            className={`mt-px grid place-items-center w-5 h-5 rounded-full flex-shrink-0 text-[10px] font-semibold border ${
                              done[d.id]
                                ? "bg-brand border-brand text-white"
                                : active
                                  ? "border-brand/50 text-brand-dark bg-white"
                                  : "border-zinc-300 text-zinc-500 bg-white"
                            }`}
                          >
                            {done[d.id] ? <Check className="w-3 h-3" strokeWidth={3} /> : info ? info.num : "•"}
                          </span>
                          <span className={`leading-snug ${active ? "font-semibold" : ""}`}>
                            {info ? info.title : d.text.replace(/\*\*/g, "")}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      {activeLesson && activeLesson.resources.length > 0 && (
        <div className="rounded-xl border border-border bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">Practice resources</p>
          <div className="mt-3 flex flex-col gap-1">
            {activeLesson.resources.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900"
              >
                <span className="line-clamp-1">{r.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <main className="w-full">
      {/* Reading progress */}
      <div className="fixed top-16 inset-x-0 z-40 h-0.5 bg-transparent print:hidden">
        <div className="h-full bg-brand transition-[width] duration-150" style={{ width: `${readPct}%` }} />
      </div>

      {/* Course header */}
      <div className="border-b border-border bg-white print:hidden">
        <div className="max-w-[1400px] mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/courses"
              aria-label="Back to courses"
              className="grid place-items-center w-9 h-9 rounded-full border border-border text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 transition-colors flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-500 truncate">
                <Link href="/courses" className="hover:text-zinc-900">Courses</Link> / {course.title}
              </p>
              <h1 className="text-lg md:text-xl font-semibold text-zinc-900 truncate">
                {currentDay ? currentDay.text.replace(/\*\*/g, "") : activeLesson?.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-border bg-white">
              <button
                onClick={() => changeSize(-1)}
                disabled={sizeIdx === 0}
                aria-label="Smaller text"
                className="grid place-items-center w-9 h-9 rounded-l-full text-zinc-600 hover:bg-zinc-50 disabled:opacity-40"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-1 text-xs font-semibold text-zinc-600 select-none">Aa</span>
              <button
                onClick={() => changeSize(1)}
                disabled={sizeIdx === 2}
                aria-label="Larger text"
                className="grid place-items-center w-9 h-9 rounded-r-full text-zinc-600 hover:bg-zinc-50 disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              onClick={() => window.print()}
              aria-label="Print"
              className="hidden sm:grid place-items-center w-9 h-9 rounded-full border border-border text-zinc-600 hover:bg-zinc-50"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 h-9 text-sm font-medium text-white"
            >
              <ListTree className="w-4 h-4" /> Contents
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_220px] gap-8 xl:gap-10">
        {/* Left sidebar */}
        <aside className="hidden lg:block print:hidden">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto thin-scrollbar py-6 pr-2">{sidebar}</div>
        </aside>

        {/* Article */}
        <article className={`min-w-0 py-8 md:py-10 ${SIZES[sizeIdx]} leading-[1.75] text-zinc-700`}>
          {content === null ? (
            <div className="flex items-center justify-center gap-3 py-32 text-zinc-500">
              <Loader2 className="w-5 h-5 animate-spin" /> Loading lesson…
            </div>
          ) : (
            <div className="max-w-[760px] mx-auto">
              <MarkdownBlocks
                blocks={blocks}
                renderHeadingExtra={(h) =>
                  dayMap.has(h.id) ? (
                    <button
                      onClick={() => toggleDone(h.id)}
                      className={`mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors print:hidden ${
                        done[h.id]
                          ? "border-brand bg-brand text-white"
                          : "border-zinc-300 text-zinc-600 hover:border-brand hover:text-brand-dark"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      {done[h.id] ? "Completed" : "Mark as complete"}
                    </button>
                  ) : null
                }
              />

              {/* Day pager */}
              <div className="mt-16 pt-8 border-t border-zinc-200 grid grid-cols-2 gap-4 print:hidden">
                {prevDay ? (
                  <button
                    onClick={() => goTo(prevDay.id)}
                    className="group flex flex-col items-start gap-1 rounded-xl border border-border bg-white p-4 text-left hover:border-brand/40"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
                      <ChevronLeft className="w-3.5 h-3.5" /> Previous
                    </span>
                    <span className="text-sm font-semibold text-zinc-900 line-clamp-1">{prevDay.text}</span>
                  </button>
                ) : (
                  <span />
                )}
                {nextDay ? (
                  <button
                    onClick={() => goTo(nextDay.id)}
                    className="group flex flex-col items-end gap-1 rounded-xl border border-border bg-white p-4 text-right hover:border-brand/40"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
                      Next <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-zinc-900 line-clamp-1">{nextDay.text}</span>
                  </button>
                ) : lessonIdx >= 0 && lessonIdx < lessons.length - 1 ? (
                  <button
                    onClick={() => selectLesson(lessons[lessonIdx + 1])}
                    className="flex flex-col items-end gap-1 rounded-xl bg-zinc-900 p-4 text-right text-white"
                  >
                    <span className="text-xs text-zinc-400">Next lesson</span>
                    <span className="text-sm font-semibold line-clamp-1">{lessons[lessonIdx + 1].title}</span>
                  </button>
                ) : (
                  <span />
                )}
              </div>
            </div>
          )}
        </article>

        {/* Right rail: on this page */}
        <aside className="hidden xl:block print:hidden">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto thin-scrollbar py-10">
            {subHeadings.length > 0 && (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">On this page</p>
                <ul className="mt-3 flex flex-col border-l border-zinc-200">
                  {subHeadings.map((h) => (
                    <li key={h.id}>
                      <button
                        onClick={() => goTo(h.id)}
                        className={`-ml-px block w-full border-l-2 py-1.5 pl-3 text-left text-[13px] leading-snug transition-colors ${
                          activeId === h.id
                            ? "border-brand text-zinc-900 font-medium"
                            : "border-transparent text-zinc-500 hover:text-zinc-900"
                        }`}
                      >
                        {h.text.replace(/\*\*/g, "")}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm bg-zinc-50 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-14 border-b border-border bg-white">
              <span className="font-semibold text-zinc-900">Course contents</span>
              <button
                onClick={() => setDrawerOpen(false)}
                aria-label="Close contents"
                className="grid place-items-center w-9 h-9 rounded-full hover:bg-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{sidebar}</div>
          </div>
        </div>
      )}
    </main>
  );
}
