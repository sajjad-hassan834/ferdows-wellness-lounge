import { useState } from 'react';
import { X } from 'lucide-react';
import { CURRENT_PROMO, isPromoActive } from '../data/promo';

export function PromoBanner() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(`promo-dismissed-${CURRENT_PROMO.id}`) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed || !isPromoActive(CURRENT_PROMO)) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(`promo-dismissed-${CURRENT_PROMO.id}`, '1');
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <div
      className="on-dark relative z-50 border-b border-[var(--color-border-dark)] bg-[#0B2320] text-[var(--color-celadon-mist)]"
      role="region"
      aria-label="Seasonal offer"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 sm:text-sm">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span className="font-medium text-[var(--color-lotus-blush)]">
            {CURRENT_PROMO.title}
          </span>
          <span className="text-[var(--color-celadon-mist)]/80">
            {CURRENT_PROMO.detail}
          </span>
          <a
            href={CURRENT_PROMO.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--color-brass)] underline-offset-4 transition-colors duration-200 hover:text-[var(--color-lotus-blush)]"
          >
            {CURRENT_PROMO.ctaLabel}
          </a>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--color-celadon-mist)]/80 transition-colors duration-200 hover:bg-white/10 hover:text-[var(--color-celadon-mist)]"
          aria-label="Dismiss seasonal banner"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
