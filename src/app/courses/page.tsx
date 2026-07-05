import Link from 'next/link';
import { PlayCircle, Clock, BookOpen, Code, Database } from 'lucide-react';
import { coursesData } from '@/lib/coursesData';

function getCourseIcon(id: number) {
  switch (id) {
    case 1: return <Code className="w-6 h-6 text-brand-light" />;
    case 2: return <BookOpen className="w-6 h-6 text-brand-light" />;
    case 3: return <PlayCircle className="w-6 h-6 text-brand-light" />;
    default: return <Database className="w-6 h-6 text-brand-light" />;
  }
}

export default function CoursesPage() {
  return (
    <main className="w-full relative overflow-hidden flex flex-col items-center min-h-screen">
      
      {/* Massive Sweeping Green Gradient */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[120%] h-[90vh] bg-gradient-to-b from-brand/40 via-brand-light/20 to-transparent blur-[120px] rounded-[100%] pointer-events-none -z-10 opacity-90" />
      
      <div className="w-full max-w-7xl mx-auto px-6 py-32 md:py-40 flex flex-col items-center relative z-10">
        
        <div className="text-center flex flex-col items-center mb-24 animate-fade-rise">
          <h1 
            className="text-[4rem] sm:text-[6rem] md:text-[8rem] leading-[0.9] tracking-tight text-zinc-900 mb-6 font-medium"
            style={{ fontFamily: "var(--font-display), 'Instrument Serif', serif" }}
          >
            Upskill for the <br className="hidden sm:block" />
            <em className="italic text-zinc-900 font-medium">real world.</em>
          </h1>
          <p className="text-zinc-600/90 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
            Industry-relevant curriculum designed to bridge the gap between your college syllabus and real-world engineering standards.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-8 w-full max-w-6xl animate-fade-rise-delay">
          {coursesData.map((course, index) => (
            <div 
              key={course.id} 
              className={`liquid-glass rounded-[40px] p-12 flex flex-col w-full md:w-1/2 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden group ${index % 2 === 1 ? 'md:translate-y-16' : ''}`}
            >
              {/* Massive Number Background */}
              <span className="absolute top-8 right-8 text-[8rem] font-light text-zinc-900/5 select-none pointer-events-none tracking-tighter leading-none group-hover:text-brand/5 transition-colors duration-500">
                0{index + 1}
              </span>

              <div className="w-16 h-16 rounded-[1.2rem] bg-zinc-100 border border-zinc-200 flex items-center justify-center mb-10 shadow-sm relative z-10 text-zinc-700">
                {getCourseIcon(course.id)}
              </div>
              
              <h3 className="text-3xl font-bold mb-4 text-zinc-900 tracking-tight relative z-10">{course.title}</h3>
              <p className="text-zinc-500 text-base mb-10 flex-grow leading-relaxed font-medium relative z-10">
                {course.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 font-bold tracking-widest uppercase mb-10 relative z-10">
                <span className="flex items-center gap-1.5 bg-zinc-100 px-3 py-1.5 rounded-full border border-zinc-200">
                  <Clock className="w-3.5 h-3.5" />
                  {course.duration}
                </span>
                <span className="bg-zinc-100 px-3 py-1.5 rounded-full border border-zinc-200">
                  {course.level}
                </span>
                <span className="bg-zinc-100 px-3 py-1.5 rounded-full border border-zinc-200">
                  {course.modules.length} Modules
                </span>
              </div>
              
              <Link 
                href={`/courses/${course.id}`}
                className="w-full py-4 rounded-full bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 text-zinc-900 text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2 relative z-10 active:scale-[0.98]"
              >
                Start Learning
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
