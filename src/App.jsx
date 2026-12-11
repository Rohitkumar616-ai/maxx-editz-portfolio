import { useState } from 'react';
import { Toaster } from 'sonner';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Skills from './components/Skills';
import Process from './components/Process';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState('Instagram Reels');

  return (
    <div className="relative min-h-screen bg-ink text-bone">
      {/* Smooth ambient animated background glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="ambient-orb-1 absolute -top-40 right-[8%] w-[680px] h-[680px] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(255,214,0,0.09) 0%, transparent 70%)' }}
        />
        <div
          className="ambient-orb-2 absolute top-[45%] left-[-6%] w-[620px] h-[620px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(255,214,0,0.065) 0%, transparent 70%)' }}
        />
        <div
          className="ambient-orb-1 absolute bottom-[-12rem] right-[12%] w-[560px] h-[560px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(255,214,0,0.06) 0%, transparent 70%)' }}
        />
      </div>

      <CustomCursor />
      <Toaster theme="dark" position="bottom-right" richColors />
      <Preloader />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <MarqueeStrip />
        <About />
        <Services />
        <Work onSelectProjectType={setSelectedProjectType} />
        <Skills />
        <Process />
        <WhyMe />
        <Contact selectedProjectType={selectedProjectType} />
      </main>
      <Footer />
    </div>
  );
}
