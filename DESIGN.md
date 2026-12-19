# DESIGN.md — Ferdows Wellness Lounge

## 1. Concept & Mood
A calm, quiet, private-garden aesthetic inspired by the meaning of *Ferdows* ("paradise"). The experience trades clutter and promotional noise for generous whitespace, unhurried typography, a light Celadon Mist canvas anchored by deep Jade Deep sections, and a single sculptural 3D lotus that unfolds as you scroll.

- **Language & direction:** English-first, structured with i18n-ready string tables (`src/data/copy.ts`) and logical CSS properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`) so an Urdu RTL mode (`Noto Nastaliq Urdu`) can be added without refactoring layouts.
- **Voice & typography rules:** Sentence case throughout. No all-caps eyebrow labels above every heading. No mid-headline single-word color accents. Line lengths capped below 70 characters (`max-w-[65ch]`).

## 2. Design Tokens

### Color Palette (`:root` CSS Variables)
| Token | Hex | Role |
|---|---|---|
| `--color-jade-deep` | `#0F2F2B` | Primary dark surface (hero, scroll story, footer, dark bands) |
| `--color-celadon-mist` | `#E6EEE9` | Primary light surface (page canvas, alternating quiet bands) |
| `--color-lotus-blush` | `#EFC9C3` | Lotus petals, soft organic accents, warm surface highlights |
| `--color-brass` | `#B68A4C` | Primary CTA buttons, lotus core, hairline accents, subtle icons |
| `--color-ink` | `#17211F` | Primary body text on light surfaces; button text on Brass CTAs |
| `--color-muted` | `#5B6B66` | Secondary copy, captions, metadata on light surfaces |
| `--color-surface-light` | `#F4F7F5` | Subtle elevated card/form surface inside Celadon Mist |
| `--color-border-light` | `#CBD7D0` | Soft hairlines on light surfaces |
| `--color-border-dark` | `rgba(230, 238, 233, 0.16)` | Soft hairlines on Jade Deep surfaces |

### Verified Contrast Pairs (WCAG 4.5:1 Target)
| Foreground | Background | Ratio (approx.) | Usage |
|---|---|---|---|
| Ink `#17211F` | Celadon Mist `#E6EEE9` | ~13.8:1 | Body copy & headings on light |
| Muted `#5B6B66` | Celadon Mist `#E6EEE9` | ~4.7:1 | Captions, hints, secondary copy |
| Muted `#5B6B66` | Surface Light `#F4F7F5` | ~5.3:1 | Form labels, secondary text |
| Celadon Mist `#E6EEE9` | Jade Deep `#0F2F2B` | ~11.9:1 | Body copy & headings on dark |
| Lotus Blush `#EFC9C3` | Jade Deep `#0F2F2B` | ~9.3:1 | Secondary text & subtle labels on dark |
| Ink `#17211F` | Brass `#B68A4C` | ~5.0:1 | Primary CTA button text |
| Brass `#B68A4C` | Jade Deep `#0F2F2B` | ~4.3:1 | UI icons, borders, decorative accents (never small body text) |

### Typography
- **Display:** `Cormorant Garamond` (weights 500, 600) — airy, calm headlines with tight-to-normal tracking (`-0.015em`).
- **Body & UI:** `Raleway` (weights 400, 500) — clean, open body copy and buttons.
- **Scale:** Fluid `clamp()` sizes so headings breathe cleanly from 360px to 1440px with zero clipping.

### Shapes & Radii
- Imagery: soft organic mixed radii (e.g., `rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-[1.25rem] rounded-bl-[1.25rem]` or arch tops) — no uniform SaaS card grids.
- Buttons & controls: small, tactile radii (`rounded-full` or `rounded-lg`), minimum `48px` touch target on mobile.
- Surfaces: flat tonal shifts and hairline borders — no gradient washes, no heavy drop shadows, no emojis as icons (inline SVG / `lucide-react` only).

## 3. Section Architecture (Single Page + Anchors)
1. **Promo Banner (conditional):** Slim dismissible top strip for *"Warm the Body. Balance the Soul."* (1–31 December 2026), driven by `src/data/promo.ts`. Automatically hides after `endDate`.
2. **Sticky Header (`<header>`):** Brand logo + wordmark, anchors (`Services`, `Men`, `Women`, `About`, `Visit`), direct phone link, and primary `Book` button (48px target on mobile menu).
3. **Hero (`#top`, Jade Deep):** 3D low-poly lotus (lazy-loaded after first paint with SVG lotus poster fallback), subtle steam/mist wisps, line-by-line headline mask reveal (*"A quiet corner of paradise in F-8."*), proof chips (`4.6 on Google (446 reviews)`, `Women-owned`, `Open daily 11-9`), and CTAs (`Book on WhatsApp`, `See treatments`).
4. **Scroll Story (`#story`, Jade Deep):** Pinned, ScrollTrigger-scrubbed 4-stage unfolding of the lotus (0% closed bud → 33% opening petals + services intro → 66% full bloom + slow ripple rings → 100% centered above Book button). Copy cross-fades cleanly at each stage.
5. **Services Horizontal Showcase (`#services`, `#women`, `#men`, Celadon Mist):** Horizontally pinned scroll of treatment panels (`Massage`, `Women & Beauty`, `Men`). Each panel features a slow-parallax photograph (image only, 5–12% shift) and clean tabular pricing driven by `src/data/services.ts` (`Rs. --` placeholders until owner updates).
6. **How Booking Works (`#process`, Surface Light):** 4 quiet, sequential steps: Message us → Choose service and time → Visit Allah Wali Market in F-8 → Switch off.
7. **Therapists / About (`#about`, Jade Deep):** Concise editorial block highlighting foreign-certified therapists and women-owned hospitality (no invented names or nationalities).
8. **Reviews (`#reviews`, Celadon Mist):** Accessible carousel featuring real Google reviews (*Muhammad Adil Inam*, *Eman Sajjad*), labeled `Google review`, with Previous, Next, and Pause controls, keyboard navigation, and hover/focus pause.
9. **Gallery (`#gallery`, Surface Light):** Asymmetric 7-photo editorial mosaic using local optimized assets (AVIF/WebP with `srcset`) and slow scroll reveals. Note: existing placeholder photos must be replaced with the owner's own photography.
10. **Booking Form (`#book`, Celadon Mist):** Client-side form (name, phone, service selector, date, time slots `11:00–20:30`, message). Submits by opening WhatsApp (`wa.me/923264152222`) with prefilled details and displaying a clear confirmation state.
11. **FAQ (`#faq`, Surface Light):** Compact accordion addressing practical SEO questions naturally (*"Where is Ferdows?"*, *"Do you offer couple massage?"*, *"What massage therapies are available in Islamabad?"*, *"Do I need to book ahead?"*).
12. **Visit (`#visit`, Jade Deep):** Full address (Plot-7, Allah Wali Market, The World of Paradise, Street 33, F-8/1, Islamabad 44220, Plus code `P24P+JX`), daily hours (`11:00 AM - 9:00 PM` with TODO comment to verify 10 PM discrepancy), both phones, email, Google Maps link, and social links.
13. **Footer (`<footer>`, Jade Deep):** Copyright 2026, clean `Terms` and `Privacy` modal/dialog links, and zero e-commerce/shop clutter.
14. **Mobile Sticky Bottom Bar (`md:hidden`):** Two 48px+ thumb-friendly buttons: `Call` and `WhatsApp`.

## 4. Signature Motion System
1. **Hero 3D Lotus:** Built procedurally in Three.js (`@react-three/fiber`) from layered curved petal geometries—Lotus Blush petals, faint Brass core, soft rim lighting on Jade Deep. Gentle idle float and subtle pointer lean. `dpr` capped at `1.5`. Lazy-loaded after first paint; static SVG lotus poster displayed immediately and under `prefers-reduced-motion`.
2. **Pinned Scroll Story:** GSAP + ScrollTrigger scrubs the lotus bloom progress (0 → 1), ripple rings, and stage text transitions across 4 chapters.
3. **Hero Headline Reveal:** Line-by-line mask reveal (`750ms`, `power3.out`), runs once on mount.
4. **Horizontal Services Track:** GSAP ScrollTrigger pins and translates treatment panels horizontally on desktop (`>= 1024px`) with subtle 5–12% image-only parallax inside each clipped photo frame. On narrow screens, cleanly stacks vertically for effortless scrolling.
5. **Ambient Mist Wisps:** Gentle drifting canvas/CSS wisps in the hero (max 12 particles on mobile, paused when off-screen or under reduced motion).
6. **Reviews Carousel:** Smooth cross-fade with prev/next/pause buttons, arrow-key navigation, auto-advance paused on hover/focus/reduced motion.
7. **Magnetic Book Button:** Subtle cursor-following magnetic pull on desktop only for the primary header/hero/story Book button. All other interactive elements use calm `200–300ms` eases.
8. **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables pinning, parallax, particles, 3D animation, and carousel autoplay; renders final resting states immediately.

## 5. SEO, Accessibility & Performance
- **Structured data:** `DaySpa` (`LocalBusiness`) JSON-LD with address, geo/plus code note, both phone numbers, email, daily hours, and `sameAs` social URLs. No `aggregateRating` markup.
- **Meta & assets:** Unique `<title>`, description, Open Graph tags, favicon derived from the logo.
- **Images:** Downloaded locally to `public/images/`, converted to WebP/AVIF where possible with responsive `srcset`, explicit `width`/`height`, descriptive `alt` text, and lazy loading below the fold.
- **Accessibility:** Skip-to-content link, semantic landmarks, single `<h1>`, visible focus rings, `aria-live` announcements for carousel and booking confirmation, keyboard-friendly FAQ and dialogs.
