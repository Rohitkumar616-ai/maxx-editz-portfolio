import { WHY_ME_ITEMS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export default function WhyMe() {
  return (
    <section id="why" className="relative py-24 sm:py-32 bg-coal/80 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="mb-16 max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-acid" />
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
              WHY WORK WITH ME
            </span>
          </div>

          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone">
            LET&apos;S CREATE SOMETHING THAT{' '}
            <span className="text-acid glow-acid">STANDS OUT.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {WHY_ME_ITEMS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.06}>
              <div className="group border-t border-white/10 hover:border-acid/60 pt-6 transition-colors duration-300">
                <span className="font-display text-3xl text-acid block mb-3">{item.num}</span>
                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-bone group-hover:text-acid transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-smoke text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
