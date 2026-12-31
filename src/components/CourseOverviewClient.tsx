"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import type { Phase } from "@/lib/courseContent";
import { useCourseProgress } from "@/lib/courseProgress";

/** Start / Continue button with the student's progress. Also forwards old "/courses/7#day-12" links. */
export function CourseStart({ courseId, phases }: { courseId: number; phases: Phase[] }) {
  const router = useRouter();
  const { done } = useCourseProgress(courseId);
  const days = phases.flatMap((p) => p.days);
  const completed = days.filter((d) => done[d.doneId]).length;
  const next = days.find((d) => !done[d.doneId]) ?? days[0];
  const pct = days.length ? Math.round((completed / days.length) * 100) : 0;

  useEffect(() => {
    const forward = () => {
      const slug = window.location.hash.match(/^#(day-\d+)(?:-|$)/)?.[1];
      if (slug && phases.some((p) => p.days.some((d) => d.slug === slug))) router.replace(`/courses/${courseId}/${slug}`);
    };
    forward();
    window.addEventListener("hashchange", forward);
    return () => window.removeEventListener("hashchange", forward);
  }, [courseId, phases, router]);

  if (!next) return null;
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
      <Link
        href={`/courses/${courseId}/${next.slug}`}
        className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-[15px] font-semibold text-white hover:bg-zinc-700 transition-colors"
      >
        {completed === 0 ? "Start Day 1" : completed === days.length ? "Read again from Day 1" : `Continue: Day ${next.num}`}
        <ArrowRight className="w-4 h-4" />
      </Link>
      <div className="w-full sm:w-56">
        <div className="flex justify-between text-xs text-zinc-500">
          <span>{completed === days.length ? "Course complete. Great work!" : `${pct}% complete`}</span>
          <span className="font-mono">
            {completed}/{days.length}
          </span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-zinc-200/70 overflow-hidden">
          <div className="h-full rounded-full bg-brand-gradient transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

/** Every day of the course, grouped by phase. */
export function CourseDayList({ courseId, phases }: { courseId: number; phases: Phase[] }) {
  const { done } = useCourseProgress(courseId);
  return (
    <div className="flex flex-col gap-10">
      {phases.map((p) => (
        <section key={p.title}>
          <h2 className="text-lg font-semibold text-zinc-900">{p.title}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {p.days.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/courses/${courseId}/${d.slug}`}
                  prefetch={false}
                  className="flex h-full items-center gap-3.5 rounded-xl border border-border bg-white p-4 hover:border-brand/40 transition-colors"
                >
                  <span
                    className={`grid place-items-center w-9 h-9 rounded-full flex-shrink-0 text-sm font-semibold border ${
                      done[d.doneId] ? "bg-brand border-brand text-white" : "border-zinc-300 text-zinc-600"
                    }`}
                  >
                    {done[d.doneId] ? <Check className="w-4 h-4" strokeWidth={3} aria-label="Completed" /> : d.num}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-zinc-500">Day {d.num}</span>
                    <span className="block text-[15px] font-semibold leading-snug text-zinc-900">{d.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
