import { motion } from 'motion/react';
import { COPY } from '../data/copy';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ResponsiveImage } from './ResponsiveImage';

const GALLERY_ITEMS = [
  {
    id: 'g1',
    baseName: 'spa-4',
    alt: 'Minimalist treatment suite with warm plaster walls, rolled white towel, and soft glowing wall sconce',
    width: 1200,
    height: 1200,
    className: 'md:col-span-6 lg:col-span-5 aspect-[4/5] frame-organic-a',
    imgClass: 'object-cover object-center',
  },
  {
    id: 'g2',
    baseName: 'spa-3',
    alt: 'Lit pillar candles, reed diffuser, smooth massage stones, and a white blossom on a linen-draped treatment bed',
    width: 1200,
    height: 800,
    className: 'md:col-span-6 lg:col-span-7 aspect-[4/3] frame-organic-b',
    imgClass: 'object-cover object-center',
  },
  {
    id: 'g3',
    baseName: 'spa-1',
    alt: 'Ferdows Wellness Lounge exterior in Allah Wali Market, F-8/1, featuring geometric bronze latticework',
    width: 1200,
    height: 1050,
    className: 'md:col-span-5 lg:col-span-4 aspect-[4/3] frame-organic-b',
    imgClass: 'object-cover object-center',
  },
  {
    id: 'g4',
    baseName: 'spa-2',
    alt: 'Manicure and pedicure lounge lined with cushioned neutral chairs and soaking basins under pendant lights',
    width: 1200,
    height: 900,
    className: 'md:col-span-7 lg:col-span-4 aspect-[4/3] frame-organic-a',
    imgClass: 'object-cover object-center',
  },
  {
    id: 'g5',
    baseName: 'spa-4',
    alt: 'Close view of amber skincare bottles and folded cotton towel inside a softly lit recessed shelf',
    width: 1200,
    height: 1200,
    className: 'md:col-span-6 lg:col-span-4 aspect-[4/3] frame-organic-b',
    imgClass: 'object-cover object-left-top',
  },
  {
    id: 'g6',
    baseName: 'spa-3',
    alt: 'Warm evening candle glow across the relaxation bed prepared for massage therapy',
    width: 1200,
    height: 800,
    className: 'md:col-span-6 lg:col-span-12 aspect-[16/7] frame-organic-a',
    imgClass: 'object-cover object-right-bottom',
  },
];

export function Gallery() {
  const reduced = useReducedMotion();

  return (
    <section
      id="gallery"
      className="border-t border-[var(--color-border-light)] bg-[var(--color-surface-light)] py-20 text-[var(--color-ink)] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.1rem,4vw,3.25rem)] font-medium text-[var(--color-ink)]">
            {COPY.gallery.title}
          </h2>
          <p className="max-w-[46ch] text-xs text-[var(--color-muted)] sm:text-sm">
            {COPY.gallery.note}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: (idx % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`overflow-hidden border border-[var(--color-border-light)] bg-[var(--color-celadon-mist)] ${item.className}`}
            >
              <ResponsiveImage
                baseName={item.baseName}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 45vw"
                className={`h-full w-full transition-transform duration-700 ease-out hover:scale-[1.03] ${item.imgClass}`}
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
