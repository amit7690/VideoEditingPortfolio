
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <span className="text-xs font-bold tracking-widest text-gray-600">© 2024 ALEX RIVERS — ALL RIGHTS RESERVED</span>
          </div>
          
          <div className="flex gap-8">
            {SOCIAL_LINKS.map((link) => (
              <a key={link.name} href={link.url} className="text-xs font-bold tracking-widest hover:text-white text-gray-600 transition-colors uppercase">
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold tracking-widest text-gray-600 mb-1">LOCAL TIME</span>
            <span className="text-sm font-medium">14:32 PM GMT</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
