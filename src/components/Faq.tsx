import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { COPY } from '../data/copy';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="border-t border-[var(--color-border-light)] bg-[var(--color-surface-light)] py-20 text-[var(--color-ink)] lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] font-medium text-[var(--color-ink)]">
          {COPY.faq.title}
        </h2>

        <div className="mt-8 divide-y divide-[var(--color-border-light)] border-y border-[var(--color-border-light)]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-start text-base font-medium text-[var(--color-ink)] transition-colors duration-200 hover:text-[var(--color-jade-deep)] sm:text-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--color-muted)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className="pb-5 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base"
                  >
                    <p className="max-w-[65ch]">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
