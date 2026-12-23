import type { APIRoute } from 'astro';
import { content, homePath, languages } from '@/i18n';
import { galleryPhotos } from '@/lib/gallery-photos';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * One entry per language, each listing its translations (hreflang) and the
 * gallery photos for Google Images. A language added in `src/i18n` shows up here by itself.
 */
export const GET: APIRoute = async ({ site }) => {
  const absolute = (path: string) => escapeXml(new URL(path, site).href);

  const alternates = [
    ...languages.map((code) => ({ code: content(code).meta.htmlLang, path: homePath(code) })),
    { code: 'x-default', path: homePath('en') },
  ].map(
    ({ code, path }) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${absolute(path)}" />`,
  );

  const entries = await Promise.all(
    languages.map(async (code) => {
      const images = await galleryPhotos(content(code).gallery.items);
      return [
        '  <url>',
        `    <loc>${absolute(homePath(code))}</loc>`,
        ...alternates,
        ...images.map(
          (image) => `    <image:image><image:loc>${absolute(image.src)}</image:loc></image:image>`,
        ),
        '  </url>',
      ].join('\n');
    }),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
