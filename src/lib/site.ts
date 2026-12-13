import { photos } from '@/lib/images';

/**
 * Everything that is the same in every language: how to reach the business.
 *
 * `whatsappNumber` is the international format used by wa.me links:
 * country code, no plus, no spaces (so it stays a valid wa.me path).
 * `whatsappDisplay` is the same number the way people read it.
 * The words on the page live in `src/i18n` (one file per language).
 */
export const site = {
  name: 'Snorkeling Lokal Amed',
  whatsappNumber: '6285738896378',
  whatsappDisplay: '+62 857-3889-6378',
} as const;

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export { photos };
