import {
  ArrowRight,
  Clapperboard,
  Instagram,
  Megaphone,
  Mic,
  Sparkles,
  User,
  Youtube,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal } from './Reveal';

const ICON_MAP = {
  Instagram,
  Youtube,
  Mic,
  User,
  Clapperboard,
  Megaphone,
  Sparkles,
};

export default function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-coal/80 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-acid" />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
              SERVICES
            </span>
          </div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone mb-4">
            WHAT I CAN CREATE FOR <span className="text-acid">YOU.</span>
          </h2>

          <p className="text-smoke text-base sm:text-lg">
            Different ideas. Different styles. One creative approach.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Sparkles;
            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <div className="group h-full rounded-2xl bg-card border border-white/[0.08] hover:border-acid/45 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-acid/10 border border-acid/25 flex items-center justify-center text-acid mb-5 group-hover:bg-acid group-hover:text-ink transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-display text-2xl tracking-wide uppercase text-bone mb-3 leading-tight">
                      {service.title}
                    </h3>

                    <p className="text-smoke text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}

          {/* 8th Grid Slot CTA Card */}
          <Reveal delay={0.35}>
            <button
              type="button"
              onClick={scrollToContact}
              className="group w-full h-full min-h-[230px] rounded-2xl bg-acid text-ink hover:bg-bone p-6 flex flex-col justify-between text-left transition-all duration-300 hover:-translate-y-1"
            >
              <span className="text-[11px] font-extrabold tracking-[0.25em] uppercase text-ink/75">
                CUSTOM EDIT
              </span>

              <div>
                <p className="font-display text-3xl uppercase leading-[0.95] mb-3">
                  GOT SOMETHING ELSE IN MIND?
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.2em] uppercase">
                  LET&apos;S TALK
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </div>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
