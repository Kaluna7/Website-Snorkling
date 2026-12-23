import { content, homePath } from '@/i18n';
import type { Lang } from '@/i18n';
import { site } from '@/lib/site';

/**
 * Structured data for the home page in one language. Only facts that are also
 * visible on the page belong here: no invented prices, ratings or opening hours.
 */
export function homeSchema(lang: Lang, origin: URL, imageUrl: string) {
  const c = content(lang);
  const root = new URL('/', origin).href;
  const page = new URL(homePath(lang), origin).href;
  const businessId = `${root}#business`;
  const websiteId = `${root}#website`;

  const service = (anchor: string, name: string, description: string, serviceType: string) => ({
    '@type': 'Service',
    '@id': `${page}#${anchor}`,
    name,
    description,
    serviceType,
    url: `${page}#${anchor}`,
    provider: { '@id': businessId },
    areaServed: { '@type': 'Place', name: 'Amed, Bali, Indonesia' },
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: site.name,
        description: c.about.copy,
        url: root,
        logo: new URL('/icon-512.png', origin).href,
        image: imageUrl,
        telephone: `+${site.whatsappNumber}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Amed',
          addressRegion: 'Bali',
          addressCountry: 'ID',
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: root,
        name: site.name,
        inLanguage: ['en', 'fr'],
        publisher: { '@id': businessId },
      },
      {
        '@type': 'WebPage',
        '@id': `${page}#webpage`,
        url: page,
        name: c.meta.title,
        description: c.meta.description,
        inLanguage: c.meta.htmlLang,
        isPartOf: { '@id': websiteId },
        about: { '@id': businessId },
        primaryImageOfPage: imageUrl,
      },
      ...c.routes.items.map((route) =>
        service(`route-${route.id}`, route.title, route.blurb, c.routes.kicker),
      ),
      ...c.trips.items.map((trip) => service(`trip-${trip.id}`, trip.title, trip.copy, trip.kicker)),
      {
        '@type': 'FAQPage',
        '@id': `${page}#questions`,
        inLanguage: c.meta.htmlLang,
        mainEntity: c.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}
