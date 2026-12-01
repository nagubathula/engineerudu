import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, FileText, FolderGit2 } from "lucide-react";

const routes = [
  { href: "/courses", label: "Courses", note: "Learn in Tenglish", icon: BookOpen },
  { href: "/projects", label: "Projects", note: "Build in the open", icon: FolderGit2 },
  { href: "/blog", label: "Blog", note: "Guides & project picks", icon: FileText },
];

export default function NotFound() {
  return (
    <main className="relative overflow-hidden -mt-16 min-h-[100svh] flex flex-col items-center justify-center px-5 pt-24 pb-40">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="world-plane" />
        <div className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-paper via-paper/90 to-paper/0" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="animate-fade-rise font-mono text-[13px] tracking-tight text-mist">
          <span className="text-brand">404</span> · page not found
        </p>
        <h1 className="animate-fade-rise-delay mt-4 text-[40px] sm:text-[56px] md:text-[64px] leading-[1.02] tracking-[-0.055em] text-ink">
          This page took a <span className="text-brand-gradient">wrong turn.</span>
        </h1>
        <p className="animate-fade-rise-delay-2 mt-5 max-w-md text-[15px] sm:text-[16px] leading-relaxed text-mist">
          The link may be old or mistyped. Pick up where you left off from one of these.
        </p>

        <div className="animate-fade-rise-delay-2 mt-10 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
          {routes.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="card card-hover group flex items-center gap-3 p-4 text-left"
            >
              <span className="grid place-items-center w-10 h-10 shrink-0 rounded-[12px] bg-brand-soft text-brand-dark">
                <r.icon className="w-[18px] h-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] tracking-tight text-ink">{r.label}</span>
                <span className="block truncate text-[12.5px] text-mist">{r.note}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-mist transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 text-[14px] text-ink/70 hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>
      </div>
    </main>
  );
}
