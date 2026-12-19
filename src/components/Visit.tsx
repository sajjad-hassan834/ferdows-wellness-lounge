import { Clock, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { SITE } from '../data/site';
import { COPY } from '../data/copy';

export function Visit() {
  return (
    <section
      id="visit"
      className="on-dark bg-[var(--color-jade-deep)] py-20 text-[var(--color-celadon-mist)] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-medium text-[var(--color-celadon-mist)]">
              {COPY.visit.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--color-celadon-mist)]/80">
              {SITE.name} — {SITE.tagline}. Calm treatment rooms tucked inside Allah Wali Market.
            </p>
            <div className="mt-8">
              <a
                href={SITE.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--color-brass)] px-7 text-sm font-medium text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brass-hover)]"
              >
                <span>{COPY.visit.mapsCta}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-[var(--color-border-dark)] pt-8 sm:grid-cols-2 lg:col-span-7 lg:border-s lg:border-t-0 lg:ps-12 lg:pt-0">
            <div>
              <p className="flex items-center gap-2 text-sm text-[var(--color-lotus-blush)]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{COPY.visit.addressLabel}</span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-celadon-mist)]/90 sm:text-base">
                {SITE.address.full}
              </p>
              <p className="mt-1 text-xs text-[var(--color-celadon-mist)]/65">
                Plus code: {SITE.address.plusCode}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm text-[var(--color-lotus-blush)]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{COPY.visit.hoursLabel}</span>
              </p>
              <p className="mt-2.5 tabular-nums text-sm text-[var(--color-celadon-mist)]/90 sm:text-base">
                {SITE.hours.display}
              </p>
              <p className="mt-1 text-xs text-[var(--color-celadon-mist)]/65">
                {SITE.hours.days}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm text-[var(--color-lotus-blush)]">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{COPY.visit.phonesLabel}</span>
              </p>
              <div className="mt-2.5 flex flex-col gap-1.5">
                {SITE.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="inline-flex min-h-[36px] items-center tabular-nums text-sm text-[var(--color-celadon-mist)]/90 transition-colors duration-200 hover:text-[var(--color-lotus-blush)] sm:text-base"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 text-sm text-[var(--color-lotus-blush)]">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{COPY.visit.emailLabel}</span>
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-2.5 inline-flex min-h-[36px] items-center text-sm text-[var(--color-celadon-mist)]/90 transition-colors duration-200 hover:text-[var(--color-lotus-blush)] sm:text-base"
              >
                {SITE.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-3">
                {SITE.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center text-xs underline decoration-[var(--color-brass)] underline-offset-4 transition-colors duration-200 hover:text-[var(--color-lotus-blush)] sm:text-sm"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
