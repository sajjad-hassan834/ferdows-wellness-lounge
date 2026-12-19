import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { REVIEWS } from '../data/reviews';
import { COPY } from '../data/copy';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function Reviews() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const isPaused = reduced || userPaused || hoverPaused;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % REVIEWS.length);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  const current = REVIEWS[activeIndex];

  return (
    <section
      id="reviews"
      aria-label="Guest reviews"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={() => setHoverPaused(false)}
      onKeyDown={onKeyDown}
      className="bg-[var(--color-celadon-mist)] py-20 text-[var(--color-ink)] lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.25rem)] font-medium text-[var(--color-ink)]">
              {COPY.reviews.title}
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-[var(--color-muted)] sm:text-base">
              <Star className="h-4 w-4 fill-[var(--color-brass)] text-[var(--color-brass)]" aria-hidden="true" />
              <span>{COPY.reviews.subtitle}</span>
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label={COPY.reviews.prev}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-light)] text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-surface-light)]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? COPY.reviews.play : COPY.reviews.pause}
              aria-pressed={userPaused}
              disabled={reduced}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-light)] text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-surface-light)] disabled:opacity-50"
            >
              {isPaused && !hoverPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={COPY.reviews.next}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-light)] text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-surface-light)]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <figure
          aria-live="polite"
          className="mt-10 rounded-[2rem] border border-[var(--color-border-light)] bg-[var(--color-surface-light)] px-6 py-10 sm:px-12 sm:py-14"
        >
          <blockquote className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.2] text-[var(--color-ink)]">
            “{current.quote}”
          </blockquote>
          <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-light)] pt-5">
            <span className="text-base font-medium text-[var(--color-ink)]">
              {current.author}
            </span>
            <span className="text-sm text-[var(--color-muted)]">
              {current.sourceLabel}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
