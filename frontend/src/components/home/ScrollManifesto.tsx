'use client';

import { useEffect, useRef, useState } from 'react';

const MANIFESTO_TEXT =
  'Every choice we make starts with a refusal. Cold-pressed groundnut oil over palm oil. Hand-pressed batches over factory lines. Fresh morning spice over warehouse-aged packets.';

const WORDS = MANIFESTO_TEXT.split(' ');

const ANTI_STANDARDS = {
  rejected: [
    { label: 'Palm Oil', desc: 'Cheap, flavourless, ubiquitous in mass snacks' },
    { label: 'Artificial Colours', desc: 'Synthetic dyes to fake freshness' },
    { label: 'Chemical Preservatives', desc: 'Added shelf life, subtracted taste' },
    { label: 'Stale Month-Old Batches', desc: 'Warehouse-aged, factory-sealed' },
  ],
  embraced: [
    { label: 'Cold-Pressed Groundnut Oil', desc: 'Single-source, stone-ground, full flavour' },
    { label: 'Natural Spice Colour', desc: 'Turmeric, chilli, and curry leaves do the work' },
    { label: 'Zero Additives', desc: "Nothing your grandmother wouldn't recognise" },
    { label: 'Prepared Fresh Every Morning', desc: 'Kitchen to your door, same day' },
  ],
};

export function ScrollManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Start filling as top enters 85% viewport, finish when top reaches 20%
      const start = vh * 0.85;
      const end = vh * 0.15;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const softEdge = 3;

  return (
    <section
      id="our-standards"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#14110F] text-stone-100"
    >
      <div aria-hidden="true" className="grain-overlay" />
      {/* Editorial hairline bar (Orvante signature) */}
      <div className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400 font-body">
          <span>
            <span className="text-white">ESTD 1999</span> · 25+ Years
          </span>
          <span className="hidden sm:inline">Scroll to read</span>
          <span>Zero Shortcuts</span>
        </div>
      </div>

      {/* Scroll-filled manifesto */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <p className="text-2xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.24] tracking-[-0.025em] font-body text-center">
          {WORDS.map((word, idx) => {
            const wordPos = progress * (WORDS.length + softEdge);
            const lit = Math.max(0, Math.min(1, (wordPos - idx) / softEdge));
            const opacity = 0.24 + lit * 0.76;
            return (
              <span
                key={`${word}-${idx}`}
                className="inline-block mr-[0.26em] transition-opacity duration-150"
                style={{ opacity }}
              >
                {word}
              </span>
            );
          })}
        </p>

        {/* Minimalist Rejected vs Embraced comparison */}
        <div className="mt-16 lg:mt-24 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400 mb-6 font-body">
              What We Reject
            </div>
            <ul className="space-y-5">
              {ANTI_STANDARDS.rejected.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 pb-5 border-b border-white/[0.07] last:border-b-0 last:pb-0"
                >
                  <svg
                    className="w-4 h-4 text-red-400/80 shrink-0 mt-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <div>
                    <div className="font-semibold text-stone-200 font-body">{item.label}</div>
                    <div className="text-sm text-stone-500 font-body mt-0.5">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 mb-6 font-body">
              The BLR Standard
            </div>
            <ul className="space-y-5">
              {ANTI_STANDARDS.embraced.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 pb-5 border-b border-white/[0.07] last:border-b-0 last:pb-0"
                >
                  <svg
                    className="w-4 h-4 text-amber-400 shrink-0 mt-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <div className="font-semibold text-white font-body">{item.label}</div>
                    <div className="text-sm text-stone-400 font-body mt-0.5">{item.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
