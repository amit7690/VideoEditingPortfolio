
import React, { useEffect, useRef } from 'react';
import { PROJECTS } from '../constants';
import WorkCard from './WorkCard';

const WorkGrid: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="py-40 px-6 bg-[#050505] relative">
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 w-[1px] h-full bg-white/5 pointer-events-none hidden lg:block"></div>

      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-32 gap-10 reveal">
          <div>
            <h2 className="text-xs font-bold tracking-[0.6em] text-gray-500 uppercase mb-4">Case Studies</h2>
            <h3 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
              SELECTED <br /> <span className="text-outline italic">MOTION.</span>
            </h3>
          </div>
          <div className="lg:max-w-xs">
            <p className="text-xs font-medium text-gray-500 leading-relaxed uppercase tracking-widest">
              Pushing the boundaries of post-production for brands that want to be heard, not just seen.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-32">
          {PROJECTS.map((project, index) => {
            const isWide = index % 3 === 0;
            const gridSpan = isWide ? 'md:col-span-8' : 'md:col-span-4';
            const offset = index % 2 === 0 ? '' : 'md:mt-24';
            
            return (
              <div key={project.id} className={`${gridSpan} ${offset} reveal`}>
                <WorkCard project={project} index={index} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkGrid;
