export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  sourceLabel: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'adil',
    quote: 'One of the best wellness centers in Islamabad',
    author: 'Muhammad Adil Inam',
    sourceLabel: 'Google review',
  },
  {
    id: 'eman',
    quote: 'professionalism, care, and attention to detail',
    author: 'Eman Sajjad',
    sourceLabel: 'Google review',
  },
];
