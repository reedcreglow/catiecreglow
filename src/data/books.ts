import type { ImageMetadata } from 'astro';
import christmasCover from '../assets/my-christmas-up-in-flames.jpg';

export interface Book {
  title: string;
  meta: string;
  blurb: string;
  tropes: string[];
  buyLabel: string;
  buyUrl: string;
  /** Import a cover from src/assets, e.g. `import cover from '../assets/christmas.jpg'` */
  cover?: ImageMetadata;
}

export const nowReading: Book = {
  title: 'My Christmas Up in Flames',
  meta: 'Steamy Christmas rom-com · Kindle ebook · Heat\u00a03\u00a0of\u00a05',
  blurb:
    'She’s spent years being the perfect girl. He has no time for love. One bookstore, one holiday rush, and a five-alarm blaze neither saw coming.',
  tropes: ['Brother’s best friend', 'Forced proximity', 'Small-town Christmas'],
  buyLabel: 'Read it on Kindle',
  buyUrl: 'https://www.amazon.com/dp/B0DPJMVGSV',
  cover: christmasCover,
};

export const series = {
  name: 'The Westridge College Series',
  shortName: 'Westridge',
  heading: ['Four books. One team.', 'Coming 2027.'],
  hook: 'Every groupie on campus wants a Wolf. Four of them are about to find out what it means to be caught.',
  note: 'All four arrive together, so you can read straight through.',
  // Wax-seal tilt per book, so the four don't look stamped by a machine.
  books: [
    { number: 1, tilt: -8 },
    { number: 2, tilt: 5 },
    { number: 3, tilt: -3 },
    { number: 4, tilt: 10 },
  ],
};
