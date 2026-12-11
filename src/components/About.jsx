import { MapPin } from 'lucide-react';
import { Reveal } from './Reveal';

const ATTRIBUTES = ['SHORT-FORM FOCUS', '1–2 YEARS OF PRACTICE', 'ALWAYS EXPERIMENTING'];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Left Media */}
        <div className="lg:col-span-5 flex justify-center">
          <Reveal className="relative w-full max-w-[400px]">
            <div className="absolute -inset-5 rounded-3xl bg-acid/[0.07] blur-2xl pointer-events-none" />

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-coal shadow-2xl">
              <img
                src="/images/about-main.jpg"
                alt="Maxx outdoor portrait"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent pointer-events-none" />

              {/* Top-left frosted location pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/80 backdrop-blur-md border border-white/15 px-3.5 py-1.5">
                <MapPin className="w-3.5 h-3.5 text-acid" />
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-bone">
                  BASED IN INDIA
                </span>
              </div>
            </div>

            {/* Overlapping tilted secondary photo */}
            <div className="hidden sm:block absolute -bottom-7 -right-6 w-36 h-44 rounded-2xl overflow-hidden border-2 border-acid/60 rotate-6 shadow-2xl bg-coal transition-transform duration-500 hover:rotate-3 hover:scale-105">
              <img
                src="/images/about-secondary.jpg"
                alt="Maxx creative portrait"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>

        {/* Right Copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-acid" />
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
                ABOUT ME
              </span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone mb-8">
              THE PERSON BEHIND THE <span className="text-acid">EDITS.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 text-smoke text-base sm:text-lg leading-relaxed mb-8">
            <p className="text-bone/95 font-medium">
              Hey, I&apos;m Maxx — a video editor who enjoys turning ordinary footage into visually
              engaging content.
            </p>
            <p>
              I&apos;ve spent around 1–2 years practising and improving my editing skills. I enjoy
              experimenting with different styles, timing, transitions, captions and visual
              storytelling.
            </p>
            <p>
              My main focus is short-form content for Instagram Reels and YouTube Shorts. I&apos;m
              always learning new techniques and exploring creative ways to bring ideas to life.
            </p>
            <p className="text-bone/90">
              For me, good editing is not just about effects. It&apos;s about making every shot feel
              right.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="flex flex-wrap gap-3">
            {ATTRIBUTES.map((attr) => (
              <span
                key={attr}
                className="rounded-full border border-white/10 bg-coal px-4 py-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-bone/90"
              >
                {attr}
              </span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
