
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
      {/* Dynamic Background Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto z-10">
        <div className="flex flex-col items-center text-center">
          <div className="overflow-hidden mb-6">
            <span className="block text-[10px] font-bold tracking-[0.8em] text-gray-500 uppercase animate-bounce">
              BASED IN LONDON — WORLDWIDE REACH
            </span>
          </div>
          
          <h1 className="text-[12vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter mb-12 select-none">
            REDEFINING <br />
            <span className="text-outline hover:text-white transition-all duration-700">PERSPECTIVE</span>
          </h1>

          <div className="flex flex-col md:flex-row gap-12 items-center mt-4">
            <p className="max-w-sm text-gray-400 text-sm md:text-base leading-relaxed text-center md:text-left font-medium">
              Alex Rivers is a Multi-Award Winning Editor focusing on rhythm, color, and narrative tension in commercial and cinematic spaces.
            </p>
            <div className="w-[1px] h-16 bg-white/10 hidden md:block"></div>
            <a href="#work" className="group relative px-10 py-5 bg-white text-black rounded-full overflow-hidden transition-all duration-500 hover:pr-14">
              <span className="relative z-10 text-xs font-black tracking-widest">EXPLORE REELS</span>
              <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Footer */}
      <div className="absolute bottom-0 left-0 w-full py-6 border-t border-white/5 bg-black overflow-hidden select-none">
        <div className="animate-marquee whitespace-nowrap flex gap-10">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-10 items-center">
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase italic">COLOR GRADING</span>
              <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase italic">SOUND DESIGN</span>
              <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase italic">VFX INTEGRATION</span>
              <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
              <span className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase italic">NARRATIVE EDITING</span>
              <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
