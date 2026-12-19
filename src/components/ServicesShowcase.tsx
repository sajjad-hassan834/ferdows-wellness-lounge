import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_GROUPS } from '../data/services';
import { COPY } from '../data/copy';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ResponsiveImage } from './ResponsiveImage';

gsap.registerPlugin(ScrollTrigger);

interface ServicesShowcaseProps {
  onSelectService?: (serviceValue: string) => void;
}

export function ServicesShowcase({ onSelectService }: ServicesShowcaseProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const panels = gsap.utils.toArray<HTMLElement>('.service-panel', track);
      const totalScroll = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

      const scrollTween = gsap.to(track, {
        x: () => -totalScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalScroll() + 200}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      // Subtle image-only parallax (8% shift inside frame; text never shifts)
      panels.forEach((panel) => {
        const imgWrap = panel.querySelector<HTMLElement>('.service-parallax-img');
        if (!imgWrap) return;
        gsap.fromTo(
          imgWrap,
          { xPercent: -4, scale: 1.09 },
          {
            xPercent: 4,
            scale: 1.09,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scrollTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Treatments"
      className="relative overflow-hidden bg-[var(--color-celadon-mist)] text-[var(--color-ink)]"
    >
      {/* Hidden anchor targets for Men/Women links when horizontally scrolled on desktop */}
      <span id="women" className="sr-only" aria-hidden="true" />
      <span id="men" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-light)] pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium text-[var(--color-ink)]">
              {COPY.servicesSection.title}
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm text-[var(--color-muted)] sm:text-base">
              {COPY.servicesSection.intro}
            </p>
          </div>
          <p className="text-xs text-[var(--color-muted)] tabular-nums sm:text-sm">
            {COPY.servicesSection.priceNote}
          </p>
        </div>
      </div>

      {/* Horizontal track on desktop, stacked on mobile */}
      <div
        ref={trackRef}
        className="mx-auto flex flex-col gap-12 px-4 py-12 sm:px-6 lg:mx-0 lg:w-max lg:flex-row lg:gap-10 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:py-10"
      >
        {SERVICE_GROUPS.map((group, idx) => (
          <article
            key={group.id}
            data-category={group.id}
            className="service-panel grid w-full grid-cols-1 items-start gap-8 rounded-[2rem] border border-[var(--color-border-light)] bg-[var(--color-surface-light)] p-6 sm:p-8 lg:w-[82vw] lg:max-w-[960px] lg:shrink-0 lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            {/* Photo frame (image-only parallax) */}
            <div
              className={`relative aspect-[4/3] w-full overflow-hidden lg:col-span-5 lg:aspect-[4/5] ${
                idx % 2 === 0 ? 'frame-organic-a' : 'frame-organic-b'
              }`}
            >
              <div className="service-parallax-img h-full w-full will-change-transform">
                <ResponsiveImage
                  baseName={group.image.baseName}
                  alt={group.image.alt}
                  width={group.image.width}
                  height={group.image.height}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Menu column */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-3xl font-medium text-[var(--color-ink)] sm:text-4xl">
                {group.title}
              </h3>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {group.summary}
              </p>

              <ul className="mt-6 divide-y divide-[var(--color-border-light)] border-y border-[var(--color-border-light)]">
                {group.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex min-h-[48px] items-center justify-between gap-4 py-2.5"
                  >
                    <span className="text-sm font-medium text-[var(--color-ink)] sm:text-base">
                      {item.name}
                    </span>
                    <span className="shrink-0 text-sm tabular-nums text-[var(--color-muted)]">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#book"
                  onClick={() =>
                    onSelectService?.(`${group.title} — ${group.items[0]?.name ?? ''}`)
                  }
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--color-brass)] px-6 text-sm font-medium text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brass-hover)]"
                >
                  <span>{COPY.servicesSection.bookService}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
