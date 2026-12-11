import Marquee from 'react-fast-marquee';
import { HERO_MARQUEE_ITEMS } from '../data/portfolioData';

export default function MarqueeStrip() {
  return (
    <div className="border-y border-white/[0.08] bg-coal/80 py-4 overflow-hidden">
      <Marquee speed={48} gradient={false} autoFill>
        {HERO_MARQUEE_ITEMS.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className="font-display text-2xl sm:text-3xl tracking-wider uppercase text-bone/90 px-6">
              {item}
            </span>
            <span className="text-acid text-sm">◆</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
