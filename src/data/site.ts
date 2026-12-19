export const SITE = {
  name: 'Ferdows Wellness Lounge',
  shortName: 'Ferdows',
  meaning: 'paradise',
  tagline: 'SPA, Salon & Studio',
  address: {
    street: 'Plot-7, Allah Wali Market, The World of Paradise, Street 33, F-8/1',
    city: 'Islamabad',
    postalCode: '44220',
    country: 'Pakistan',
    plusCode: 'P24P+JX',
    full: 'Plot-7, Allah Wali Market, The World of Paradise, Street 33, F-8/1, Islamabad 44220',
    mapsUrl: 'https://maps.google.com/?q=P24P%2BJX+Islamabad+Pakistan',
  },
  phones: [
    { display: '0326 4152222', href: 'tel:+923264152222' },
    { display: '0326 4152221', href: 'tel:+923264152221' },
  ],
  whatsapp: {
    number: '923264152222',
    url: 'https://wa.me/923264152222',
  },
  email: 'info@ferdowsspa.com',
  // TODO: Confirm closing time with the owner. The previous site lists 9:00 PM in most places and 10:00 PM in one place.
  hours: {
    display: 'Open daily, 11:00 AM - 9:00 PM',
    short: 'Open daily 11-9',
    days: 'Monday - Sunday',
    open: '11:00',
    close: '21:00',
  },
  social: [
    {
      label: 'Instagram',
      handle: '@ferdows.official',
      url: 'https://www.instagram.com/ferdows.official',
    },
    {
      label: 'Facebook',
      handle: 'ferdows.official.spa',
      url: 'https://www.facebook.com/ferdows.official.spa',
    },
    {
      label: 'X / Twitter',
      handle: '@Ferdowsinfo',
      url: 'https://twitter.com/Ferdowsinfo',
    },
  ],
  proof: {
    ratingChip: '4.6 on Google (446 reviews)',
    womenOwnedChip: 'Women-owned',
    hoursChip: 'Open daily 11-9',
  },
  copyrightYear: 2026,
} as const;
