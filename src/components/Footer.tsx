import Link from "next/link";
import { GithubIcon } from "@/components/icons";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white print:hidden">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-8 md:items-center justify-between">
        <div className="flex flex-col gap-2">
          <Link href="/" className="flex items-center gap-2 text-ink">
            <span className="relative grid place-items-center w-7 h-7 rounded-[9px] bg-ink text-white text-[13px] font-medium">
              e
              <span className="absolute -right-0.5 -top-0.5 w-2 h-2 rounded-full bg-brand ring-2 ring-white" />
            </span>
            <span className="text-[19px] tracking-[-0.04em]">engineerudu</span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-sm">
            The first Telugu open source &amp; engineering community. Learn, build and grow together.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-600">
          <Link href="/courses" className="hover:text-zinc-900">Courses</Link>
          <Link href="/resources/free/students" className="hover:text-zinc-900">Resources</Link>
          <Link href="/projects" className="hover:text-zinc-900">Projects</Link>
          <Link href="/blog" className="hover:text-zinc-900">Blog</Link>
          {site.githubUrl && (
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-zinc-900"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="max-w-6xl mx-auto px-5 pt-5 pb-32 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Engineerudu. Built by the community, for the community.
        </p>
      </div>
    </footer>
  );
}
