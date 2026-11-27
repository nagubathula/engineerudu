import { Check, CheckCircle2, CircleDot, GitPullRequest, Lightbulb, MapPin, MessageSquare, Play } from "lucide-react";

/* Product mockups used in the "Learn by doing" journey. Pure markup, no images. */

const frame = "rounded-[18px] overflow-hidden shadow-[0_0_0_1px_rgba(12,16,28,0.06),0_30px_60px_-30px_rgba(12,16,28,0.45)]";

export function ReaderMockup() {
  const days = ["Introduction to Databases", "DDL Basics", "Table Modifications", "Relational Constraints", "DML: INSERT, UPDATE"];
  return (
    <div className={`${frame} bg-white`}>
      <div className="flex items-center gap-1.5 border-b border-zinc-100 px-4 py-3">
        <span className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
        <span className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
        <span className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
        <span className="ml-3 text-[11px] text-mist">Engineerudu · 30 Days of SQL</span>
      </div>
      <div className="grid grid-cols-[150px_1fr] sm:grid-cols-[180px_1fr]">
        <div className="border-r border-zinc-100 p-3 flex flex-col gap-1">
          <div className="mb-2 rounded-lg border border-zinc-100 p-2.5">
            <p className="text-[10px] text-mist">Your progress</p>
            <div className="mt-1.5 h-1.5 rounded-full bg-zinc-100">
              <div className="h-full w-2/5 rounded-full bg-brand-gradient" />
            </div>
          </div>
          {days.map((d, i) => (
            <div
              key={d}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[10.5px] ${i === 2 ? "bg-brand-soft text-brand-dark" : "text-zinc-600"}`}
            >
              <span
                className={`grid place-items-center w-4 h-4 rounded-full text-[8px] flex-shrink-0 ${
                  i < 2 ? "bg-brand text-white" : "border border-zinc-300"
                }`}
              >
                {i < 2 ? <Check className="w-2.5 h-2.5" strokeWidth={3} /> : i + 1}
              </span>
              <span className="truncate">{d}</span>
            </div>
          ))}
        </div>
        <div className="p-5">
          <p className="text-[10px] uppercase tracking-[0.14em] text-brand">Day 3</p>
          <p className="mt-1 text-[17px] tracking-[-0.03em] text-ink">Table Modifications</p>
          <p className="mt-3 text-[11.5px] leading-relaxed text-zinc-600">
            Table create chesaka structure change cheyali ante <span className="font-mono text-emerald-700">ALTER TABLE</span> use
            chestham. Kotha column add cheyochu, rename cheyochu.
          </p>
          <div className="mt-3 rounded-lg bg-zinc-950 p-3 font-mono text-[10.5px] leading-relaxed text-zinc-300">
            <span className="text-brand-light">ALTER TABLE</span> students
            <br />
            <span className="text-brand-light">ADD</span> email <span className="text-brand-light">VARCHAR</span>(100);
          </div>
          <div className="mt-3 flex gap-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-[10.5px] text-zinc-700">
            <Lightbulb className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            Tip: ALTER chese mundu backup teesukondi!
          </div>
        </div>
      </div>
    </div>
  );
}

export function EditorMockup() {
  const rows = [
    ["CSE", "128"],
    ["ECE", "96"],
    ["MECH", "74"],
  ];
  return (
    <div className={`${frame} bg-zinc-950 text-zinc-300`}>
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-3 text-[11px]">
          <span className="rounded-md bg-white/10 px-2 py-1 text-white">day9_homework.sql</span>
          <span className="text-zinc-500">schema.sql</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-brand px-2.5 py-1 text-[11px] text-white">
          <Play className="w-3 h-3 fill-current" /> Run
        </span>
      </div>
      <pre className="px-5 py-4 font-mono text-[12px] leading-[1.9]">
        <span className="text-zinc-600 select-none">1 </span>
        <span className="text-zinc-500 italic">-- Branch wise students count</span>
        {"\n"}
        <span className="text-zinc-600 select-none">2 </span>
        <span className="text-brand-light">SELECT</span> branch, <span className="text-sky-300">COUNT</span>(*) <span className="text-brand-light">AS</span> total
        {"\n"}
        <span className="text-zinc-600 select-none">3 </span>
        <span className="text-brand-light">FROM</span> students
        {"\n"}
        <span className="text-zinc-600 select-none">4 </span>
        <span className="text-brand-light">GROUP BY</span> branch
        {"\n"}
        <span className="text-zinc-600 select-none">5 </span>
        <span className="text-brand-light">ORDER BY</span> total <span className="text-brand-light">DESC</span>;
      </pre>
      <div className="border-t border-white/10 px-5 py-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-500">Result · 3 rows · 4 ms</span>
          <span className="inline-flex items-center gap-1 text-brand-light">
            <CheckCircle2 className="w-3.5 h-3.5" /> Homework passed
          </span>
        </div>
        <div className="mt-3 overflow-hidden rounded-lg border border-white/10 text-[11.5px]">
          <div className="grid grid-cols-2 bg-white/5 px-3 py-1.5 text-zinc-400">
            <span>branch</span>
            <span>total</span>
          </div>
          {rows.map((r) => (
            <div key={r[0]} className="grid grid-cols-2 border-t border-white/5 px-3 py-1.5 font-mono">
              <span>{r[0]}</span>
              <span className="text-sky-300">{r[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PullRequestMockup() {
  return (
    <div className={`${frame} bg-white`}>
      <div className="border-b border-zinc-100 px-5 py-4">
        <p className="text-[11px] text-mist">engineerudu / tech-dictionary</p>
        <p className="mt-1 text-[17px] tracking-[-0.03em] text-ink">
          feat: add Telugu search for glossary terms <span className="text-mist">#142</span>
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand px-2.5 py-1 text-[11px] text-white">
          <GitPullRequest className="w-3.5 h-3.5" /> Open
        </span>
      </div>
      <div className="px-5 py-4 grid gap-2.5">
        {[
          ["src/search/index.ts", "+48", "−6"],
          ["src/data/glossary.json", "+212", "−0"],
          ["tests/search.test.ts", "+35", "−0"],
        ].map(([f, a, d]) => (
          <div key={f} className="flex items-center justify-between rounded-lg border border-zinc-100 px-3 py-2 text-[12px]">
            <span className="font-mono text-zinc-700">{f}</span>
            <span className="font-mono">
              <span className="text-emerald-600">{a}</span> <span className="text-rose-500">{d}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-zinc-100 px-5 py-4 flex flex-col gap-2 text-[12px]">
        {["Lint", "Unit tests", "Preview deploy"].map((c) => (
          <div key={c} className="flex items-center gap-2 text-zinc-700">
            <CheckCircle2 className="w-4 h-4 text-brand" /> {c}
            <span className="ml-auto text-mist">passed</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewMockup() {
  return (
    <div className={`${frame} bg-white p-5 flex flex-col gap-4`}>
      <div className="rounded-lg bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-300">
        <span className="text-zinc-600">42 </span>
        <span className="text-rose-300">- const results = terms.filter(t =&gt; t.en == query)</span>
        <br />
        <span className="text-zinc-600">42 </span>
        <span className="text-emerald-300">+ const results = index.search(normalize(query))</span>
      </div>
      {[
        {
          who: "SR",
          name: "Sai R.",
          role: "Maintainer",
          text: "Nice! Index vadadam valla search chala fast ayindi. Oka test case add cheyandi for empty query.",
          tone: "bg-ink text-white",
        },
        { who: "YO", name: "You", role: "Contributor", text: "Done — added the test and fixed the edge case. 🙌", tone: "bg-brand text-white" },
      ].map((c) => (
        <div key={c.name} className="flex gap-3">
          <span className={`grid place-items-center w-8 h-8 rounded-full text-[11px] flex-shrink-0 ${c.tone}`}>{c.who}</span>
          <div className="flex-1 rounded-xl border border-zinc-100 bg-zinc-50/60 p-3">
            <p className="text-[12px] text-ink">
              {c.name} <span className="text-mist">· {c.role}</span>
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-zinc-600">{c.text}</p>
          </div>
        </div>
      ))}
      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-[12px] text-emerald-800">
        <CheckCircle2 className="w-4 h-4" /> Approved and merged into <span className="font-mono">main</span>
        <MessageSquare className="ml-auto w-3.5 h-3.5 text-emerald-600" />
      </div>
    </div>
  );
}

export function PortfolioMockup() {
  // deterministic contribution heatmap
  const cells = Array.from({ length: 7 * 20 }, (_, i) => ((i * 37 + (i % 7) * 11) % 9) / 8);
  return (
    <div className={`${frame} bg-white`}>
      <div className="h-20 bg-gradient-to-r from-ink via-zinc-700 to-zinc-300" />
      <div className="px-5 pb-5">
        <div className="-mt-9 flex items-end justify-between">
          <span className="grid place-items-center w-[72px] h-[72px] rounded-full border-4 border-white bg-brand-gradient text-white text-[22px] tracking-tight">
            YN
          </span>
          <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] text-brand-dark">
            <CircleDot className="w-3 h-3" /> Open to work
          </span>
        </div>
        <p className="mt-3 text-[18px] tracking-[-0.03em] text-ink">Your Name</p>
        <p className="text-[12px] text-zinc-600">Backend Engineer · SQL · Next.js</p>
        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-mist">
          <MapPin className="w-3 h-3" /> Hyderabad, Telangana
        </p>

        <div className="mt-4 flex gap-4 border-b border-zinc-100 text-[11.5px]">
          {["Projects", "Skills", "Contributions", "Certificates"].map((t, i) => (
            <span key={t} className={`pb-2 ${i === 2 ? "border-b-2 border-ink text-ink" : "text-mist"}`}>
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 grid grid-flow-col grid-rows-7 gap-[3px] w-fit">
          {cells.map((v, i) => (
            <span
              key={i}
              className="w-[9px] h-[9px] rounded-[2px]"
              style={{ background: v < 0.2 ? "#eef0f2" : `rgba(0,163,58,${0.2 + v * 0.8})` }}
            />
          ))}
        </div>
        <p className="mt-2 text-[11px] text-mist">Courses completed and open-source contributions</p>
      </div>
    </div>
  );
}
