/**
 * Centralized English copy (i18n-ready).
 * A future Urdu (RTL, Noto Nastaliq Urdu) locale can mirror this structure.
 */
export const COPY = {
  skipToContent: 'Skip to main content',
  nav: {
    services: 'Services',
    men: 'Men',
    women: 'Women',
    about: 'About',
    visit: 'Visit',
    book: 'Book',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    headlineLines: ['A quiet corner', 'of paradise in F-8.'],
    subcopy:
      'Ferdows — meaning paradise — is a calm, women-owned spa in Islamabad designed for unhurried rest, attentive bodywork, and quiet salon care.',
    ctaPrimary: 'Book on WhatsApp',
    ctaSecondary: 'See treatments',
  },
  story: {
    stages: [
      {
        label: 'Arrival',
        title: 'Leave the pace of the city at the door.',
        body: 'Step into Allah Wali Market and settle into muted light, warm linen, and a quieter rhythm.',
      },
      {
        label: 'Treatments',
        title: 'Bodywork and beauty, kept unhurried.',
        body: 'From Thai and Balinese massage to Janssen whitening facials and attentive men’s grooming, each visit centers on comfort.',
      },
      {
        label: 'Stillness',
        title: 'Room to breathe, inside and out.',
        body: 'Foreign-certified therapists work with measured care so tension eases gradually rather than all at once.',
      },
      {
        label: 'Your visit',
        title: 'Reserve a quiet hour for yourself.',
        body: 'Choose a service and preferred time between 11:00 AM and 8:30 PM. We confirm every appointment personally on WhatsApp.',
      },
    ],
    bookCta: 'Book your visit',
  },
  servicesSection: {
    title: 'Treatments',
    intro:
      'Pricing is being updated directly by the lounge. Message us on WhatsApp for current rates and availability.',
    priceNote: 'Prices shown as Rs. -- pending owner confirmation.',
    bookService: 'Book this treatment',
  },
  steps: {
    title: 'How booking works',
    items: [
      {
        number: '01',
        title: 'Message us',
        body: 'Reach out on WhatsApp or call 0326 4152222 whenever you are ready to plan a visit.',
      },
      {
        number: '02',
        title: 'Choose service and time',
        body: 'Pick your treatment and a slot between 11:00 and 20:30, daily.',
      },
      {
        number: '03',
        title: 'Visit Allah Wali Market in F-8',
        body: 'Find us at Plot-7, The World of Paradise, Street 33, F-8/1, Islamabad.',
      },
      {
        number: '04',
        title: 'Switch off',
        body: 'Settle into a quiet room and let our therapists take it from there.',
      },
    ],
  },
  therapists: {
    title: 'Guided by foreign-certified therapists',
    body: 'Ferdows Wellness Lounge is women-owned and led by a team of foreign-certified therapists who bring steady technique, warmth, and discretion to every session.',
    points: [
      'Calm, private treatment rooms in F-8/1',
      'Foreign-certified bodywork training',
      'Attentive, unhurried hospitality',
    ],
  },
  reviews: {
    title: 'Kind words from our guests',
    subtitle: '4.6 rating across 446 Google reviews.',
    prev: 'Previous review',
    next: 'Next review',
    pause: 'Pause automatic rotation',
    play: 'Resume automatic rotation',
  },
  gallery: {
    title: 'Inside the lounge',
    note: 'Temporary placeholder images from the previous website — to be replaced with the owner’s own photography.',
  },
  booking: {
    title: 'Request an appointment',
    intro:
      'Fill in your details below. Submitting opens WhatsApp with your request prefilled so our front desk can confirm your slot directly.',
    nameLabel: 'Full name',
    namePlaceholder: 'Your name',
    phoneLabel: 'Phone number',
    phonePlaceholder: '03XX XXXXXXX',
    serviceLabel: 'Service',
    dateLabel: 'Preferred date',
    timeLabel: 'Preferred time',
    messageLabel: 'Note (optional)',
    messagePlaceholder: 'Any preference or question for our team',
    submit: 'Continue to WhatsApp',
    confirmationTitle: 'WhatsApp request prepared',
    confirmationBody:
      'We opened WhatsApp with your appointment details. If a new tab did not open, use the direct link below.',
    openWhatsAppAgain: 'Open WhatsApp again',
  },
  faq: {
    title: 'Questions before you visit',
  },
  visit: {
    title: 'Visit us in F-8',
    addressLabel: 'Address',
    hoursLabel: 'Hours',
    phonesLabel: 'Phone',
    emailLabel: 'Email',
    followLabel: 'Social',
    mapsCta: 'Open in Google Maps',
  },
  footer: {
    rights: 'Ferdows Wellness Lounge. All rights reserved.',
    terms: 'Terms',
    privacy: 'Privacy',
    close: 'Close',
  },
  mobileBar: {
    call: 'Call',
    whatsapp: 'WhatsApp',
  },
} as const;
