import { Check } from 'lucide-react';
import { COPY } from '../data/copy';
import { ResponsiveImage } from './ResponsiveImage';

export function Therapists() {
  return (
    <section
      id="about"
      className="on-dark bg-[var(--color-jade-deep)] py-20 text-[var(--color-celadon-mist)] lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Image with arch organic radius */}
        <div className="lg:col-span-5">
          <div className="frame-arch mx-auto aspect-[4/5] max-w-[400px] overflow-hidden border border-[var(--color-border-dark)]">
            <ResponsiveImage
              baseName="spa-4"
              alt="Calm treatment room lit by a soft round wall sconce with neatly folded towels"
              width={1200}
              height={1200}
              sizes="(max-width: 1024px) 90vw, 400px"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7">
          <h2 className="font-display max-w-[18ch] text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.08] text-[var(--color-celadon-mist)]">
            {COPY.therapists.title}
          </h2>
          <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--color-celadon-mist)]/85 sm:text-lg">
            {COPY.therapists.body}
          </p>

          <ul className="mt-8 space-y-3.5 border-t border-[var(--color-border-dark)] pt-7">
            {COPY.therapists.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm sm:text-base">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lotus-blush)]/15 text-[var(--color-lotus-blush)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-[var(--color-celadon-mist)]/90">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
