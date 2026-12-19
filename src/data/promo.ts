export interface PromoConfig {
  id: string;
  title: string;
  detail: string;
  startDate: string; // YYYY-MM-DD (inclusive)
  endDate: string;   // YYYY-MM-DD (inclusive)
  ctaLabel: string;
  ctaHref: string;
}

export const CURRENT_PROMO: PromoConfig = {
  id: 'december-2026-winter-warmth',
  title: 'Warm the Body. Balance the Soul.',
  detail: 'Seasonal invitation · Valid 1–31 December 2026',
  startDate: '2026-12-01',
  endDate: '2026-12-31',
  ctaLabel: 'Enquire on WhatsApp',
  ctaHref:
    'https://wa.me/923264152222?text=Hello%20Ferdows%20Wellness%20Lounge%2C%20I%20would%20like%20to%20ask%20about%20the%20%22Warm%20the%20Body.%20Balance%20the%20Soul.%22%20December%20offer.',
};

/**
 * Checks if a promo is active on the given local date.
 * Automatically returns false before startDate or after endDate.
 */
export function isPromoActive(promo: PromoConfig, now: Date = new Date()): boolean {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const today = `${year}-${month}-${day}`;
  return today >= promo.startDate && today <= promo.endDate;
}
