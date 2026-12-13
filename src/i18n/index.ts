import en from '@/i18n/en';
import fr from '@/i18n/fr';
import type { Dict } from '@/i18n/types';

export type Lang = 'en' | 'fr';

export const languages: Lang[] = ['en', 'fr'];

export const dict: Record<Lang, Dict> = { en, fr };

/** Names shown in the language switcher, each written in its own language. */
export const langNames: Record<Lang, string> = { en: 'English', fr: 'Français' };

/** The site lives at `/` for English and `/fr/` for French. */
export const homePath = (lang: Lang) => (lang === 'fr' ? '/fr/' : '/');

/** Reads the language out of a URL path, so every component can stay prop-free. */
export const langFromPath = (pathname: string): Lang =>
  pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en';

/** The same page in the other language (only the home page and 404 exist). */
export const otherPath = (lang: Lang) => homePath(lang === 'en' ? 'fr' : 'en');

export const content = (lang: Lang): Dict => dict[lang];
