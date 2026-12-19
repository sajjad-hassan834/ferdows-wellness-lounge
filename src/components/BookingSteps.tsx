import { motion } from 'motion/react';
import { COPY } from '../data/copy';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function BookingSteps() {
  const reduced = useReducedMotion();

  return (
    <section
      id="process"
      className="border-t border-[var(--color-border-light)] bg-[var(--color-surface-light)] py-20 text-[var(--color-ink)] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[54ch]">
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.25rem)] font-medium text-[var(--color-ink)]">
            {COPY.steps.title}
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {COPY.steps.items.map((step, i) => (
            <motion.li
              key={step.number}
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col border-t border-[var(--color-border-light)] pt-5"
            >
              <span className="font-display text-2xl tabular-nums text-[var(--color-muted)]">
                {step.number}
              </span>
              <h3 className="font-display mt-3 text-2xl font-medium text-[var(--color-ink)]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {step.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
