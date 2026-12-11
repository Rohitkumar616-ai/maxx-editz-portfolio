import { useEffect, useState } from 'react';
import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

function useISTClock() {
  const formatIST = () =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());

  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const id = setInterval(() => setTime(formatIST()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function Footer() {
  const istTime = useISTClock();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-coal/85 border-t border-white/[0.08] pt-16 pb-10 overflow-hidden">
      {/* Massive faded watermark */}
      <div className="pointer-events-none select-none text-center overflow-hidden mb-8">
        <span className="font-display text-[17vw] leading-[0.82] uppercase tracking-tight text-white/[0.05] whitespace-nowrap block">
          MAXX EDITZ
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/[0.08]">
          {/* Left brand */}
          <div className="text-center md:text-left">
            <div className="font-display text-3xl tracking-wider uppercase leading-none mb-1.5">
              <span className="text-bone">MAXX</span>
              <span className="text-acid">EDITZ</span>
              <span className="text-bone">.</span>
            </div>
            <p className="font-accent italic text-sm text-smoke">Your Vision. My Edit.</p>
          </div>

          {/* Center circular social links */}
          <div className="flex items-center gap-3">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-bone hover:border-acid hover:text-acid transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-bone hover:border-acid hover:text-acid transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.emailUrl}
              aria-label="Email"
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-bone hover:border-acid hover:text-acid transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Right live IST clock & back to top */}
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-white/10 bg-ink px-4 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-smoke tabular-nums">
              INDIA <span className="text-bone">{istTime}</span> IST
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-11 h-11 rounded-full bg-acid text-ink hover:bg-bone flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 text-center text-[11px] font-semibold tracking-[0.26em] uppercase text-smoke">
          © 2026 MAXX EDITZ. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
