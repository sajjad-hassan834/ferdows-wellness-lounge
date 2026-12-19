import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY } from '../data/copy';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { LotusPoster } from './LotusPoster';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const LotusScene = lazy(() => import('./LotusScene'));

export function ScrollStory() {
  const reduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef(0.05);
  const [stageIndex, setStageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  // Lazy-mount WebGL lotus only when ScrollStory nears the viewport
  useEffect(() => {
    if (reduced || !wrapperRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    io.observe(wrapperRef.current);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: '+=240%',
        pin: true,
        scrub: 0.65,
        onUpdate: (self) => {
          const p = self.progress;
          bloomRef.current = p;
          setProgress(p);
          const idx = p < 0.28 ? 0 : p < 0.58 ? 1 : p < 0.84 ? 2 : 3;
          setStageIndex(idx);
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reduced]);

  // Reduced motion: show all stages calmly with final bloomed lotus
  if (reduced) {
    return (
      <section
        id="story"
        className="on-dark border-t border-[var(--color-border-dark)] bg-[var(--color-jade-deep)] py-20 text-[var(--color-celadon-mist)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[260px]">
            <LotusPoster bloom={1} className="h-auto w-full" />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {COPY.story.stages.map((s) => (
              <div key={s.label} className="border-t border-[var(--color-border-dark)] pt-5">
                <p className="text-sm text-[var(--color-lotus-blush)]">{s.label}</p>
                <h2 className="font-display mt-2 text-2xl text-[var(--color-celadon-mist)]">
                  {s.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-celadon-mist)]/80">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href="#book"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-brass)] px-8 text-sm font-medium text-[var(--color-ink)]"
            >
              {COPY.story.bookCta}
            </a>
          </div>
        </div>
      </section>
    );
  }

  const stage = COPY.story.stages[stageIndex];
  // 0% bud on side -> 100% lotus centered above Book button
  const centeredLayout = progress > 0.78;
  const rippleScale = 0.65 + progress * 0.95;
  const rippleOpacity = progress > 0.4 ? Math.min(0.35, (progress - 0.4) * 0.75) : 0;

  return (
    <section
      id="story"
      ref={wrapperRef}
      className="on-dark relative flex min-h-screen w-full items-center overflow-hidden border-t border-[var(--color-border-dark)] bg-[var(--color-jade-deep)] text-[var(--color-celadon-mist)]"
    >
      {/* Expanding ripple rings behind the lotus */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="h-[340px] w-[340px] rounded-full border border-[var(--color-lotus-blush)]/40 transition-transform duration-300 sm:h-[460px] sm:w-[460px]"
          style={{
            transform: `scale(${rippleScale.toFixed(3)})`,
            opacity: rippleOpacity,
          }}
        />
        <div
          className="absolute h-[260px] w-[260px] rounded-full border border-[var(--color-celadon-mist)]/30 transition-transform duration-300 sm:h-[360px] sm:w-[360px]"
          style={{
            transform: `scale(${(rippleScale * 1.18).toFixed(3)})`,
            opacity: rippleOpacity * 0.7,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <div
          className={`grid items-center gap-8 transition-all duration-500 ${
            centeredLayout ? 'grid-cols-1 text-center' : 'grid-cols-1 lg:grid-cols-12'
          }`}
        >
          {/* Lotus Visual */}
          <div
            className={`relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[340px] ${
              centeredLayout
                ? 'order-1 lg:max-w-[300px]'
                : 'order-1 lg:order-2 lg:col-span-5 lg:max-w-[400px]'
            }`}
          >
            {inView ? (
              <Suspense fallback={<LotusPoster bloom={progress} className="h-full w-full" />}>
                <LotusScene bloomRef={bloomRef} className="h-full w-full" />
              </Suspense>
            ) : (
              <LotusPoster bloom={progress} className="h-full w-full" />
            )}
          </div>

          {/* Stage Text */}
          <div
            className={`${
              centeredLayout
                ? 'order-2 mx-auto max-w-[54ch]'
                : 'order-2 lg:order-1 lg:col-span-7'
            }`}
          >
            <div className={`mb-5 flex items-center gap-2 ${centeredLayout ? 'justify-center' : ''}`}>
              {COPY.story.stages.map((s, idx) => (
                <span
                  key={s.label}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === stageIndex
                      ? 'w-8 bg-[var(--color-brass)]'
                      : 'w-2 bg-[var(--color-celadon-mist)]/25'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="text-sm text-[var(--color-lotus-blush)]">{stage.label}</p>
            <h2
              key={`title-${stageIndex}`}
              className="font-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[1.08] text-[var(--color-celadon-mist)] transition-opacity duration-300"
            >
              {stage.title}
            </h2>
            <p
              key={`body-${stageIndex}`}
              className={`mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--color-celadon-mist)]/82 sm:text-lg ${
                centeredLayout ? 'mx-auto' : ''
              }`}
            >
              {stage.body}
            </p>

            {centeredLayout && (
              <div className="mt-8 flex justify-center">
                <MagneticButton
                  href="#book"
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[var(--color-brass)] px-8 text-sm font-medium text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brass-hover)] sm:text-base"
                >
                  {COPY.story.bookCta}
                </MagneticButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
