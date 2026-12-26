'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface CraftSlide {
  id: string;
  label: string;
  word: string;
  slug: string;
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  detail: string;
  image: string;
  alt: string;
  bg: string;
  accent: string;
  wordColor: string;
}

const SLIDES: CraftSlide[] = [
  {
    id: 'chips',
    label: 'Chips',
    word: 'CHIPS',
    slug: 'chips',
    eyebrow: '01 / Kettle-Crisp',
    headlineTop: 'Kettle-Crisp',
    headlineBottom: 'Golden Chips.',
    tagline: 'Thin-sliced Nendran & potato, fried fresh in cold-pressed groundnut oil.',
    detail: '10 varieties · Zero palm oil',
    image: '/hero/chips.webp',
    alt: 'Classic cold-pressed banana chips from BLR Snacks',
    bg: '#8C4A08',
    accent: '#FDE68A',
    wordColor: 'rgba(255, 251, 240, 0.16)',
  },
  {
    id: 'mixtures',
    label: 'Mixtures',
    word: 'MIXTURE',
    slug: 'mixtures',
    eyebrow: '02 / Small-Batch',
    headlineTop: 'Hand-Tossed',
    headlineBottom: 'Spice Blends.',
    tagline: 'Roasted lentils, curry leaves, peanuts, and stone-ground spice.',
    detail: '12+ blends · Same-day batch',
    image: '/hero/mixtures.webp',
    alt: 'Kerala spicy mixture hand-blended with curry leaves and peanuts',
    bg: '#7F1D1D',
    accent: '#FECACA',
    wordColor: 'rgba(255, 245, 245, 0.15)',
  },
  {
    id: 'murukku',
    label: 'Murukku',
    word: 'MURUKKU',
    slug: 'murukku',
    eyebrow: '03 / Hand-Pressed',
    headlineTop: 'Hand-Pressed',
    headlineBottom: 'Airy Crunch.',
    tagline: 'Butter-soft rice flour spirals shaped by hand and fried crisp every morning.',
    detail: 'Benne, Kodubale & Chakli',
    image: '/hero/murukku.webp',
    alt: 'Hand-pressed Benne Butter Murukku golden spirals',
    bg: '#5C3A10',
    accent: '#FCD34D',
    wordColor: 'rgba(255, 248, 230, 0.16)',
  },
  {
    id: 'sweets',
    label: 'Sweets',
    word: 'SWEETS',
    slug: 'sweets',
    eyebrow: '04 / Wood-Fired',
    headlineTop: 'Wood-Fired',
    headlineBottom: 'Classic Sweets.',
    tagline: 'Jaggery-set chikkis, coconut barfi, sesame laddus, and bakery favourites.',
    detail: 'Natural sweetness · Small batch',
    image: '/hero/sweets.webp',
    alt: 'Fresh handmade coconut barfi sweet',
    bg: '#4A1D24',
    accent: '#FBCFE8',
    wordColor: 'rgba(255, 245, 247, 0.15)',
  },
];

const AUTOPLAY_MS = 4500;
const INTERACTION_PAUSE_MS = 9000;
const SWIPE_THRESHOLD = 45;

export function CraftShowcaseHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [autoplayTick, setAutoplayTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const lastInteractionRef = useRef(0);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  // Direct DOM refs for zero-rerender GPU motion (tilt, specular sheen, scroll parallax)
  const sectionRef = useRef<HTMLElement>(null);
  const wordLayerRef = useRef<HTMLDivElement>(null);
  const cardTiltRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const tiltTargetRef = useRef({ rx: 0, ry: 0, sx: 50, sy: 35 });
  const tiltCurrentRef = useRef({ rx: 0, ry: 0, sx: 50, sy: 35 });
  const tiltRafRef = useRef<number | null>(null);

  const goTo = useCallback(
    (nextIdx: number, dir?: 1 | -1, userInitiated = true) => {
      const normalized = (nextIdx + SLIDES.length) % SLIDES.length;
      if (normalized === activeIndex) return;
      if (userInitiated) lastInteractionRef.current = Date.now();
      setDirection(dir ?? (normalized > activeIndex ? 1 : -1));
      setActiveIndex(normalized);
      setAutoplayTick((t) => t + 1);
    },
    [activeIndex]
  );

  // Global keyboard arrows (skip inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') goTo(activeIndex + 1, 1);
      else if (e.key === 'ArrowLeft') goTo(activeIndex - 1, -1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goTo]);

  // Visibility-aware autoplay
  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      if (Date.now() - lastInteractionRef.current < INTERACTION_PAUSE_MS) return;
      goTo(activeIndex + 1, 1, false);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [activeIndex, goTo, isPaused]);

  // Scroll-linked subtle parallax on the giant background display word (GPU translateY)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const wordEl = wordLayerRef.current;
      const secEl = sectionRef.current;
      if (!wordEl || !secEl) return;
      const rect = secEl.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const offset = Math.max(0, -rect.top) * 0.2;
      wordEl.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Cleanup damped tilt loop on unmount
  useEffect(() => {
    return () => {
      if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const stepTilt = useCallback(() => {
    const cur = tiltCurrentRef.current;
    const tgt = tiltTargetRef.current;
    cur.rx += (tgt.rx - cur.rx) * 0.12;
    cur.ry += (tgt.ry - cur.ry) * 0.12;
    cur.sx += (tgt.sx - cur.sx) * 0.12;
    cur.sy += (tgt.sy - cur.sy) * 0.12;

    if (cardTiltRef.current) {
      cardTiltRef.current.style.transform = `perspective(1100px) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
    }
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${cur.sx.toFixed(1)}% ${cur.sy.toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 58%)`;
    }

    const moving =
      Math.abs(tgt.rx - cur.rx) > 0.02 ||
      Math.abs(tgt.ry - cur.ry) > 0.02 ||
      Math.abs(tgt.sx - cur.sx) > 0.1;

    if (moving) {
      tiltRafRef.current = window.requestAnimationFrame(stepTilt);
    } else {
      tiltRafRef.current = null;
    }
  }, []);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltTargetRef.current = {
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      sx: px * 100,
      sy: py * 100,
    };
    if (!tiltRafRef.current) tiltRafRef.current = window.requestAnimationFrame(stepTilt);
  };

  const handleCardPointerLeave = () => {
    tiltTargetRef.current = { rx: 0, ry: 0, sx: 50, sy: 35 };
    if (!tiltRafRef.current) tiltRafRef.current = window.requestAnimationFrame(stepTilt);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      goTo(activeIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }
  };

  const active = SLIDES[activeIndex];
  const prevSlide = SLIDES[(activeIndex - 1 + SLIDES.length) % SLIDES.length];
  const nextSlide = SLIDES[(activeIndex + 1) % SLIDES.length];

  return (
    <section
      ref={sectionRef}
      aria-label="Signature craft showcase slider"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden select-none flex flex-col justify-between lg:h-[calc(100svh-138px)] lg:min-h-[540px] lg:max-h-[760px]"
      style={{
        backgroundColor: active.bg,
        transition: 'background-color 500ms var(--ease-out)',
      }}
    >
      {/* Radial depth lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.28) 100%)',
        }}
      />

      {/* Tactile photographic grain overlay (zero network cost) */}
      <div aria-hidden="true" className="grain-overlay" />

      {/* Giant background display word with subtle scroll parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden z-[1]"
      >
        <div ref={wordLayerRef} className="will-change-transform">
          <span
            className="font-display font-bold uppercase tracking-[-0.06em] leading-none whitespace-nowrap"
            style={{
              fontSize: 'clamp(4rem, 18vw, 14.5rem)',
              color: active.wordColor,
            }}
          >
            {active.word}
          </span>
        </div>
      </div>

      {/* TOP BAR: Prominent pill tabs */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85 font-body">
            ESTD 1999 · Bangalore{' '}
            <span style={{ color: active.accent }} className="ml-1.5">
              ● Fresh This Morning
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Snack categories slider"
            className="inline-flex items-center gap-1.5 p-1 rounded-full bg-black/25 backdrop-blur-md border border-white/15 self-start sm:self-auto"
          >
            {SLIDES.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                  className={`pressable px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] transition-[background-color,color] duration-200 font-body cursor-pointer ${
                    isSelected
                      ? 'bg-white text-stone-950 shadow-sm'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN STAGE: Headline | Flanking Peeking Cards + Tactile 3D Tilt Stage */}
      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full">
          {/* Left copy */}
          <div className="lg:col-span-5 text-left order-2 lg:order-1">
            <div key={`copy-${active.id}`} className="animate-fade-in">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em] mb-2 font-body"
                style={{ color: active.accent }}
              >
                {active.eyebrow}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.06] tracking-[-0.025em] font-display">
                {active.headlineTop}
                <br />
                {active.headlineBottom}
              </h1>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-md font-body">
                {active.tagline}
              </p>
            </div>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/products?category=${active.slug}`}
                id="hero-shop-btn"
                className="pressable inline-flex items-center px-5 py-2.5 sm:py-3 bg-white text-stone-950 text-sm font-semibold rounded-full hover:bg-stone-100 transition-colors duration-150 shadow-lg cursor-pointer font-body"
              >
                Explore {active.label}
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="#our-standards"
                id="hero-standards-btn"
                className="pressable inline-flex items-center px-5 py-2.5 sm:py-3 border border-white/35 text-white text-sm font-semibold rounded-full hover:bg-white/15 transition-colors duration-150 cursor-pointer font-body"
              >
                Our Standards
              </Link>
            </div>
          </div>

          {/* Right visual slider stage */}
          <div className="lg:col-span-7 flex items-center justify-center gap-3 sm:gap-5 order-1 lg:order-2">
            {/* Previous peeking card */}
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1, -1)}
              aria-label={`View previous category: ${prevSlide.label}`}
              className="hidden sm:block pressable relative w-20 md:w-28 lg:w-32 aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 opacity-55 hover:opacity-90 transition-opacity duration-200 shrink-0 cursor-pointer shadow-xl"
            >
              <img
                src={prevSlide.image}
                alt={prevSlide.label}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/35 flex items-end p-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white font-body">
                  ← {prevSlide.label}
                </span>
              </div>
            </button>

            {/* Primary tactile tilted slide stack */}
            <div
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              className="relative w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[370px] aspect-[4/5] shrink-0"
            >
              <div
                ref={cardTiltRef}
                className="relative w-full h-full rounded-[1.75rem] overflow-hidden shadow-[0_32px_70px_-18px_rgba(0,0,0,0.55)] border border-white/25 bg-stone-900/30 will-change-transform"
              >
                {SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={slide.alt}
                      width={800}
                      height={800}
                      loading="eager"
                      decoding={idx === 0 ? 'sync' : 'async'}
                      fetchPriority={idx === 0 ? 'high' : 'low'}
                      aria-hidden={!isActive}
                      className="absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-500 will-change-transform"
                      style={{
                        opacity: isActive ? 1 : 0,
                        transform: isActive
                          ? 'translateX(0) scale(1)'
                          : `translateX(${direction === 1 ? -6 : 6}%) scale(1.04)`,
                        transitionTimingFunction: 'var(--ease-out)',
                      }}
                    />
                  );
                })}

                {/* Dynamic specular sheen on pointer tilt */}
                <div
                  ref={sheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[2] opacity-70"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 35%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 58%)',
                  }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/25 to-transparent z-[3]"
                />
                <div className="relative z-10 h-full flex items-end justify-between p-4 text-white">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] text-white/80 font-body">
                      {active.detail}
                    </div>
                    <div className="text-xl font-bold font-display tracking-tight">
                      {active.label}
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold tabular-nums px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 font-body">
                    0{activeIndex + 1} / 0{SLIDES.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Next peeking card */}
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1, 1)}
              aria-label={`View next category: ${nextSlide.label}`}
              className="hidden sm:block pressable relative w-20 md:w-28 lg:w-32 aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 opacity-55 hover:opacity-90 transition-opacity duration-200 shrink-0 cursor-pointer shadow-xl"
            >
              <img
                src={nextSlide.image}
                alt={nextSlide.label}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/35 flex items-end justify-end p-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white font-body">
                  {nextSlide.label} →
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM SLIDER CONTROLS with GPU autoplay fill */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-5 flex items-center justify-between gap-4 border-t border-white/10 pt-3.5">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1, -1)}
          aria-label="Previous slide"
          className="pressable inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold transition-colors duration-150 cursor-pointer font-body"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          <span className="hidden sm:inline">Prev</span>
        </button>

        <div className="flex items-center gap-2" aria-label="Slide progress">
          {SLIDES.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                aria-label={`Go to ${slide.label}`}
                aria-current={isSelected ? 'true' : undefined}
                className={`relative h-2 rounded-full overflow-hidden transition-[width,background-color] duration-200 cursor-pointer ${
                  isSelected ? 'w-10 bg-white/30' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              >
                {isSelected && (
                  <span
                    key={`${slide.id}-${autoplayTick}`}
                    aria-hidden="true"
                    className="autoplay-fill absolute inset-0 bg-white origin-left rounded-full"
                    style={{
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1, 1)}
          aria-label="Next slide"
          className="pressable inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-semibold transition-colors duration-150 cursor-pointer font-body"
        >
          <span className="hidden sm:inline">Next</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </section>
  );
}
