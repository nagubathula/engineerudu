"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GithubIcon } from "@/components/icons";
import { site } from "@/lib/site";

const links = [
  { href: "/courses", label: "Courses", match: "/courses" },
  { href: "/resources/free/students", label: "Resources", match: "/resources" },
  { href: "/projects", label: "Projects", match: "/projects" },
  { href: "/blog", label: "Blog", match: "/blog" },
];

/** Minimal top bar — primary navigation lives in the floating Dock. */
export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // On the landing page the dock is the navigation, so the bar steps aside once you scroll.
  const hideOnHome = pathname === "/" && scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 print:hidden ${
        hideOnHome
          ? "-translate-y-full opacity-0"
          : scrolled
            ? "bg-paper/80 backdrop-blur-xl shadow-[0_1px_0_rgba(12,16,28,0.06)]"
            : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-ink" aria-label="Engineerudu home">
          <span className="relative grid place-items-center w-7 h-7 rounded-[9px] bg-ink text-white text-[13px] font-medium">
            e
            <span className="absolute -right-0.5 -top-0.5 w-2 h-2 rounded-full bg-brand ring-2 ring-paper" />
          </span>
          <span className="text-[19px] tracking-[-0.04em]">engineerudu</span>
        </Link>

        <div className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hidden sm:inline-flex px-3.5 py-2 rounded-full text-[14px] tracking-tight transition-colors ${
                pathname.startsWith(l.match) ? "text-ink" : "text-mist hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {site.githubUrl && (
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Engineerudu on GitHub"
              className="ml-1 grid place-items-center w-9 h-9 rounded-full text-ink hover:bg-ink/5 transition-colors"
            >
              <GithubIcon className="w-[18px] h-[18px]" />
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
