import Link from 'next/link';
import { ArrowRight, Code, BookOpen, Users, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="w-full relative overflow-hidden flex flex-col items-center min-h-screen">
      
      {/* Massive Sweeping Green Gradient (Reference Style) */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-[90vh] bg-gradient-to-b from-brand/40 via-brand-light/20 to-transparent blur-[120px] rounded-[100%] pointer-events-none -z-10 opacity-90" />
      
      <div className="w-full max-w-7xl mx-auto px-6 flex flex-col items-center">
        
        {/* Hero Content */}
        <section className="flex flex-col items-center justify-center text-center pt-32 pb-24 lg:pt-40 lg:pb-32 min-h-[85vh] relative z-10">
          
          <div className="inline-flex items-center gap-2 liquid-glass rounded-full px-5 py-2 mb-10 animate-fade-rise border border-zinc-200/50 shadow-sm cursor-default">
            <span className="flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-brand opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
              First Telugu Open Source & Engineering Org
            </span>
          </div>
          
          <h1 
            className="text-[5rem] sm:text-[7rem] md:text-[9rem] leading-[0.9] tracking-tight max-w-6xl text-zinc-900 animate-fade-rise-delay relative font-medium" 
            style={{ fontFamily: "var(--font-display), 'Instrument Serif', serif" }}
          >
            Building the future of <br className="hidden sm:block" />
            <em className="italic text-zinc-900 font-medium">Telugu engineering.</em>
          </h1>
          
          <p className="text-zinc-600/90 text-lg sm:text-xl max-w-xl mt-8 leading-relaxed animate-fade-rise-delay-2 font-medium">
            The first Telugu open source and engineering organization. 
            We are a community dedicated to building real-world projects.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-12 animate-fade-rise-delay-2">
            <Link href="/projects" className="rounded-full px-10 py-4 text-sm font-semibold bg-zinc-900 text-white hover:bg-black transition-all flex items-center gap-2 shadow-xl shadow-zinc-900/10 hover:scale-105">
              Start Contributing <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/courses" className="rounded-full px-10 py-4 text-sm font-semibold text-zinc-700 bg-white border border-zinc-200 hover:text-zinc-900 transition-all hover:bg-zinc-50 hover:scale-105 shadow-sm">
              Explore Resources
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-4 text-sm font-semibold text-zinc-500 animate-fade-rise-delay-2">
            <div className="flex -space-x-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-zinc-200" />
              ))}
            </div>
            <p>Supported by the Telugu engineering community</p>
          </div>
        </section>

        {/* Popular Technologies Banner */}
        <section className="w-full py-12 border-y border-zinc-200/50 mb-24 flex flex-col items-center">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-8">Master the Modern Stack</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-xl font-black text-zinc-800 tracking-tight">React</span>
            <span className="text-xl font-black text-zinc-800 tracking-tight">Next.js</span>
            <span className="text-xl font-black text-zinc-800 tracking-tight">TypeScript</span>
            <span className="text-xl font-black text-zinc-800 tracking-tight">PostgreSQL</span>
            <span className="text-xl font-black text-zinc-800 tracking-tight">Python</span>
            <span className="text-xl font-black text-zinc-800 tracking-tight">AWS</span>
          </div>
        </section>

        {/* Features Section (Reference Style: Rotated, Airy, Big Numbers) */}
        <section className="w-full py-24 flex flex-col items-center relative z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand/10 blur-[100px] rounded-full pointer-events-none -z-10 opacity-60" />
          
          <div className="text-center flex flex-col items-center mb-24">
            <span className="text-sm italic text-zinc-500 mb-4" style={{ fontFamily: "var(--font-display), 'Instrument Serif', serif" }}>
              / The Engineerudu Journey
            </span>
            <h2 className="text-5xl md:text-6xl font-medium text-zinc-900 tracking-tight mb-4">
              Here's how it works
            </h2>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-6 md:gap-8 w-full max-w-5xl px-4">
            
            {/* Card 1 - Learn */}
            <div className="liquid-glass rounded-[40px] p-10 md:p-12 flex flex-col items-start w-full md:w-1/3 min-h-[380px] md:-rotate-3 transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:shadow-xl">
              <span className="text-4xl md:text-5xl font-light text-zinc-900 tracking-tighter">01</span>
              
              <div className="mt-auto">
                <h3 className="text-2xl font-medium text-zinc-900 mb-3 tracking-tight">Learn</h3>
                <p className="text-zinc-500 text-[13px] md:text-sm leading-relaxed font-medium">
                  Access high-quality engineering documentation and courses built specifically for modern standards.
                </p>
              </div>
            </div>

            {/* Card 2 - Build */}
            <div className="liquid-glass rounded-[40px] p-10 md:p-12 flex flex-col items-start w-full md:w-1/3 min-h-[380px] md:-translate-y-6 transition-all duration-500 hover:-translate-y-8 hover:shadow-xl relative z-10 bg-white">
              <span className="text-4xl md:text-5xl font-light text-zinc-900 tracking-tighter">02</span>
              
              <div className="mt-auto">
                <h3 className="text-2xl font-medium text-zinc-900 mb-3 tracking-tight">Build</h3>
                <p className="text-zinc-500 text-[13px] md:text-sm leading-relaxed font-medium">
                  Collaborate on real-world open-source projects. Put your knowledge into practice immediately.
                </p>
              </div>
            </div>

            {/* Card 3 - Grow */}
            <div className="liquid-glass rounded-[40px] p-10 md:p-12 flex flex-col items-start w-full md:w-1/3 min-h-[380px] md:rotate-3 transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:shadow-xl">
              <span className="text-4xl md:text-5xl font-light text-zinc-900 tracking-tighter">03</span>
              
              <div className="mt-auto">
                <h3 className="text-2xl font-medium text-zinc-900 mb-3 tracking-tight">Grow</h3>
                <p className="text-zinc-500 text-[13px] md:text-sm leading-relaxed font-medium">
                  Get your code reviewed, network with passionate engineers, and advance your career.
                </p>
              </div>
            </div>

          </div>
        </section>
      </div>

      {/* CTA Section / Massive Footer */}
      <section className="w-full pt-32 pb-4 md:pb-8 flex flex-col items-center text-center relative z-10 overflow-hidden">
        <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[140vw] h-[600px] bg-gradient-to-t from-brand/30 to-transparent blur-[120px] rounded-[100%] pointer-events-none -z-10" />
        
        <h2 className="text-4xl md:text-5xl font-medium text-zinc-900 tracking-tight mb-4">
          Let's Make It Happen
        </h2>
        <p className="text-zinc-500 text-sm max-w-sm mb-12 font-medium">
          Join the fastest-growing Telugu open source and engineering community today.
        </p>
        <Link href="/projects" className="rounded-full px-8 py-3.5 text-xs uppercase tracking-widest font-bold bg-zinc-900 text-white hover:bg-black transition-all flex items-center gap-2 shadow-xl hover:scale-105 mb-32">
          Start Contributing
        </Link>

        {/* Massive Edge-to-Edge Typography Footer */}
        <h1 
          className="text-[14vw] leading-[0.8] tracking-tighter text-zinc-900 mt-20 whitespace-nowrap opacity-90 select-none"
          style={{ fontFamily: "var(--font-display), 'Instrument Serif', serif" }}
        >
          Engineerudu Org
        </h1>
      </section>
    </main>
  );
}
