import Marquee from 'react-fast-marquee';
import { TOOLS, TOOLS_TICKER } from '../data/portfolioData';
import { Reveal } from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-coal/80 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-acid" />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
              MY ARSENAL
            </span>
          </div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone mb-4">
            TOOLS BEHIND THE <span className="text-acid">CREATIVITY.</span>
          </h2>

          <p className="text-smoke text-base sm:text-lg">
            The stack I use every day — with my learning status shown honestly.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {TOOLS.map((tool, idx) => (
            <Reveal key={tool.name} delay={idx * 0.08}>
              <div className="group h-full rounded-2xl bg-card border border-white/[0.08] hover:border-acid/45 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-7">
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-14 h-14 tool-logo group-hover:scale-105"
                    />

                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] font-bold tracking-[0.2em] uppercase border ${
                        tool.isCurrent
                          ? 'bg-acid/12 border-acid/40 text-acid'
                          : 'bg-white/5 border-white/15 text-smoke'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          tool.isCurrent ? 'bg-acid animate-pulse-dot' : 'bg-smoke'
                        }`}
                      />
                      {tool.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl uppercase tracking-wide text-bone mb-2.5">
                    {tool.name}
                  </h3>

                  <p className="text-smoke text-sm leading-relaxed">{tool.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Tools Ticker */}
        <Reveal delay={0.2}>
          <div className="rounded-full border border-white/10 bg-ink/80 py-3.5 overflow-hidden mb-5">
            <Marquee speed={40} gradient={false} autoFill>
              {TOOLS_TICKER.map((item, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="text-xs font-bold tracking-[0.24em] uppercase text-bone/85 px-6">
                    {item}
                  </span>
                  <span className="text-acid text-xs">◆</span>
                </div>
              ))}
            </Marquee>
          </div>

          <p className="text-center font-accent italic text-sm sm:text-base text-smoke">
            Learning status shown honestly — mastery in progress.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
