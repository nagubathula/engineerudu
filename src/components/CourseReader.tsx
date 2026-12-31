"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, ListTree, Minus, Plus, Printer, X } from "lucide-react";
import type { Day, DayLink, Phase } from "@/lib/courseContent";
import type { Block } from "@/lib/markdown";
import { useCourseProgress, useSolved, useTextSize } from "@/lib/courseProgress";
import { LessonContext } from "@/lib/lessonContext";
import { registerBlock } from "@/lib/sqlPlayground";
import { MarkdownBlocks } from "@/components/Markdown";
import Quiz from "@/components/Quiz";
import { ReadingProgressBar } from "@/components/BlogReaderExtras";

type Heading = Extract<Block, { type: "heading" }>;

const SIZES = ["text-[15px]", "text-[16.5px]", "text-[18px]"] as const;

/** Lets this day's SQL examples use tables created by examples from earlier days. Must render before the lesson. */
function EarlierSql({ codes }: { codes: string[] }) {
  useEffect(() => {
    const registered = codes.map(registerBlock);
    return () => registered.forEach((r) => r.unregister());
  }, [codes]);
  return null;
}

export default function CourseReader({
  courseId,
  courseTitle,
  resources,
  phases,
  day,
}: {
  courseId: number;
  courseTitle: string;
  resources: { name: string; url: string }[];
  phases: Phase[];
  day: Day;
}) {
  const { done, toggle } = useCourseProgress(courseId);
  const { solved } = useSolved(courseId);
  const { size, change } = useTextSize();
  const [activeId, setActiveId] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const aside = useRef<HTMLDivElement>(null);

  const days = phases.flatMap((p) => p.days);
  const idx = days.findIndex((d) => d.slug === day.slug);
  const prev = days[idx - 1];
  const next = days[idx + 1];
  const completed = days.filter((d) => done[d.doneId]).length;
  const pct = Math.round((completed / days.length) * 100);
  const isDone = !!done[day.doneId];
  const hrefFor = (d: DayLink) => `/courses/${courseId}/${d.slug}`;

  // "On this page" lists the biggest headings this day uses
  const sections = useMemo(() => {
    const hs = day.blocks.filter((b): b is Heading => b.type === "heading");
    const top = Math.min(...hs.map((h) => h.level));
    return hs.filter((h) => h.level === top);
  }, [day]);

  const lesson = useMemo(() => ({ courseId, makers: day.makers }), [courseId, day]);
  const questionIds = useMemo(
    () =>
      day.blocks.flatMap((b) => {
        if (b.type === "practice") return b.items.map((t) => t.id);
        return b.type === "sqlPractice" ? b.items.filter((t) => t.solution).map((t) => t.id) : [];
      }),
    [day]
  );
  const answered = questionIds.filter((id) => solved[id]).length;
  const quizScore = solved[`${day.slug}:quiz`] ?? 0;

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let current = "";
        for (const h of sections) {
          const el = document.getElementById(h.id);
          if (el && el.getBoundingClientRect().top < 130) current = h.id;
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
  }, [sections]);

  // Keep the current day visible in the side menu
  useEffect(() => {
    const box = aside.current;
    const link = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (box && link) box.scrollTop += link.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 3;
  }, []);

  const markButton = (
    <button
      onClick={() => toggle(day.doneId)}
      aria-pressed={isDone}
      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors print:hidden ${
        isDone ? "border-brand bg-brand text-white" : "border-zinc-300 text-zinc-600 hover:border-brand hover:text-brand-dark"
      }`}
    >
      <Check className="w-3.5 h-3.5" strokeWidth={3} />
      {isDone ? "Completed" : "Mark as complete"}
    </button>
  );

  const sidebar = (
    <div className="flex flex-col gap-5">
      <div className="rounded-xl border border-border bg-white p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-zinc-900">Your progress</span>
          <span className="font-mono text-xs text-zinc-500">
            {completed}/{days.length}
          </span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-zinc-100 overflow-hidden">
          <div className="h-full rounded-full bg-brand-gradient transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs text-zinc-500">{pct === 100 ? "Course complete. Great work!" : `${pct}% complete`}</p>
      </div>

      <nav className="flex flex-col gap-3" aria-label="Course contents">
        <Link href={`/courses/${courseId}`} className="rounded-lg px-2 py-2 text-[13.5px] text-zinc-700 hover:bg-zinc-100">
          Course overview
        </Link>
        {phases.map((p) => (
          <div key={p.title}>
            <button
              onClick={() => setCollapsed((c) => ({ ...c, [p.title]: !c[p.title] }))}
              aria-expanded={!collapsed[p.title]}
              className="w-full flex items-center justify-between gap-2 px-2 py-1.5 text-left"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500 leading-snug">{p.title}</span>
              <span className="flex items-center gap-1.5 flex-shrink-0">
                <span className="font-mono text-[10px] text-zinc-400">
                  {p.days.filter((d) => done[d.doneId]).length}/{p.days.length}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${collapsed[p.title] ? "-rotate-90" : ""}`} />
              </span>
            </button>
            {!collapsed[p.title] && (
              <ul className="mt-1 flex flex-col gap-0.5">
                {p.days.map((d) => {
                  const active = d.slug === day.slug;
                  return (
                    <li key={d.slug}>
                      <Link
                        href={hrefFor(d)}
                        prefetch={false}
                        onClick={() => setDrawerOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-start gap-2.5 rounded-lg px-2 py-2 text-[13.5px] transition-colors ${
                          active ? "bg-brand-soft text-brand-dark" : "text-zinc-700 hover:bg-zinc-100"
                        }`}
                      >
                        <span
                          className={`mt-px grid place-items-center w-5 h-5 rounded-full flex-shrink-0 text-[10px] font-semibold border ${
                            done[d.doneId]
                              ? "bg-brand border-brand text-white"
                              : active
                                ? "border-brand/50 text-brand-dark bg-white"
                                : "border-zinc-300 text-zinc-500 bg-white"
                          }`}
                        >
                          {done[d.doneId] ? <Check className="w-3 h-3" strokeWidth={3} /> : d.num}
                        </span>
                        <span className={`leading-snug ${active ? "font-semibold" : ""}`}>{d.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        ))}
      </nav>

      {resources.length > 0 && (
        <div className="rounded-xl border border-border bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">Practice resources</p>
          <div className="mt-3 flex flex-col gap-1">
            {resources.map((r) => (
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
      <ReadingProgressBar />

      <div className="border-b border-border bg-white print:hidden">
        <div className="max-w-[1400px] mx-auto px-5 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href={`/courses/${courseId}`}
              aria-label={`Back to ${courseTitle} overview`}
              className="grid place-items-center w-9 h-9 rounded-full border border-border text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 transition-colors flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <p className="min-w-0 truncate text-sm font-medium text-zinc-600">
              <Link href={`/courses/${courseId}`} className="hover:text-zinc-900">
                {courseTitle}
              </Link>
              <span className="hidden sm:inline text-zinc-400">
                {" "}
                / Day {day.num} of {days.length}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center rounded-full border border-border bg-white">
              <button
                onClick={() => change(-1)}
                disabled={size === 0}
                aria-label="Smaller text"
                className="grid place-items-center w-9 h-9 rounded-l-full text-zinc-600 hover:bg-zinc-50 disabled:opacity-40"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-1 text-xs font-semibold text-zinc-600 select-none">Aa</span>
              <button
                onClick={() => change(1)}
                disabled={size === 2}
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
              <ListTree className="w-4 h-4" /> Days
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_220px] gap-8 xl:gap-10">
        <aside className="hidden lg:block print:hidden">
          <div ref={aside} className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto thin-scrollbar py-6 pr-2">
            {sidebar}
          </div>
        </aside>

        <article className={`min-w-0 py-8 md:py-10 ${SIZES[size]} leading-[1.75] text-zinc-700`}>
          <div className="max-w-[760px] mx-auto">
            <header className="mb-8">
              <p className="text-sm font-medium text-zinc-500">{day.phase}</p>
              <h1 className="mt-1.5 text-[28px] md:text-4xl font-semibold tracking-tight leading-tight text-zinc-900">
                Day {day.num}: {day.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                {markButton}
                <p className="flex flex-wrap gap-x-4 text-[14px] text-zinc-600 print:hidden">
                  {questionIds.length > 0 && (
                    <span>
                      Practice: <strong className="font-semibold text-zinc-900">{answered}/{questionIds.length}</strong>
                    </span>
                  )}
                  {day.quiz.length > 0 && (
                    <a href="#quick-quiz" className="underline decoration-zinc-300 underline-offset-4 hover:decoration-brand">
                      Quiz: <strong className="font-semibold text-zinc-900">{quizScore}/{day.quiz.length}</strong>
                    </a>
                  )}
                </p>
              </div>
            </header>

            <EarlierSql codes={day.setupSql} />
            <LessonContext.Provider value={lesson}>
              <MarkdownBlocks blocks={day.blocks} />
            </LessonContext.Provider>
            {day.quiz.length > 0 && <Quiz courseId={courseId} id={`${day.slug}:quiz`} questions={day.quiz} isPython={courseId === 7} />}

            <div className="mt-14 border-t border-zinc-200 pt-8 print:hidden">
              {markButton}
              <nav className="mt-6 grid grid-cols-2 gap-4" aria-label="Previous and next day">
                {prev ? (
                  <Link
                    href={hrefFor(prev)}
                    prefetch={false}
                    className="flex flex-col items-start gap-1 rounded-xl border border-border bg-white p-4 hover:border-brand/40"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
                      <ChevronLeft className="w-3.5 h-3.5" /> Day {prev.num}
                    </span>
                    <span className="text-sm font-semibold leading-snug text-zinc-900">{prev.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link
                    href={hrefFor(next)}
                    className="flex flex-col items-end gap-1 rounded-xl border border-border bg-white p-4 text-right hover:border-brand/40"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
                      Day {next.num} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-zinc-900">{next.title}</span>
                  </Link>
                ) : (
                  <Link
                    href="/courses"
                    className="flex flex-col items-end gap-1 rounded-xl border border-border bg-white p-4 text-right hover:border-brand/40"
                  >
                    <span className="text-xs font-medium text-zinc-500">Last day of this course</span>
                    <span className="text-sm font-semibold leading-snug text-zinc-900">See all courses</span>
                  </Link>
                )}
              </nav>
            </div>
          </div>
        </article>

        <aside className="hidden xl:block print:hidden">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto thin-scrollbar py-10">
            {sections.length > 0 && (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">On this page</p>
                <ul className="mt-3 flex flex-col border-l border-zinc-200">
                  {sections.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`-ml-px block border-l-2 py-1.5 pl-3 text-[13px] leading-snug transition-colors ${
                          activeId === h.id
                            ? "border-brand text-zinc-900 font-medium"
                            : "border-transparent text-zinc-500 hover:text-zinc-900"
                        }`}
                      >
                        {h.text.replace(/\*\*|`/g, "")}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>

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
