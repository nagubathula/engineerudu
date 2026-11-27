import Link from "next/link";
import { ArrowRight, Clock3, FolderGit2 } from "lucide-react";

// Planned open-source projects. None of these exist yet — add repo/live links here once they do.
const projects = [
  {
    id: 1,
    name: "Engineerudu Portal",
    description:
      "The platform you're on right now. It will open up for contributors to build features, improve the UI and fix bugs.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 2,
    name: "Telugu Tech Dictionary",
    description:
      "An open dictionary that explains technical jargon in simple Telugu. Planned as the first beginner-friendly project.",
    techStack: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    name: "Student Portfolio Template",
    description: "A customizable portfolio template for engineering students to showcase their courses and work.",
    techStack: ["HTML", "CSS", "JavaScript", "Vite"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="w-full">
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-14 md:pt-20 md:pb-16">
          <p className="animate-fade-rise inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            <Clock3 className="w-4 h-4" /> Coming soon
          </p>
          <h1 className="animate-fade-rise-delay mt-2 text-[44px] md:text-[60px] tracking-[-0.055em] text-ink max-w-3xl leading-[1.02]">
            Learn by <span className="text-brand-gradient">building.</span>
          </h1>
          <p className="animate-fade-rise-delay-2 mt-4 text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Open-source projects you&apos;ll be able to contribute to and add to your portfolio. They&apos;re being set
            up now — here&apos;s what&apos;s planned.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article key={p.id} className="card p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand-soft text-brand-dark">
                  <FolderGit2 className="w-5 h-5" />
                </span>
                <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-zinc-500">
                  Planned
                </span>
              </div>

              <h2 className="mt-5 text-lg font-semibold text-zinc-900">{p.name}</h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed flex-grow">{p.description}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.techStack.map((t) => (
                  <span key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-32">
        <div className="card p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">Start with the basics meanwhile.</h2>
            <p className="mt-2 text-zinc-600">
              Every project here uses a database. The 30 Days of SQL course gets you ready to contribute.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
          >
            Browse courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
