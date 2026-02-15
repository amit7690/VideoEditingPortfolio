
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WorkGrid from './components/WorkGrid';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';

const App: React.FC = () => {
  return (
    <div className="relative antialiased">
      {/* Scroll Indicator Bar */}
      <div className="fixed top-0 left-0 w-[2px] h-full bg-white/5 z-50">
        <div className="w-full bg-white h-0 animate-scroll-indicator"></div>
      </div>

      <Header />
      
      <main>
        <Hero />
        <WorkGrid />
        <Services />
        <About />
        <Contact />
      </main>

      <Footer />
      <AIChat />

      {/* Background Grid Pattern (Subtle) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1]" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
      </div>
    </div>
  );
};

export default App;
