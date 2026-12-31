import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { coursesData } from "@/lib/coursesData";
import { getCourseContent } from "@/lib/courseContent";
import CourseReader from "@/components/CourseReader";

type Props = { params: Promise<{ id: string; day: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const all = await Promise.all(coursesData.map((c) => getCourseContent(String(c.id))));
  return all.flatMap((c) => c!.days.map((d) => ({ id: String(c!.course.id), day: d.slug })));
}

async function load(params: Props["params"]) {
  const { id, day: slug } = await params;
  const content = await getCourseContent(id);
  const day = content?.days.find((d) => d.slug === slug);
  return content && day ? { ...content, day } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load(params);
  if (!found) return { title: "Lesson not found — Engineerudu" };
  const { course, day } = found;
  const first = day.blocks.find((b) => b.type === "paragraph");
  const summary = first?.type === "paragraph" ? first.text.replace(/\*\*|`/g, "") : course.description;
  return {
    title: `Day ${day.num}: ${day.title} | ${course.title} — Engineerudu`,
    description: summary.length > 160 ? `${summary.slice(0, 157).trimEnd()}...` : summary,
  };
}

export default async function CourseDayPage({ params }: Props) {
  const found = await load(params);
  if (!found) notFound();
  const { course, phases, day } = found;
  return (
    <CourseReader
      key={day.slug}
      courseId={course.id}
      courseTitle={course.title}
      resources={course.modules[0].lessons[0].resources}
      phases={phases}
      day={day}
    />
  );
}
