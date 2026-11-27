import RevealText from "@/components/landing/RevealText";
import TrackCarousel from "@/components/landing/TrackCarousel";
import Journey from "@/components/landing/Journey";

const worldChips = [
  { label: "SQL", x: "12%", y: "62%", d: "0s", mobile: true },
  { label: "React", x: "24%", y: "78%", d: "1.2s", mobile: false },
  { label: "Python", x: "80%", y: "64%", d: "0.6s", mobile: true },
  { label: "Git", x: "88%", y: "80%", d: "1.8s", mobile: false },
  { label: "Next.js", x: "64%", y: "84%", d: "2.4s", mobile: false },
  { label: "Linux", x: "36%", y: "90%", d: "0.9s", mobile: false },
  { label: "Docker", x: "6%", y: "86%", d: "2s", mobile: false },
  { label: "TypeScript", x: "50%", y: "72%", d: "1.5s", mobile: true },
];

const stats = [
  { value: "50", label: "days of SQL in Tenglish" },
  { value: "270+", label: "runnable code examples" },
  { value: "100%", label: "free, no sign-up" },
];

export default function Home() {
  return (
    <main className="w-full -mt-16">
      {/* ---------- Hero ---------- */}
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="world-plane" />
          {worldChips.map((c) => (
            <span
              key={c.label}
              className={`${c.mobile ? "" : "hidden sm:block"} float-y absolute -translate-x-1/2 rounded-[10px] bg-white px-3 py-1.5 text-[13px] tracking-tight text-ink/60 shadow-[0_0_0_1px_rgba(12,16,28,0.06),0_10px_20px_-12px_rgba(12,16,28,0.35)]`}
              style={{ left: c.x, top: c.y, animationDelay: c.d }}
            >
              {c.label}
            </span>
          ))}
          {/* fade the world into paper at the top, like haze */}
          <div className="absolute inset-x-0 top-0 h-[62%] bg-gradient-to-b from-paper via-paper/90 to-paper/0" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper/70 to-transparent" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-5 -mt-16">
          <RevealText
            as="h1"
            trigger="load"
            text="Learn engineering in Telugu."
            accent={["Telugu."]}
            breaks={[2]}
            className="text-[42px] sm:text-[56px] md:text-[68px] leading-[1.02] tracking-[-0.055em]"
          />
          <p className="animate-fade-rise-delay-2 mt-6 max-w-md text-[15px] sm:text-[16px] leading-relaxed text-mist">
            The first Telugu open-source &amp; engineering community. Learn industry skills, build real projects, and get
            hired — from zero.
          </p>
        </div>

        <div className="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[12px] text-ink/70">
          <span className="relative w-[14px] h-[22px] rounded-full border border-ink/50">
            <span className="scroll-dot absolute left-1/2 top-1 -ml-px w-[2px] h-[5px] rounded-full bg-ink/70" />
          </span>
          Scroll down
        </div>
      </section>

      {/* ---------- Dark: tracks ---------- */}
      <section className="relative bg-ink text-white pt-24 md:pt-32 pb-28 md:pb-36 [border-bottom-left-radius:50%_clamp(40px,8vw,120px)] [border-bottom-right-radius:50%_clamp(40px,8vw,120px)]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-3 max-w-2xl mx-auto mb-20 md:mb-24">
            {stats.map((s) => (
              <div key={s.label} className="text-center px-2">
                <p className="text-[34px] sm:text-[44px] leading-none tracking-[-0.05em] text-brand-light">{s.value}</p>
                <p className="mt-2 text-[12px] sm:text-[13px] leading-snug text-white/55">{s.label}</p>
              </div>
            ))}
          </div>
          <RevealText
            dark
            text="We teach the skills companies hire for."
            accent={["hire"]}
            className="text-center text-[30px] sm:text-[38px] md:text-[44px] leading-[1.08] tracking-[-0.05em] max-w-3xl mx-auto"
          />
        </div>
        <div className="mt-12">
          <TrackCarousel />
        </div>
      </section>

      {/* ---------- Journey ---------- */}
      <Journey />

      {/* ---------- Final CTA ---------- */}
      <section className="relative overflow-hidden pt-24 md:pt-32 pb-0 flex flex-col items-center text-center">
        <RevealText
          text="Built for Telugu engineers."
          accent={["Built"]}
          className="px-5 text-[36px] sm:text-[48px] md:text-[56px] leading-[1.04] tracking-[-0.055em]"
        />
        <p className="mt-5 px-5 text-[15px] text-mist">Start free. Stay free. Begin with 30 Days of SQL, then go Advanced.</p>

        <div className="relative w-full h-[340px] md:h-[420px] mt-10 pointer-events-none" aria-hidden="true">
          <div className="world-plane !bottom-0 !h-full" />
          {worldChips.slice(0, 6).map((c) => (
            <span
              key={c.label}
              className="float-y absolute -translate-x-1/2 rounded-[10px] bg-white px-3 py-1.5 text-[13px] tracking-tight text-ink/50 shadow-[0_0_0_1px_rgba(12,16,28,0.06),0_10px_20px_-12px_rgba(12,16,28,0.35)]"
              style={{ left: c.x, top: `calc(${c.y} - 20%)`, animationDelay: c.d }}
            >
              {c.label}
            </span>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-paper via-paper/40 to-transparent" />
        </div>
      </section>
    </main>
  );
}
