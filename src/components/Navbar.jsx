import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, X } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ink/85 backdrop-blur-xl border-b border-white/10 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="font-display text-2xl sm:text-3xl tracking-wider uppercase leading-none flex items-center focus:outline-none group"
          >
            <span className="text-bone">MAXX</span>
            <span className="text-acid transition-all duration-300 group-hover:glow-acid">EDITZ</span>
            <span className="text-bone">.</span>
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`text-xs font-semibold tracking-[0.22em] uppercase transition-colors ${
                    isActive ? 'text-acid' : 'text-smoke hover:text-bone'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-acid text-ink hover:bg-bone px-5 py-2.5 text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 hover:scale-[1.03]"
            >
              Hire me
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-coal/70 text-bone hover:border-acid hover:text-acid transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-2xl flex flex-col justify-between px-6 sm:px-12 pt-24 pb-10"
          >
            <div className="max-w-3xl w-full mx-auto flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.35 }}
                    onClick={() => scrollTo(item.id)}
                    className="group flex items-baseline justify-between py-4 border-b border-white/10 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs font-semibold tracking-[0.28em] ${
                          isActive ? 'text-acid' : 'text-smoke'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`font-display text-4xl sm:text-5xl tracking-wide uppercase transition-colors ${
                          isActive ? 'text-acid glow-acid' : 'text-bone group-hover:text-acid'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span className="text-xs tracking-[0.2em] uppercase text-smoke group-hover:text-acid transition-colors">
                      →
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="max-w-3xl w-full mx-auto flex items-center justify-between pt-6">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] uppercase text-smoke hover:text-acid transition-colors"
              >
                <Instagram className="w-4 h-4 text-acid" />
                <span>@MAXX_EDITZ_616</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="rounded-full bg-acid text-ink px-5 py-2.5 text-xs font-bold tracking-[0.18em] uppercase"
              >
                Hire me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
