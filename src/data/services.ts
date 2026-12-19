export type ServiceCategoryId = 'massage' | 'women' | 'men';

export interface ServiceItem {
  id: string;
  name: string;
  price: string; // Kept as "Rs. --" until confirmed by the owner
}

export interface ServiceGroup {
  id: ServiceCategoryId;
  anchorId: string;
  title: string;
  summary: string;
  image: {
    baseName: string; // e.g., "spa-4" maps to /images/spa-4-640.webp etc.
    alt: string;
    width: number;
    height: number;
  };
  items: ServiceItem[];
}

/**
 * PRICES CONFIG
 * Replace "Rs. --" values below with confirmed salon pricing.
 * Do not add unconfirmed durations here.
 */
export const PRICES: Record<string, string> = {
  // Massage therapies
  'massage-thai': 'Rs. --',
  'massage-balinese': 'Rs. --',
  'massage-swedish': 'Rs. --',
  'massage-deep-tissue': 'Rs. --',
  'massage-foot-reflexology': 'Rs. --',
  'massage-shoulder': 'Rs. --',
  'massage-hot-oil-head': 'Rs. --',
  'massage-couple': 'Rs. --',

  // Women & Beauty
  'women-whitening-mani-pedi': 'Rs. --',
  'women-whitening-facial': 'Rs. --',
  'women-janssen-whitening-facial': 'Rs. --',
  'women-eyebrows': 'Rs. --',
  'women-upper-lip': 'Rs. --',
  'women-wash-blow-dry': 'Rs. --',

  // Men's grooming
  'men-hair-cutting': 'Rs. --',
  'men-beard-cutting': 'Rs. --',
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'massage',
    anchorId: 'services',
    title: 'Massage',
    summary:
      'Unhurried bodywork in warm, quiet rooms at our F-8 spa, from traditional Thai massage in Islamabad to restorative couple sessions.',
    image: {
      baseName: 'spa-4',
      alt: 'Quiet massage room with rolled white towels, warm wall sconce, and amber bottles on a recessed shelf',
      width: 1200,
      height: 1200,
    },
    items: [
      { id: 'massage-thai', name: 'Thai massage', price: PRICES['massage-thai'] },
      { id: 'massage-balinese', name: 'Balinese massage', price: PRICES['massage-balinese'] },
      { id: 'massage-swedish', name: 'Swedish massage', price: PRICES['massage-swedish'] },
      { id: 'massage-deep-tissue', name: 'Deep tissue massage', price: PRICES['massage-deep-tissue'] },
      {
        id: 'massage-foot-reflexology',
        name: 'Foot reflexology',
        price: PRICES['massage-foot-reflexology'],
      },
      { id: 'massage-shoulder', name: 'Shoulder massage', price: PRICES['massage-shoulder'] },
      {
        id: 'massage-hot-oil-head',
        name: 'Hot oil head massage',
        price: PRICES['massage-hot-oil-head'],
      },
      { id: 'massage-couple', name: 'Couple massage', price: PRICES['massage-couple'] },
    ],
  },
  {
    id: 'women',
    anchorId: 'women',
    title: 'Beauty',
    summary:
      'Gentle skin, hand, foot, and hair care performed in a calm, women-owned setting focused on clean tools and quiet comfort.',
    image: {
      baseName: 'spa-2',
      alt: 'Pedicure and manicure lounge inside Ferdows featuring cushioned neutral armchairs and foot basins',
      width: 1200,
      height: 900,
    },
    items: [
      {
        id: 'women-whitening-mani-pedi',
        name: 'Whitening mani-pedi',
        price: PRICES['women-whitening-mani-pedi'],
      },
      {
        id: 'women-whitening-facial',
        name: 'Whitening facial',
        price: PRICES['women-whitening-facial'],
      },
      {
        id: 'women-janssen-whitening-facial',
        name: 'Janssen whitening facial',
        price: PRICES['women-janssen-whitening-facial'],
      },
      { id: 'women-eyebrows', name: 'Eyebrows', price: PRICES['women-eyebrows'] },
      { id: 'women-upper-lip', name: 'Upper lip', price: PRICES['women-upper-lip'] },
      {
        id: 'women-wash-blow-dry',
        name: 'Wash & blow-dry',
        price: PRICES['women-wash-blow-dry'],
      },
    ],
  },
  {
    id: 'men',
    anchorId: 'men',
    title: 'Men',
    summary:
      'Clean, attentive grooming tailored with the same unhurried pace as the rest of the lounge, right in Allah Wali Market.',
    image: {
      baseName: 'spa-1',
      alt: 'Exterior facade of Ferdows Wellness Lounge in F-8/1 Islamabad with bronze geometric lattice and greenery',
      width: 1200,
      height: 1050,
    },
    items: [
      { id: 'men-hair-cutting', name: 'Hair cutting', price: PRICES['men-hair-cutting'] },
      { id: 'men-beard-cutting', name: 'Beard cutting', price: PRICES['men-beard-cutting'] },
    ],
  },
];

export const ALL_SERVICE_OPTIONS = SERVICE_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    value: `${group.title} — ${item.name}`,
    label: `${item.name} (${group.title})`,
  }))
);

export const TIME_SLOTS = [
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
] as const;
