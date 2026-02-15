
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 px-6 border-t border-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-xs font-bold tracking-[0.5em] text-gray-500 uppercase mb-8">What I Do</h2>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 leading-none">
              PUSHING <br />
              BOUNDARIES <br />
              IN POST.
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Combining technical mastery with artistic intuition to deliver visuals that resonate and inspire. Every frame is calculated, every cut is meaningful.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="p-8 border border-white/10 hover:border-white/30 transition-colors group">
                <span className="text-xs font-bold text-gray-600 block mb-6">0{idx + 1}</span>
                <h4 className="text-xl font-bold mb-4 tracking-tight group-hover:text-white transition-colors">{service.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
