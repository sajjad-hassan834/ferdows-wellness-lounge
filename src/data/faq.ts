export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'where',
    question: 'Where is Ferdows Wellness Lounge located?',
    answer:
      'You will find our F-8 spa at Plot-7, Allah Wali Market, The World of Paradise, Street 33, F-8/1, Islamabad 44220 (Plus code P24P+JX).',
  },
  {
    id: 'couple',
    question: 'Do you offer couple massage?',
    answer:
      'Yes. Couple massage is part of our massage menu alongside Thai, Balinese, Swedish, deep tissue, foot reflexology, shoulder, and hot oil head massage. Message us on WhatsApp to reserve a preferred slot.',
  },
  {
    id: 'thai',
    question: 'Do you offer Thai massage in Islamabad?',
    answer:
      'Yes, traditional Thai massage is available daily at our F-8/1 lounge, performed by foreign-certified therapists.',
  },
  {
    id: 'hours-booking',
    question: 'What are your hours and how do I book?',
    answer:
      'We are open daily from 11:00 AM to 9:00 PM. You can call 0326 4152222 or 0326 4152221, or send your chosen service, date, and preferred time slot (11:00–20:30) directly via WhatsApp using the form above.',
  },
];
