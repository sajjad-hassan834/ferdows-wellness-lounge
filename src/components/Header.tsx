import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE } from '../data/site';
import { COPY } from '../data/copy';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { href: '#services', label: COPY.nav.services },
  { href: '#men', label: COPY.nav.men },
  { href: '#women', label: COPY.nav.women },
  { href: '#about', label: COPY.nav.about },
  { href: '#visit', label: COPY.nav.visit },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`on-dark sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[var(--color-border-dark)] bg-[var(--color-jade-deep)]/95 backdrop-blur-md'
          : 'border-transparent bg-[var(--color-jade-deep)]'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="flex min-h-[48px] shrink-0 items-center gap-3 text-[var(--color-celadon-mist)]"
          aria-label={`${SITE.name} — Back to top`}
        >
          <img
            src="/images/logo-sm.webp"
            alt={`${SITE.name} logo`}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-1 ring-[var(--color-brass)]/40"
          />
          <div className="leading-tight">
            <span className="font-display block text-2xl font-medium tracking-tight text-[var(--color-celadon-mist)]">
              {SITE.shortName}
            </span>
            <span className="block text-[11px] tracking-[0.08em] text-[var(--color-lotus-blush)]">
              {SITE.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-celadon-mist)]/90 transition-colors duration-200 hover:text-[var(--color-lotus-blush)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phones[0].href}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm tabular-nums text-[var(--color-celadon-mist)]/90 transition-colors duration-200 hover:text-[var(--color-lotus-blush)]"
          >
            <Phone className="h-4 w-4 text-[var(--color-brass)]" aria-hidden="true" />
            <span>{SITE.phones[0].display}</span>
          </a>
          <MagneticButton
            href="#book"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--color-brass)] px-6 text-sm font-medium text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brass-hover)]"
          >
            {COPY.nav.book}
          </MagneticButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-dark)] text-[var(--color-celadon-mist)] transition-colors duration-200 hover:bg-white/10 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? COPY.nav.closeMenu : COPY.nav.openMenu}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-border-dark)] bg-[var(--color-jade-deep)] px-4 pb-6 pt-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center rounded-lg px-3 text-base text-[var(--color-celadon-mist)] transition-colors duration-200 hover:bg-white/5 hover:text-[var(--color-lotus-blush)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3 border-t border-[var(--color-border-dark)] pt-4">
            <a
              href={SITE.phones[0].href}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--color-border-dark)] text-sm tabular-nums text-[var(--color-celadon-mist)]"
            >
              <Phone className="h-4 w-4 text-[var(--color-brass)]" aria-hidden="true" />
              <span>{SITE.phones[0].display}</span>
            </a>
            <a
              href="#book"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-brass)] text-sm font-medium text-[var(--color-ink)]"
            >
              {COPY.nav.book}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
