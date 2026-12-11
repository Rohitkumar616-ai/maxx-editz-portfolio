import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-16 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-acid" />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
              HOW I WORK
            </span>
          </div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone">
            FOUR STEPS. ZERO <span className="text-acid">GUESSWORK.</span>
          </h2>
        </Reveal>

        <div className="relative">
          {/* Desktop connecting track */}
          <div className="hidden md:block absolute top-7 left-7 right-7 h-[2px] bg-white/10 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-acid origin-left"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.1}>
                <div className="flex flex-col items-start">
                  <div className="w-14 h-14 rounded-full border-2 border-acid/50 bg-ink flex items-center justify-center font-display text-2xl text-acid shadow-[0_0_24px_rgba(255,214,0,0.18)] mb-6">
                    {step.num}
                  </div>

                  <h3 className="font-display text-3xl uppercase tracking-wide text-bone mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-smoke text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
