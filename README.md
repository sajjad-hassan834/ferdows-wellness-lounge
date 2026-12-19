# Ferdows Wellness Lounge — Website Redesign

A calm, motion-rich single-page marketing website for **Ferdows Wellness Lounge** (`SPA, Salon & Studio`) in F-8/1, Islamabad. Built with **Vite + React + TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, **Motion**, and **Three.js (`@react-three/fiber`)**.

See [`DESIGN.md`](./DESIGN.md) for the design tokens, contrast pairs, section plan, and motion architecture.

## Getting Started

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle to /dist
npm run preview  # Preview the production build locally
```

## How to Edit Content

All business configuration lives under `src/data/`:

### 1. Prices (`src/data/services.ts`)
Find the `PRICES` object at the top of `src/data/services.ts` and replace `'Rs. --'` with confirmed prices:

```ts
export const PRICES: Record<string, string> = {
  'massage-thai': 'Rs. 6,000', // example
  'women-whitening-facial': 'Rs. --',
  // ...
};
```

Durations are intentionally omitted until confirmed by the owner.

### 2. Hours, Phones, Address & Socials (`src/data/site.ts`)
Edit `SITE.hours`, `SITE.phones`, `SITE.whatsapp`, `SITE.email`, `SITE.address`, and `SITE.social` in `src/data/site.ts`.
> **Note:** `SITE.hours` includes a `TODO` comment to confirm whether closing time is **9:00 PM** or **10:00 PM** (the previous Wix site listed 10 PM in one place).

### 3. Seasonal Promo Banner (`src/data/promo.ts`)
Edit `CURRENT_PROMO` in `src/data/promo.ts`:
- `title`: Banner headline (currently `"Warm the Body. Balance the Soul."`).
- `detail`: Short date note shown beside the title.
- `startDate` / `endDate`: Inclusive `YYYY-MM-DD` dates. The banner **automatically hides itself** before `startDate` or after `endDate` based on the visitor's local date.

### 4. Photos & Logo (`public/images/` + `scripts/optimize-images.mjs`)
The current photos in `public/images/` (`spa-1.jpg` through `spa-4.jpg`) are **temporary placeholders** downloaded from the previous Wix website and should be replaced with the owner's own photography.

To replace them:
1. Replace `spa-1.jpg` – `spa-4.jpg` (or add new source files) in `public/images/`.
2. Update `SOURCES` in `scripts/optimize-images.mjs` if adding new filenames.
3. Run:
   ```bash
   node scripts/optimize-images.mjs
   ```
   This regenerates responsive `640w`, `1024w`, and `1440w` **AVIF** and **WebP** variants plus `logo-sm.webp` and favicons (`favicon-64.png`, `favicon-192.png`).
4. Update the `alt` text in `src/data/services.ts`, `src/components/Therapists.tsx`, and `src/components/Gallery.tsx` to describe the new photos accurately.

### 5. Copy & Future Urdu (RTL) Support (`src/data/copy.ts`)
All UI text is centralized in `src/data/copy.ts`, and layout spacing/borders use logical CSS properties (`ps-`, `pe-`, `ms-`, `me-`, `border-s`, `text-start`) so an Urdu (`dir="rtl"`, `Noto Nastaliq Urdu`) language toggle can be added cleanly later.

## Assumptions & Things Not Done
- **Temporary placeholder images:** Reused the 4 provided photos from the old Wix site (`spa-1`–`spa-4`) and the existing logo. The gallery reuses two cropped angles of `spa-3` and `spa-4` to reach 6 asymmetric frames without introducing stock photography of people. Replace with the owner's own photos before launch.
- **Closing time discrepancy:** Set daily hours to `11:00 AM - 9:00 PM` with a `TODO` comment in `src/data/site.ts` (the old site showed 10 PM in one place).
- **Unknown prices & durations:** All prices are kept as `Rs. --` in `src/data/services.ts`; durations were not invented.
- **No backend for bookings:** Submitting the booking form constructs a prefilled WhatsApp message and opens `https://wa.me/923264152222`, showing an on-page confirmation with a retry link.
- **Structured data:** Includes `DaySpa` (`LocalBusiness`) JSON-LD with address, phones, hours, and `sameAs` links, and intentionally omits `aggregateRating` markup.
- **Live Lighthouse audit:** Production build and multi-viewport browser checks are performed locally; run Lighthouse on the deployed HTTPS host for final 4G LCP/Performance scoring.
