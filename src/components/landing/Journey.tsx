"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import RevealText from "./RevealText";
import { useScrollProgress } from "./useScrollProgress";
import { EditorMockup, PortfolioMockup, PullRequestMockup, ReaderMockup, ReviewMockup } from "./Mockups";

const steps: { title: string; accent: string; body: string; mock: ReactNode; soon?: boolean }[] = [
  {
    title: "Learn it in Telugu.",
    accent: "Telugu.",
    body: "Daily lessons in simple Tenglish — real examples from colleges, banks and apps you use every day.",
    mock: <ReaderMockup />,
  },
  {
    title: "Practice every single day.",
    accent: "day.",
    body: "Every lesson ends with code and homework, so concepts turn into muscle memory.",
    mock: <EditorMockup />,
  },
  {
    title: "Build real projects.",
    accent: "real",
    body: "Ship features to open-source products that real people use — not throwaway college assignments.",
    mock: <PullRequestMockup />,
    soon: true,
  },
  {
    title: "Get your code reviewed.",
    accent: "reviewed.",
    body: "Maintainers will review your pull requests and coach you the way senior engineers do at work.",
    mock: <ReviewMockup />,
    soon: true,
  },
  {
    title: "Build your portfolio.",
    accent: "portfolio.",
    body: "Finished courses and merged PRs become proof of skill that recruiters can verify.",
    mock: <PortfolioMockup />,
    soon: true,
  },
];

function InView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out motion-reduce:transition-none"
      style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(40px) scale(0.98)" }}
    >
      {children}
    </div>
  );
}

export default function Journey() {
  const lineRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(lineRef, "through");

  return (
    <section className="relative max-w-[1200px] mx-auto px-5 pt-32 md:pt-44 pb-24">
      <RevealText
        text="Learn the job by doing it."
        accent={["Learn"]}
        className="text-center text-[34px] sm:text-[44px] md:text-[52px] leading-[1.05] tracking-[-0.055em]"
      />

      <div ref={lineRef} className="relative mt-20 md:mt-28">
        {/* Timeline line */}
        <div className="absolute left-[11px] md:left-[15px] top-0 bottom-0 w-px bg-zinc-200" aria-hidden="true">
          <div className="w-full bg-gradient-to-b from-brand-light to-brand" style={{ height: `${progress * 100}%` }} />
        </div>

        <ol className="flex flex-col gap-24 md:gap-40">
          {steps.map((s, i) => (
            <li key={s.title} className="relative grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] gap-10 md:gap-16 items-center">
              <div className="pl-10 md:pl-14 relative">
                <span
                  className={`absolute left-[5px] md:left-[9px] top-2 w-[13px] h-[13px] rounded-full border-2 transition-colors duration-300 ${
                    progress * steps.length > i + 0.15 ? "border-brand bg-brand" : "border-zinc-300 bg-paper"
                  }`}
                />
                <p className="flex items-center gap-2 font-mono text-[12px] text-mist">
                  0{i + 1}
                  {s.soon && (
                    <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 font-sans text-[11px] tracking-tight text-zinc-600">
                      Coming soon
                    </span>
                  )}
                </p>
                <RevealText
                  text={s.title}
                  accent={[s.accent]}
                  as="h3"
                  className="mt-2 text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.05em]"
                />
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mist">{s.body}</p>
              </div>
              <div className="pl-10 md:pl-0">
                <InView>{s.mock}</InView>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
