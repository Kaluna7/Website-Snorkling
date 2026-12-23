import type { PhotoKey } from '@/lib/images';

/** Copy shapes shared by every language, so a missing translation fails the build. */

export type NavItem = { label: string; href: string };

export type RouteCopy = {
  id: string;
  option: string;
  title: string;
  blurb: string;
  spots: string[];
  image: PhotoKey;
  imageAlt: string;
  highlights: string[];
};

export type TripCopy = {
  id: 'sailing' | 'fishing';
  kicker: string;
  title: string;
  copy: string;
  image: PhotoKey;
  imageAlt: string;
  cta: string;
};

export type GalleryCopy = { image: PhotoKey; alt: string };

export type FaqCopy = { q: string; a: string };

export type MomentCopy = { image: PhotoKey; alt: string; label: string; size: string };

export type Dict = {
  meta: {
    /** BCP 47 tag for `<html lang>`. */
    htmlLang: string;
    /** Open Graph locale, e.g. en_US. */
    ogLocale: string;
    title: string;
    description: string;
    socialAlt: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  ui: {
    skip: string;
    homeLabel: string;
    place: string;
    sectionsLabel: string;
    openMenu: string;
    closeMenu: string;
    menuBlurb: string;
    bookWhatsapp: string;
    whatsapp: string;
    language: string;
    closeGallery: string;
    previousPhoto: string;
    nextPhoto: string;
    openPhoto: (alt: string) => string;
    /** Placeholders: {n} and {total}. */
    photoCounter: string;
  };
  nav: NavItem[];
  wa: {
    general: string;
    sailing: string;
    fishing: string;
    route: (option: string, spots: string) => string;
  };
  hero: {
    kicker: string;
    titleLead: string;
    phrases: string[];
    copy: string;
    ctaBook: string;
    ctaRoutes: string;
    caption: string;
    imageAlt: string;
    sideImageAlt: string;
    facts: string[];
  };
  proof: { lead: string; copy: string; moments: MomentCopy[] };
  routes: {
    kicker: string;
    titleLead: string;
    titleTail: string;
    copy: string;
    option: (n: string) => string;
    cta: string;
    items: RouteCopy[];
  };
  includes: { kicker: string; title: string; copy: string; note: string; items: string[] };
  trips: { kicker: string; titleLead: string; titleTail: string; copy: string; items: TripCopy[] };
  gallery: { kicker: string; title: string; copy: string; items: GalleryCopy[] };
  about: {
    kicker: string;
    titleLead: string;
    titleTail: string;
    copy: string;
    punchLead: string;
    punchTail: string;
    cta: string;
    photoAlt: string;
    polaroidAlt: string;
  };
  faq: { kicker: string; titleLead: string; titleTail: string; copy: string; cta: string; items: FaqCopy[] };
  booking: {
    kicker: string;
    titleLead: string;
    titleTail: string;
    copy: string;
    cta: string;
    compare: string;
    orMessage: string;
  };
  footer: {
    blurb: string;
    tripsTitle: string;
    infoTitle: string;
    routeLabel: (option: string, spot: string) => string;
    sailing: string;
    fishing: string;
    note: string;
    rights: (year: number) => string;
    punch: string;
  };
  notFound: { kicker: string; titleLead: string; titleTail: string; copy: string; home: string; ask: string };
};
