import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BarChart3, Clock, ExternalLink, Layers } from "lucide-react";
import { coursesData } from "@/lib/coursesData";
import { getCourseContent } from "@/lib/courseContent";
import { MarkdownBlocks } from "@/components/Markdown";
import { CourseDayList, CourseStart } from "@/components/CourseOverviewClient";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return coursesData.map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getCourseContent((await params).id);
  if (!content) return { title: "Course not found — Engineerudu" };
  return { title: `${content.course.title} course in Tenglish — Engineerudu`, description: content.course.description };
}

export default async function CoursePage({ params }: Props) {
  const content = await getCourseContent((await params).id);
  if (!content) notFound();
  const { course, intro, phases } = content;
  const resources = course.modules[0].lessons[0].resources;

  // The day list below replaces the file's own contents heading and phase table
  const notes = intro.filter(
    (b) => !(b.type === "heading" && /^table of contents$/i.test(b.text)) && !(b.type === "table" && b.headers[0] === "Phase")
  );

  return (
    <main className="w-full">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-5 pt-10 pb-12 md:pt-14">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All courses
          </Link>
          <h1 className="mt-5 text-[36px] md:text-[48px] tracking-[-0.045em] leading-[1.08] text-ink">{course.title}</h1>
          <p className="mt-4 text-lg text-zinc-600 max-w-3xl leading-relaxed">{course.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-600">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-zinc-400" /> {course.days} days
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-zinc-400" /> {course.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-zinc-400" /> {course.level}
            </span>
          </div>
          <CourseStart courseId={course.id} phases={phases} />
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-5 py-12 pb-24">
        <CourseDayList courseId={course.id} phases={phases} />

        {notes.length > 0 && (
          <section className="mt-16 border-t border-zinc-200 pt-10 text-[16.5px] leading-[1.75] text-zinc-700">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">Before you start</h2>
            <MarkdownBlocks blocks={notes} />
          </section>
        )}

        {resources.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-semibold text-zinc-900">Practice resources</h2>
            <ul className="mt-3 flex flex-col">
              {resources.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-1.5 text-[15px] text-zinc-700 hover:text-zinc-900"
                  >
                    {r.name} <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
