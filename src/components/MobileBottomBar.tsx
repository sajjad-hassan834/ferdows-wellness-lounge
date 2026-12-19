import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { COPY } from '../data/copy';

export function MobileBottomBar() {
  return (
    <div
      className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border-dark)] bg-[var(--color-jade-deep)]/95 px-3 py-2.5 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={SITE.phones[0].href}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--color-border-dark)] text-sm font-medium text-[var(--color-celadon-mist)]"
        >
          <Phone className="h-4 w-4 text-[var(--color-brass)]" aria-hidden="true" />
          <span>{COPY.mobileBar.call}</span>
        </a>
        <a
          href={SITE.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--color-brass)] text-sm font-medium text-[var(--color-ink)]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{COPY.mobileBar.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
