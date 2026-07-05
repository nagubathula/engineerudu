import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white/70 backdrop-blur-2xl border-b border-zinc-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-row items-center justify-between">
        <Link 
          href="/" 
          className="text-[1.75rem] tracking-tight text-zinc-900 font-medium hover:opacity-70 transition-opacity" 
          style={{ fontFamily: "var(--font-display), 'Instrument Serif', serif" }}
        >
          Engineerudu.
        </Link>

        <div className="hidden md:flex flex-row items-center space-x-8">
          <Link href="/" className="text-[13px] uppercase tracking-widest font-bold text-zinc-400 hover:text-zinc-900 transition-colors">Home</Link>
          <Link href="/courses" className="text-[13px] uppercase tracking-widest font-bold text-zinc-400 hover:text-zinc-900 transition-colors">Courses</Link>
          <Link href="/projects" className="text-[13px] uppercase tracking-widest font-bold text-zinc-400 hover:text-zinc-900 transition-colors">Projects</Link>
        </div>

        <a 
          href="https://github.com/engineerudu" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-zinc-900 rounded-full px-7 py-2.5 text-[11px] uppercase tracking-widest font-bold text-white hover:bg-black hover:scale-105 transition-all shadow-lg"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}
