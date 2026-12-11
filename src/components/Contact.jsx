import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { CONTACT_INFO, PROJECT_TYPES } from '../data/portfolioData';
import { Reveal } from './Reveal';

const DIRECT_CARDS = [
  {
    label: 'INSTAGRAM',
    value: CONTACT_INFO.instagramHandle,
    href: CONTACT_INFO.instagramUrl,
    icon: Instagram,
  },
  {
    label: 'WHATSAPP',
    value: CONTACT_INFO.whatsappDisplay,
    href: CONTACT_INFO.whatsappUrl,
    icon: MessageCircle,
  },
  {
    label: 'EMAIL',
    value: CONTACT_INFO.email,
    href: CONTACT_INFO.emailUrl,
    icon: Mail,
  },
];

export default function Contact({ selectedProjectType }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: selectedProjectType || 'Instagram Reels',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (selectedProjectType) {
      setForm((prev) => ({ ...prev, type: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email, and project details.');
      return;
    }

    const accessKey = (
      import.meta.env.VITE_WEB3FORMS_KEY ||
      CONTACT_INFO.web3formsAccessKey ||
      ''
    ).trim();

    if (accessKey) {
      setSubmitting(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New Portfolio Enquiry (${form.type}) — ${form.name}`,
            from_name: form.name,
            name: form.name,
            email: form.email,
            project_type: form.type,
            message: form.message,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Submission failed');
        }
        toast.success('Enquiry sent! Maxx will check his Gmail and reply soon.', {
          description: `${form.name} • ${form.type}`,
        });
        setForm((prev) => ({
          ...prev,
          name: '',
          email: '',
          message: '',
        }));
      } catch {
        toast.error('Could not send email right now — opening WhatsApp instead.');
        const text = encodeURIComponent(
          `Hey Maxx! I'm ${form.name} (${form.email}).\nProject Type: ${form.type}\n\nDetails: ${form.message}`
        );
        window.open(`${CONTACT_INFO.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    toast.success('Enquiry prepared! Opening WhatsApp to send straight to Maxx.', {
      description: `${form.name} • ${form.type}`,
    });

    const text = encodeURIComponent(
      `Hey Maxx! I'm ${form.name} (${form.email}).\nProject Type: ${form.type}\n\nDetails: ${form.message}`
    );
    window.open(`${CONTACT_INFO.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');

    setForm((prev) => ({
      ...prev,
      name: '',
      email: '',
      message: '',
    }));
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">
        {/* Left Column */}
        <div>
          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-acid" />
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-acid">
                CONTACT
              </span>
            </div>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight leading-[0.9] text-bone mb-4">
              HAVE A VIDEO <span className="text-acid">IDEA?</span>
            </h2>

            <p className="text-smoke text-base sm:text-lg max-w-md mb-10">
              Got raw footage or a creative idea? Let&apos;s discuss it and bring it to life.
            </p>
          </Reveal>

          <div className="space-y-4">
            {DIRECT_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.label} delay={idx * 0.08}>
                  <a
                    href={card.href}
                    target={card.label === 'EMAIL' ? undefined : '_blank'}
                    rel={card.label === 'EMAIL' ? undefined : 'noreferrer'}
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-card border border-white/[0.08] hover:border-acid/50 p-5 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-acid/10 border border-acid/25 flex items-center justify-center text-acid group-hover:bg-acid group-hover:text-ink transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold tracking-[0.25em] uppercase text-smoke mb-0.5">
                          {card.label}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-bone group-hover:text-acid transition-colors">
                          {card.value}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight className="w-5 h-5 text-smoke group-hover:text-acid group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </Reveal>
              );
            })}
          </div>

          {/* Tilted Poster Card below contact links */}
          <Reveal delay={0.28} className="mt-10 flex justify-center lg:justify-start">
            <div className="relative inline-block group">
              <div className="absolute -inset-4 rounded-3xl bg-acid/10 blur-2xl pointer-events-none opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative w-64 sm:w-72 rounded-2xl overflow-hidden border border-white/15 bg-card shadow-2xl -rotate-2 group-hover:rotate-0 transition-transform duration-500">
                <img
                  src="/images/poster.jpg"
                  alt="MAXX EDITZ 616 — Your Vision. My Edit."
                  className="w-full h-auto block"
                />
              </div>

              <div className="absolute -bottom-3 -right-4 sm:-right-6 rounded-full bg-acid text-ink px-4 py-1.5 shadow-xl font-display text-sm sm:text-base tracking-wider uppercase -rotate-2 group-hover:rotate-0 transition-transform duration-500">
                YOUR VISION. MY EDIT.
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column Form */}
        <Reveal delay={0.12}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-card border border-white/10 p-6 sm:p-8 shadow-2xl"
          >
            <div className="mb-7">
              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-bone mb-1">
                START A PROJECT
              </h3>
              <p className="text-smoke text-sm">Fill this in — it goes straight to Maxx.</p>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="cf-name"
                  className="block text-[10px] font-bold tracking-[0.25em] uppercase text-smoke mb-2"
                >
                  NAME
                </label>
                <input
                  id="cf-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-ink border border-white/10 focus:border-acid focus:outline-none px-4 py-3 text-sm text-bone placeholder:text-smoke/50 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="cf-email"
                  className="block text-[10px] font-bold tracking-[0.25em] uppercase text-smoke mb-2"
                >
                  EMAIL
                </label>
                <input
                  id="cf-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-ink border border-white/10 focus:border-acid focus:outline-none px-4 py-3 text-sm text-bone placeholder:text-smoke/50 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="cf-type"
                  className="block text-[10px] font-bold tracking-[0.25em] uppercase text-smoke mb-2"
                >
                  TYPE OF PROJECT
                </label>
                <select
                  id="cf-type"
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                  className="w-full rounded-xl bg-ink border border-white/10 focus:border-acid focus:outline-none px-4 py-3 text-sm text-bone transition-colors"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-ink text-bone">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="cf-message"
                  className="block text-[10px] font-bold tracking-[0.25em] uppercase text-smoke mb-2"
                >
                  MESSAGE
                </label>
                <textarea
                  id="cf-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your footage, the vibe you want, deadlines…"
                  className="w-full rounded-xl bg-ink border border-white/10 focus:border-acid focus:outline-none px-4 py-3 text-sm text-bone placeholder:text-smoke/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-acid text-ink hover:bg-bone disabled:opacity-60 disabled:cursor-not-allowed py-4 px-6 inline-flex items-center justify-center gap-2.5 text-xs font-extrabold tracking-[0.22em] uppercase transition-all duration-300 hover:scale-[1.01]"
              >
                <span>{submitting ? 'SENDING...' : 'SEND ENQUIRY'}</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
