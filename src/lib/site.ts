import { photos, type PhotoKey } from '@/lib/images';

/**
 * `whatsappNumber` is the international format used by wa.me links:
 * country code, no plus, no spaces (so it stays a valid wa.me path).
 * `whatsappDisplay` is the same number the way people read it.
 */
export const site = {
  name: 'Snorkeling Lokal Amed',
  tagline: 'Discover Amed’s underwater beauty',
  place: 'Amed · East Bali',
  whatsappNumber: '6285738896378',
  whatsappDisplay: '+62 857-3889-6378',
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const waMessages = {
  general:
    'Hi Snorkeling Lokal Amed, I found your website and would like to know the availability and price for a trip.',
  route: (option: string, spots: string) =>
    `Hi Snorkeling Lokal Amed, I would like to book the private snorkeling trip — Option ${option} (${spots}). Could you tell me the availability and price?`,
  sailing:
    'Hi Snorkeling Lokal Amed, I would like to book the sailing trip. Could you tell me the availability and price?',
  fishing:
    'Hi Snorkeling Lokal Amed, I would like to book the fishing trip. Could you tell me the availability and price?',
} as const;

export const nav = [
  { label: 'Routes', href: '#routes' },
  { label: 'Trips', href: '#trips' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Questions', href: '#questions' },
] as const;

export type SnorkelRoute = {
  id: string;
  option: string;
  title: string;
  blurb: string;
  spots: string[];
  image: PhotoKey;
  imageAlt: string;
  highlights: string[];
};

export const routes: SnorkelRoute[] = [
  {
    id: 'temple',
    option: '1',
    title: 'Underwater Temple, Turtle Point & Coral Reef',
    blurb:
      'Explore three beautiful snorkeling spots featuring underwater statues, sea turtles, and colorful coral reefs.',
    spots: ['Underwater Temple', 'Turtle Point', 'Coral Reef'],
    image: 'temple',
    imageAlt: 'The underwater temple statues of Amed seen through clear blue water',
    highlights: ['Underwater statues', 'Sea turtles', 'Coral reef'],
  },
  {
    id: 'shipwreck',
    option: '2',
    title: 'Japanese Shipwreck, Leon Coral Garden & Lipah Coral Reef',
    blurb:
      'Discover Amed’s underwater shipwreck, vibrant coral gardens, and beautiful marine life.',
    spots: ['Japanese Shipwreck', 'Leon Coral Garden', 'Lipah Coral Reef'],
    image: 'softCoral',
    imageAlt: 'Orange soft coral and reef fish on a coral bommie in Amed',
    highlights: ['Shipwreck', 'Coral gardens', 'Marine life'],
  },
];

export type Trip = {
  id: string;
  kicker: string;
  title: string;
  copy: string;
  image: PhotoKey;
  imageAlt: string;
  message: string;
  cta: string;
};

export const trips: Trip[] = [
  {
    id: 'sailing',
    kicker: 'Sailing trip',
    title: 'Experience Amed from the ocean',
    copy:
      'Enjoy Amed’s beautiful coastline, ocean breeze, and stunning views aboard a traditional local jukung boat.',
    image: 'sunsetJukung',
    imageAlt: 'Traditional jukung boats on the water at Amed with Mount Agung behind',
    message: waMessages.sailing,
    cta: 'Book the sailing trip',
  },
  {
    id: 'fishing',
    kicker: 'Fishing trip',
    title: 'A local fishing experience',
    copy:
      'Join our local team for a traditional fishing experience in the beautiful waters of Amed, Bali.',
    image: 'catchSmall',
    imageAlt: 'A guest holding a freshly caught tuna beside the jukung boat in Amed',
    message: waMessages.fishing,
    cta: 'Book the fishing trip',
  },
];

export type GalleryItem = { image: PhotoKey; alt: string };

export const gallery: GalleryItem[] = [
  {
    image: 'turtleSwim',
    alt: 'A snorkeler swimming above a green sea turtle in Amed',
  },
  {
    image: 'reefTop',
    alt: 'Sunlit coral reef covered in fish in the shallows of Amed',
  },
  {
    image: 'pinkCoral',
    alt: 'Pink soft coral beside a snorkeler in blue water',
  },
  {
    image: 'fishCrowd',
    alt: 'A snorkeler surrounded by butterflyfish over a coral reef',
  },
  {
    image: 'temple',
    alt: 'Underwater temple statues on the sandy bottom',
  },
  {
    image: 'reefWall',
    alt: 'A coral wall seen from below with fish in the blue water',
  },
  {
    image: 'fishStorm',
    alt: 'A huge school of fish moving over the reef',
  },
  {
    image: 'coralGarden',
    alt: 'A coral garden rising from the sea floor',
  },
  {
    image: 'turtleClose',
    alt: 'A sea turtle close to the camera with a snorkeler above',
  },
  {
    image: 'beachGroup',
    alt: 'Guests in life jackets on the beach at Amed before departure',
  },
  {
    image: 'boatGroup',
    alt: 'Guests smiling aboard a jukung boat on the water',
  },
  {
    image: 'sunsetJukung',
    alt: 'Jukung boats at sunset with Mount Agung in the distance',
  },
];

export const faq = [
  {
    q: 'Which route should I choose?',
    a: 'Option 1 combines the underwater statues of the temple with Turtle Point and a coral reef. Option 2 takes you to the Japanese shipwreck, Leon Coral Garden and Lipah reef. If you are not sure, tell us on WhatsApp what you would most like to see and we will suggest the route that fits your day.',
  },
  {
    q: 'What is included in the trip?',
    a: 'A private traditional jukung boat, a local snorkeling guide, complete snorkeling equipment, photo and video documentation, and mineral water.',
  },
  {
    q: 'Do the snorkeling spots ever change?',
    a: 'Yes. Snorkeling spots may vary depending on sea conditions. Your local guide chooses the calmest and clearest water on the day so the trip stays comfortable and safe.',
  },
  {
    q: 'How do I check availability and prices?',
    a: 'Send us a WhatsApp message with your preferred date and the number of people in your group. We reply with availability and the price for your trip.',
  },
] as const;

export { photos };
