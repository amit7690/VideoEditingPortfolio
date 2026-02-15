
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 bg-[#050505]">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="w-full lg:w-1/2 relative">
             <div className="aspect-[4/5] bg-zinc-900 overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-1000">
                <img 
                  src="https://picsum.photos/seed/portrait/800/1000" 
                  alt="Alex Rivers" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white p-8 flex items-center justify-center hidden md:flex">
                <p className="text-black font-black text-xs tracking-widest text-center leading-loose">
                  10+ YEARS EXPERIENCE
                </p>
             </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h2 className="text-xs font-bold tracking-[0.5em] text-gray-500 uppercase mb-8">About Me</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-10 leading-none">
              OBSESSED WITH THE <br />
              SMALLEST DETAILS.
            </h3>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                My journey in video began with a passion for film noir and experimental editing. Today, I work with global brands and independent artists to define their visual presence.
              </p>
              <p>
                I believe that every project has a unique heartbeats. My job is to find that rhythm and emphasize it through seamless technical execution and bold creative choices.
              </p>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-12">
               <div>
                  <h5 className="text-white font-bold mb-2">Location</h5>
                  <p className="text-gray-500 text-sm">London / Remote</p>
               </div>
               <div>
                  <h5 className="text-white font-bold mb-2">Main Gear</h5>
                  <p className="text-gray-500 text-sm">Premiere / Resolve</p>
               </div>
               <div>
                  <h5 className="text-white font-bold mb-2">Awards</h5>
                  <p className="text-gray-500 text-sm">3x Vimeo Staff Picks</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
