"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Braces,
  Database,
  FolderGit2,
  GitBranch,
  Globe,
  Languages,
  Network,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";

type Track = {
  title: string;
  kind: "Course" | "Project";
  badge: { label: string; icon: LucideIcon; tone: "hot" | "live" | "soon" };
  categories: string[];
  href: string;
  meta: string;
  icon: LucideIcon;
  art: { from: string; to: string; snippet: string };
  stack: string[];
};

const tracks: Track[] = [
  {
    title: "SQL & Databases",
    kind: "Course",
    badge: { label: "Live", icon: Sparkles, tone: "live" },
    categories: ["Popular", "Courses", "Data"],
    href: "/courses/4",
    meta: "30 days · Tenglish",
    icon: Database,
    art: { from: "#d9f7e3", to: "#a7e8c2", snippet: "SELECT name, branch\nFROM students\nWHERE age >= 18\nORDER BY name;" },
    stack: ["SQL", "MySQL", "PG"],
  },
  {
    title: "Advanced SQL",
    kind: "Course",
    badge: { label: "New", icon: Sparkles, tone: "live" },
    categories: ["Popular", "Courses", "Data", "Career"],
    href: "/courses/5",
    meta: "20 days · Tenglish",
    icon: Database,
    art: {
      from: "#d1fae5",
      to: "#6ee7b7",
      snippet: "RANK() OVER (\n  PARTITION BY dept\n  ORDER BY salary DESC\n) AS rnk",
    },
    stack: ["Window", "CTE", "Index"],
  },
  {
    title: "Engineerudu Portal",
    kind: "Project",
    badge: { label: "Planned", icon: Sparkles, tone: "soon" },
    categories: ["Popular", "Projects", "Web"],
    href: "/projects",
    meta: "Open-source project · Next.js",
    icon: FolderGit2,
    art: { from: "#e5e7eb", to: "#cbd5e1", snippet: "export default function\n  Page() {\n  return <Hero />;\n}" },
    stack: ["Next", "TS", "TW"],
  },
  {
    title: "Telugu Tech Dictionary",
    kind: "Project",
    badge: { label: "Planned", icon: Sparkles, tone: "soon" },
    categories: ["Popular", "Projects"],
    href: "/projects",
    meta: "Open-source project · React",
    icon: Languages,
    art: { from: "#fef3c7", to: "#fde68a", snippet: '{\n  "database":\n    "డేటాబేస్"\n}' },
    stack: ["React", "Node", "Mongo"],
  },
  {
    title: "Web Development",
    kind: "Course",
    badge: { label: "Coming soon", icon: Sparkles, tone: "soon" },
    categories: ["Popular", "Courses", "Web"],
    href: "/courses",
    meta: "HTML → React → Next.js",
    icon: Globe,
    art: { from: "#dbeafe", to: "#bfdbfe", snippet: "<main>\n  <h1>Namaskaram</h1>\n</main>" },
    stack: ["HTML", "CSS", "JS"],
  },
  {
    title: "Python for Engineers",
    kind: "Course",
    badge: { label: "Coming soon", icon: Sparkles, tone: "soon" },
    categories: ["Popular", "Courses", "Data"],
    href: "/courses",
    meta: "Basics to automation",
    icon: Terminal,
    art: { from: "#ede9fe", to: "#ddd6fe", snippet: 'def greet(name):\n    return f"Hi {name}"' },
    stack: ["Py", "Pandas"],
  },
  {
    title: "Git & GitHub",
    kind: "Course",
    badge: { label: "Coming soon", icon: Sparkles, tone: "soon" },
    categories: ["Popular", "Courses", "Career"],
    href: "/courses",
    meta: "Your first pull request",
    icon: GitBranch,
    art: { from: "#ffe4e6", to: "#fecdd3", snippet: "git checkout -b fix\ngit commit -m \"docs\"\ngit push origin fix" },
    stack: ["Git", "GH"],
  },
  {
    title: "DSA in Telugu",
    kind: "Course",
    badge: { label: "Coming soon", icon: Sparkles, tone: "soon" },
    categories: ["Courses", "Career"],
    href: "/courses",
    meta: "Crack the interview",
    icon: Network,
    art: { from: "#cffafe", to: "#a5f3fc", snippet: "while (lo <= hi) {\n  mid = (lo + hi) >> 1;\n}" },
    stack: ["Java", "C++"],
  },
  {
    title: "Student Portfolio",
    kind: "Project",
    badge: { label: "Planned", icon: Sparkles, tone: "soon" },
    categories: ["Projects", "Career", "Web"],
    href: "/projects",
    meta: "Open-source project · Vite",
    icon: Braces,
    art: { from: "#f5f5f4", to: "#d6d3d1", snippet: "npm create vite@latest\ncd portfolio\nnpm run dev" },
    stack: ["Vite", "JS"],
  },
];

const categories = ["Popular", "Courses", "Projects", "Data", "Web", "Career"];

const badgeTone = {
  hot: "bg-ink text-white",
  live: "bg-white text-brand-dark",
  soon: "bg-white/80 text-mist",
};

export default function TrackCarousel() {
  const [cat, setCat] = useState("Popular");
  const rail = useRef<HTMLDivElement>(null);
  const shown = tracks.filter((t) => t.categories.includes(cat));

  const scrollBy = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <div>
      {/* Category tabs */}
      <div className="flex justify-center px-5">
        <div className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar" role="tablist">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => {
                setCat(c);
                rail.current?.scrollTo({ left: 0, behavior: "smooth" });
              }}
              className={`relative whitespace-nowrap pb-2 text-[13px] tracking-tight transition-colors ${
                cat === c ? "text-white font-semibold" : "text-white/55 hover:text-white/85"
              }`}
            >
              {c}
              {cat === c && <span className="absolute left-0 right-0 -bottom-px h-px bg-white" />}
            </button>
          ))}
        </div>
      </div>

      {/* Rail */}
      <div className="relative mt-10">
        <div
          ref={rail}
          className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-[max(20px,calc((100vw-1200px)/2))] pb-4"
        >
          {shown.map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className="group relative snap-start shrink-0 w-[250px] sm:w-[290px] aspect-[3/4] overflow-hidden rounded-[18px] bg-white transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Art */}
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(160deg, ${t.art.from} 0%, ${t.art.to} 100%)` }}
              >
                <div
                  className="absolute inset-0 opacity-[0.35]"
                  style={{
                    backgroundImage: "radial-gradient(rgba(11,11,12,0.18) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                <pre className="absolute left-5 right-5 top-14 font-mono text-[12.5px] leading-[1.7] text-ink/45 whitespace-pre-wrap">
                  {t.art.snippet}
                </pre>
                <t.icon
                  className="absolute -right-6 top-24 w-44 h-44 text-ink/[0.07] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                  strokeWidth={1.25}
                />
              </div>

              {/* Badge */}
              <span
                className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] tracking-tight shadow-sm ${badgeTone[t.badge.tone]}`}
              >
                <t.badge.icon className="w-3 h-3" /> {t.badge.label}
              </span>
              <span className="absolute right-3.5 top-3.5 rounded-full bg-white/70 px-2 py-0.5 text-[10.5px] text-mist backdrop-blur">
                {t.kind}
              </span>

              {/* Footer */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/95 to-white/0 px-5 pb-5 pt-16">
                <p className="text-[12px] text-mist tracking-tight">{t.meta}</p>
                <h3 className="mt-0.5 text-[23px] leading-tight tracking-[-0.04em] text-ink">{t.title}</h3>
                <div className="mt-3 flex items-center gap-1.5">
                  {t.stack.map((s) => (
                    <span
                      key={s}
                      className="grid place-items-center h-7 min-w-7 px-2 rounded-full bg-ink/[0.06] text-[10.5px] font-medium text-ink/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="grid place-items-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="grid place-items-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
