import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageCircle, ArrowDownRight } from 'lucide-react';
import { SITE } from '../data/site';
import { COPY } from '../data/copy';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LotusPoster } from './LotusPoster';
import { MagneticButton } from './MagneticButton';

const LotusScene = lazy(() => import('./LotusScene'));

const WISPS = [
  { id: 1, left: '12%', bottom: '8%', size: '180px', duration: '18s', delay: '0s', driftX: '28px' },
  { id: 2, left: '28%', bottom: '2%', size: '220px', duration: '22s', delay: '-4s', driftX: '-22px' },
  { id: 3, left: '54%', bottom: '6%', size: '200px', duration: '19s', delay: '-9s', driftX: '30px' },
  { id: 4, left: '72%', bottom: '4%', size: '260px', duration: '24s', delay: '-2s', driftX: '-32px' },
  { id: 5, left: '84%', bottom: '12%', size: '160px', duration: '17s', delay: '-11s', driftX: '18px' },
  { id: 6, left: '40%', bottom: '10%', size: '150px', duration: '20s', delay: '-7s', driftX: '-16px' },
  { id: 7, left: '62%', bottom: '18%', size: '190px', duration: '21s', delay: '-14s', driftX: '22px' },
  { id: 8, left: '18%', bottom: '22%', size: '140px', duration: '16s', delay: '-5s', driftX: '14px' },
];

export function Hero() {
  const reduced = useReducedMotion();
  const [mountCanvas, setMountCanvas] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const bloomRef = useRef(0.32);

  // Lazy-mount the WebGL canvas after first paint so the SVG poster renders instantly (fast LCP)
  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      rafId = requestAnimationFrame(() => setMountCanvas(true));
    }, 180);
    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  // Line-by-line mask reveal (750ms, power3.out, plays once)
  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 112,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        stagger: 0.14,
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-fade', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.25,
        clearProps: 'transform,opacity',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="on-dark relative overflow-hidden bg-[var(--color-jade-deep)] text-[var(--color-celadon-mist)]"
    >
      {/* Ambient mist wisps (max 8 particles, hidden under reduced motion) */}
      {!reduced && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {WISPS.map((w) => (
            <span
              key={w.id}
              className="mist-wisp"
              style={
                {
                  left: w.left,
                  bottom: w.bottom,
                  width: w.size,
                  height: w.size,
                  '--duration': w.duration,
                  '--delay': w.delay,
                  '--drift-x': w.driftX,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Copy column */}
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(2.75rem,6.2vw,5.4rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[var(--color-celadon-mist)]">
            {COPY.hero.headlineLines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--color-celadon-mist)]/85 sm:text-lg">
            {COPY.hero.subcopy}
          </p>

          {/* Proof chips */}
          <ul
            className="hero-fade mt-8 flex flex-wrap gap-2.5"
            aria-label="Key highlights"
          >
            <li className="inline-flex min-h-[38px] items-center rounded-full border border-[var(--color-border-dark)] bg-white/[0.04] px-4 py-1.5 text-sm text-[var(--color-celadon-mist)]">
              <span className="me-2 h-1.5 w-1.5 rounded-full bg-[var(--color-brass)]" aria-hidden="true" />
              {SITE.proof.ratingChip}
            </li>
            <li className="inline-flex min-h-[38px] items-center rounded-full border border-[var(--color-border-dark)] bg-white/[0.04] px-4 py-1.5 text-sm text-[var(--color-celadon-mist)]">
              <span className="me-2 h-1.5 w-1.5 rounded-full bg-[var(--color-lotus-blush)]" aria-hidden="true" />
              {SITE.proof.womenOwnedChip}
            </li>
            <li className="inline-flex min-h-[38px] items-center rounded-full border border-[var(--color-border-dark)] bg-white/[0.04] px-4 py-1.5 text-sm text-[var(--color-celadon-mist)]">
              {SITE.proof.hoursChip}
            </li>
          </ul>

          {/* CTAs */}
          <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={SITE.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[var(--color-brass)] px-7 text-sm font-medium text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brass-hover)] sm:text-base"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{COPY.hero.ctaPrimary}</span>
            </MagneticButton>
            <a
              href="#services"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--color-border-dark)] px-7 text-sm font-medium text-[var(--color-celadon-mist)] transition-colors duration-200 hover:border-[var(--color-lotus-blush)]/60 hover:text-[var(--color-lotus-blush)] sm:text-base"
            >
              <span>{COPY.hero.ctaSecondary}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Visual lotus column */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center lg:col-span-5 lg:max-w-[500px]">
          <LotusPoster
            bloom={reduced ? 0.85 : 0.45}
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
              mountCanvas ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {!reduced && mountCanvas && (
            <Suspense fallback={<LotusPoster bloom={0.45} className="h-full w-full" />}>
              <LotusScene bloomRef={bloomRef} className="h-full w-full" />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
