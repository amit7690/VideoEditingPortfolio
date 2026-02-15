
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 border-t border-white/5">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xs font-bold tracking-[0.5em] text-gray-500 uppercase mb-8">Get In Touch</h2>
          <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-16 leading-none italic uppercase">
            Let's Make Something <br />
            <span className="text-outline">Unforgettable</span>
          </h3>
          
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="group border-b border-white/20 focus-within:border-white transition-colors py-4">
              <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Your Name</label>
              <input type="text" className="w-full bg-transparent border-none outline-none py-2 text-xl font-medium" placeholder="Alex Rivers" />
            </div>
            <div className="group border-b border-white/20 focus-within:border-white transition-colors py-4">
              <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Your Email</label>
              <input type="email" className="w-full bg-transparent border-none outline-none py-2 text-xl font-medium" placeholder="alex@rivers.com" />
            </div>
            <div className="md:col-span-2 group border-b border-white/20 focus-within:border-white transition-colors py-4">
              <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Tell me about the project</label>
              <textarea className="w-full bg-transparent border-none outline-none py-2 text-xl font-medium h-32 resize-none" placeholder="I have a vision for..."></textarea>
            </div>
            <div className="md:col-span-2 pt-10">
              <button type="submit" className="w-full bg-white text-black py-6 rounded-sm font-black tracking-widest hover:bg-gray-200 transition-colors uppercase text-sm">
                SEND MESSAGE
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
