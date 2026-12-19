import { useState } from 'react';
import { X } from 'lucide-react';
import { SITE } from '../data/site';
import { COPY } from '../data/copy';

type LegalDoc = 'terms' | 'privacy' | null;

export function Footer() {
  const [openDoc, setOpenDoc] = useState<LegalDoc>(null);

  return (
    <>
      <footer className="on-dark border-t border-[var(--color-border-dark)] bg-[#0B2320] pb-24 pt-10 text-[var(--color-celadon-mist)]/80 md:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p className="text-sm">
            © {SITE.copyrightYear} {COPY.footer.rights}
          </p>
          <div className="flex items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => setOpenDoc('terms')}
              className="min-h-[40px] transition-colors duration-200 hover:text-[var(--color-lotus-blush)]"
            >
              {COPY.footer.terms}
            </button>
            <button
              type="button"
              onClick={() => setOpenDoc('privacy')}
              className="min-h-[40px] transition-colors duration-200 hover:text-[var(--color-lotus-blush)]"
            >
              {COPY.footer.privacy}
            </button>
          </div>
        </div>
      </footer>

      {openDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          onClick={() => setOpenDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-[1.5rem] border border-[var(--color-border-light)] bg-[var(--color-surface-light)] p-6 text-[var(--color-ink)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border-light)] pb-4">
              <h2 id="legal-dialog-title" className="font-display text-2xl font-medium">
                {openDoc === 'terms' ? COPY.footer.terms : COPY.footer.privacy}
              </h2>
              <button
                type="button"
                onClick={() => setOpenDoc(null)}
                aria-label={COPY.footer.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-light)] hover:bg-[var(--color-celadon-mist)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {openDoc === 'terms' ? (
                <>
                  <p>
                    Appointments at {SITE.name} are confirmed directly via WhatsApp or phone at{' '}
                    {SITE.phones[0].display}. All prices shown on this site are placeholders until
                    confirmed with our front desk.
                  </p>
                  <p>
                    Please notify us ahead of time if you need to reschedule or adjust your visit.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    This website does not store personal booking submissions on any server. When
                    you submit the appointment form, your details are placed into a WhatsApp message
                    draft so you can send them directly to {SITE.name}.
                  </p>
                  <p>
                    For privacy questions, contact us at{' '}
                    <a href={`mailto:${SITE.email}`} className="underline">
                      {SITE.email}
                    </a>
                    .
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
