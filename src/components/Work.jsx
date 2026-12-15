import { useRef, useState } from 'react';
import { Film, Plus } from 'lucide-react';
import { LIVE_PROJECTS, OPEN_SLOTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export default function Work({ onSelectProjectType }) {
  const [missingMap, setMissingMap] = useState({});
  const videoRefs = useRef({});

  const handlePlay = (id) => {
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });
  };

  const handleOpenSlotClick = (title) => {
    if (title.includes('BRAND')) {
      onSelectProjectType?.('Brand / Business Promo');
    } else if (title.includes('CINEMATIC')) {
      onSelectProjectType?.('Cinematic Edit');
    } else {
      onSelectProjectType?.('Instagram Reels');
    }
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const liveCount = String(LIVE_PROJECTS.length).padStart(2, '0');
  const openCount = String(OPEN_SLOTS.length).padStart(2, '0');

  return (
    <section id="work" className="relative py-24 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-acid" />
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
                FEATURED WORK
              </span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone mb-4">
              WORK THAT DOES THE <span className="text-acid">TALKING.</span>
            </h2>

            <p className="text-smoke text-base sm:text-lg">
              Fresh edits land here as they&apos;re finished — starting with real podcast and real
              estate samples. Open slots are clearly marked, never faked.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-full border border-acid/35 bg-acid/10 px-4 py-2 text-[11px] font-bold tracking-[0.22em] uppercase text-acid">
            <span className="w-2 h-2 rounded-full bg-acid animate-pulse-dot" />
            <span>
              {liveCount} LIVE • {openCount} SLOTS OPEN
            </span>
          </div>
        </Reveal>

        {/* Live Video Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {LIVE_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={0.08 * idx}>
              <div className="h-full rounded-2xl bg-card border border-white/10 hover:border-acid/35 transition-colors duration-300 overflow-hidden flex flex-col">
                <div className="relative aspect-[9/14] sm:aspect-[9/13] max-h-[640px] bg-coal overflow-hidden">
                  <span className="absolute top-4 left-4 z-10 rounded-full bg-acid text-ink px-3.5 py-1 text-[10px] font-extrabold tracking-[0.22em] uppercase shadow-lg">
                    {project.badge}
                  </span>

                  {!missingMap[project.id] ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[project.id] = el;
                      }}
                      controls
                      preload="auto"
                      playsInline
                      onPlay={() => handlePlay(project.id)}
                      onError={() => setMissingMap((prev) => ({ ...prev, [project.id]: true }))}
                      className="w-full h-full object-cover"
                    >
                      <source src={project.videoSrc} type="video/mp4" />
                    </video>
                  ) : (
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-coal">
                      <div className="rounded-2xl border border-acid/35 bg-ink/85 backdrop-blur-md p-5 max-w-xs">
                        <div className="w-10 h-10 rounded-full bg-acid/15 border border-acid/40 text-acid flex items-center justify-center mx-auto mb-2.5">
                          <Film className="w-4 h-4" />
                        </div>
                        <p className="text-xs font-bold tracking-[0.18em] uppercase text-bone mb-1">
                          {project.title}
                        </p>
                        <p className="text-[11px] text-smoke leading-relaxed">
                          Video file not found in <code className="text-acid">public/videos/</code>.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-3xl uppercase tracking-wide text-bone">
                        {project.title}
                      </h3>
                      <span className="rounded-full bg-acid/15 border border-acid/30 px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase text-acid">
                        {project.format}
                      </span>
                    </div>

                    <p className="text-[11px] font-bold tracking-[0.24em] uppercase text-smoke mb-3">
                      {project.category}
                    </p>

                    <p className="text-smoke text-sm leading-relaxed">{project.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Open Slots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
          {OPEN_SLOTS.map((slot, idx) => (
            <Reveal key={slot.num} delay={0.06 * idx}>
              <button
                type="button"
                onClick={() => handleOpenSlotClick(slot.title)}
                className="group w-full h-full min-h-[200px] rounded-2xl border border-dashed border-white/15 bg-ink/40 hover:border-acid/50 hover:bg-coal/60 p-6 flex flex-col justify-between text-left transition-all duration-300"
              >
                <div className="flex items-start justify-between w-full">
                  <span className="font-display text-5xl sm:text-6xl leading-none text-stroke group-hover:text-stroke-acid transition-all duration-300">
                    {slot.num}
                  </span>

                  <span className="w-9 h-9 rounded-full border border-white/15 group-hover:border-acid group-hover:bg-acid group-hover:text-ink flex items-center justify-center text-smoke transition-all duration-300">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-bone group-hover:text-acid transition-colors mb-3">
                    {slot.title}
                  </h3>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-coal px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase text-smoke">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        slot.active ? 'bg-acid animate-pulse-dot' : 'bg-smoke/60'
                      }`}
                    />
                    <span>{slot.status}</span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Section Footer Banner */}
        <Reveal delay={0.18}>
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-coal/60 px-6 py-5 text-center">
            <p className="font-accent italic text-base sm:text-lg text-bone/85">
              New edits drop here as they&apos;re finished — this space is reserved for the next
              real project.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
