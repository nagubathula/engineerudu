import Link from "next/link";
import { ArrowRight, Clock, Database, GitBranch, BarChart3, Layers, Sparkles, Terminal } from "lucide-react";
import { coursesData } from "@/lib/coursesData";

export default function CoursesPage() {
  return (
    <main className="w-full">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-14 md:pt-20 md:pb-16">
          <p className="animate-fade-rise text-sm font-semibold text-brand">Courses</p>
          <h1 className="animate-fade-rise-delay mt-2 text-[44px] md:text-[60px] tracking-[-0.055em] text-ink max-w-3xl leading-[1.02]">
            Upskill for the <span className="text-brand-gradient">real world.</span>
          </h1>
          <p className="animate-fade-rise-delay-2 mt-4 text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Industry-relevant curriculum in simple Tenglish, designed to bridge the gap between your college syllabus
            and real engineering standards.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {coursesData.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="card card-hover group overflow-hidden flex flex-col"
            >
              <div className="relative h-36 bg-gradient-to-br from-brand-soft via-white to-lime-50 border-b border-border flex items-end p-6">
                {course.badge && (
                  <span className="absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-white/90 border border-border px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
                    <Sparkles className="w-3 h-3" /> {course.badge}
                  </span>
                )}
                <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white border border-border shadow-sm text-brand">
                  {course.icon === "git" ? (
                    <GitBranch className="w-7 h-7" />
                  ) : course.icon === "python" ? (
                    <Terminal className="w-7 h-7" />
                  ) : (
                    <Database className="w-7 h-7" />
                  )}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-brand-dark transition-colors">
                  {course.title}
                </h2>
                <p className="mt-2 text-[15px] text-zinc-600 leading-relaxed flex-grow">{course.description}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-zinc-600">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1">
                    <Clock className="w-3.5 h-3.5" /> {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1">
                    <BarChart3 className="w-3.5 h-3.5" /> {course.level}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1">
                    <Layers className="w-3.5 h-3.5" /> {course.days} days
                  </span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Start learning <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}

          <div className="rounded-[1.25rem] border border-dashed border-zinc-300 p-8 flex flex-col items-center justify-center text-center min-h-[320px]">
            <span className="grid place-items-center w-12 h-12 rounded-full bg-zinc-100 text-zinc-500">
              <Layers className="w-5 h-5" />
            </span>
            <h3 className="mt-4 font-semibold text-zinc-800">More courses coming soon</h3>
            <p className="mt-1.5 text-sm text-zinc-500 max-w-xs">
              Web Development and DSA tracks are in the works.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
