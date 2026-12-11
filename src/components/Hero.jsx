import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MaskLine } from './Reveal';

const PARTICLES = [
  { left: '8%', top: '20%', size: 2, delay: '0s', duration: '7.5s' },
  { left: '18%', top: '65%', size: 3, delay: '0.8s', duration: '8.5s' },
  { left: '28%', top: '34%', size: 2, delay: '1.4s', duration: '7s' },
  { left: '39%', top: '78%', size: 2, delay: '2.1s', duration: '9.5s' },
  { left: '49%', top: '16%', size: 3, delay: '0.4s', duration: '8s' },
  { left: '56%', top: '54%', size: 2, delay: '1.9s', duration: '9s' },
  { left: '64%', top: '24%', size: 3, delay: '2.5s', duration: '7.8s' },
  { left: '72%', top: '72%', size: 2, delay: '0.9s', duration: '8.8s' },
  { left: '81%', top: '38%', size: 3, delay: '1.7s', duration: '10s' },
  { left: '89%', top: '64%', size: 2, delay: '2.8s', duration: '7.2s' },
  { left: '93%', top: '22%', size: 2, delay: '1.1s', duration: '8.3s' },
  { left: '14%', top: '86%', size: 3, delay: '2.2s', duration: '9.2s' },
];

function useTimecode() {
  const [frames, setFrames] = useState(4450);

  useEffect(() => {
    const id = setInterval(() => {
      setFrames((f) => (f + 1) % 216000);
    }, 100);
    return () => clearInterval(id);
  }, []);

  const fps = 60;
  const totalSec = Math.floor(frames / fps);
  const ff = String(frames % fps).padStart(2, '0');
  const ss = String(totalSec % 60).padStart(2, '0');
  const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, '0');
  const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  return `${hh}:${mm}:${ss}:${ff}`;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const timecode = useTimecode();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Radial yellow spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px at 74% 30%, rgba(255, 214, 0, 0.08), transparent 70%)',
        }}
      />

      {/* Editorial vertical guide lines */}
      <div className="pointer-events-none absolute inset-y-0 left-[9%] w-px vertical-guide hidden md:block" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px vertical-guide hidden lg:block" />
      <div className="pointer-events-none absolute inset-y-0 right-[9%] w-px vertical-guide hidden md:block" />

      {/* Ambient floating yellow particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-acid/50 animate-floaty"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-coal/80 backdrop-blur px-4 py-1.5 mb-7"
          >
            <span className="w-2 h-2 rounded-full bg-acid animate-pulse-dot" />
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-bone/90">
              AVAILABLE FOR NEW PROJECTS — INDIA
            </span>
          </motion.div>

          <h1
            className="font-display uppercase tracking-tight leading-[0.84] mb-5 select-none"
            style={{ fontSize: 'clamp(4.2rem, 13vw, 10.5rem)' }}
          >
            <MaskLine delay={0.1}>
              <span className="text-bone">MAXX</span>
            </MaskLine>
            <MaskLine delay={0.22}>
              <span className="text-acid glow-acid">EDITZ</span>
              <span className="text-bone">.</span>
            </MaskLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            className="text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase text-acid mb-4"
          >
            VIDEO EDITOR &amp; SHORT-FORM CONTENT CREATOR
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.6 }}
            className="font-display text-3xl sm:text-5xl tracking-wide uppercase leading-[0.95] text-bone mb-5"
          >
            MAKE EVERY <span className="text-acid">SECOND</span> COUNT.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6 }}
            className="text-smoke text-base sm:text-lg max-w-xl leading-relaxed mb-3"
          >
            I turn raw footage into engaging videos through creative editing, clean visuals and
            thoughtful storytelling.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.54, duration: 0.6 }}
            className="font-accent italic text-lg sm:text-xl text-bone/90 mb-8"
          >
            — Your Vision. My Edit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4 mb-9"
          >
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="rounded-full bg-acid text-ink hover:bg-bone px-7 py-3.5 text-xs font-extrabold tracking-[0.2em] uppercase transition-all duration-300 hover:scale-[1.03]"
            >
              VIEW MY WORK ↓
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="rounded-full border border-white/15 bg-coal/60 text-bone hover:border-acid hover:text-acid px-7 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300"
            >
              LET&apos;S WORK TOGETHER
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.6 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase text-smoke"
          >
            <span>SHORT-FORM SPECIALIST</span>
            <span className="text-acid">◆</span>
            <span>REELS &amp; SHORTS</span>
            <span className="text-acid">◆</span>
            <span>CLEAN CUTS</span>
          </motion.div>
        </div>

        {/* Right Column Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div style={{ y: portraitY }} className="relative w-full max-w-[390px]">
            <div className="absolute -inset-6 rounded-3xl bg-acid/10 blur-3xl pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden ring-glow bg-coal"
            >
              <img
                src="/images/hero-portrait.jpg"
                alt="MAXX EDITZ — Video Editor Studio Portrait"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Top-right floating 4K badge */}
            <div
              className="absolute -top-4 -right-3 sm:-right-5 rounded-full border border-acid/60 bg-ink/85 backdrop-blur-md px-4 py-1.5 text-[10px] font-bold tracking-[0.24em] uppercase text-acid shadow-lg animate-floaty"
              style={{ animationDuration: '5.5s' }}
            >
              4K • 60 FPS
            </div>

            {/* Bottom-left floating REC timecode badge */}
            <div
              className="absolute -bottom-4 -left-3 sm:-left-5 rounded-full border border-white/15 bg-ink/90 backdrop-blur-md px-4 py-2 flex items-center gap-2.5 shadow-xl animate-floaty"
              style={{ animationDelay: '1.3s', animationDuration: '6.2s' }}
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-dot" />
              <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-bone">
                REC
              </span>
              <span className="text-[11px] font-mono font-semibold tabular-nums text-smoke">
                {timecode}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 mt-14 flex flex-col items-center gap-2">
        <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-smoke">
          SCROLL
        </span>
        <div className="h-8 w-px bg-gradient-to-b from-acid to-transparent" />
      </div>
    </section>
  );
}
