# Snorkeling Lokal Amed

One website for a locally operated snorkeling, sailing and fishing business in Amed, East Bali.
English at `/`, French at `/fr/`.
Astro 5 + React islands + Tailwind CSS 4 + shadcn/Radix primitives.

## Languages

Every word on the page lives in `src/i18n`: `en.ts` (English, the default) and `fr.ts` (French).
Both files follow the `Dict` type in `src/i18n/types.ts`, so a missing or extra key is a TypeScript error.

- Add a language: copy `en.ts` to `xx.ts`, translate it, then register it in `src/i18n/index.ts` (`dict` and `langNames`) and add `src/pages/xx/index.astro` (same imports as `src/pages/fr/index.astro`).
- Components read the language from the URL (`langFromPath`), so a page and its sections never disagree.
- The switcher in the header maps every page to the same section in the other language and keeps the `#anchor` you were reading.

## Before publishing

Everything the site cannot invent lives in `src/lib/site.ts`:

- `site.whatsappNumber` — the business WhatsApp number in international format (country code, no `+`, no spaces): currently `6285738896378`. Every WhatsApp button on the page reads from it. `site.whatsappDisplay` is the same number shown as text in the booking section and footer (`+62 857-3889-6378`), so change both together.
- `waMessages` (inside `src/i18n/en.ts` and `fr.ts`) — the message that is pre-filled in WhatsApp for each booking button. Adjust the wording if you want a different tone.
- `routes`, `trips`, `gallery`, `faq`, `nav` (inside `src/i18n/*.ts`) — the copy and photo order for each section.
- The canonical URL and social preview come from `site` in `astro.config.mjs` (`https://snorkelinglokalamed.com`). Change it if the site is deployed on another domain.

Photos live in `src/assets/photos` (`p01.jpg` … `p18.jpg`) and are mapped to names in `src/lib/images.ts`.
The original `Darles pic` folder in the project root is not used by the build and can be deleted.

The logo comes from the delivered artwork and is pre-cropped into `public`: `logo.png` (header and footer badge),
`favicon.png` (96 px tab icon), `icon-192.png` / `icon-512.png` (installed app icons, listed in `site.webmanifest`)
and `apple-touch-icon.png` (180 px, opaque for iOS). Replace all of them together if the logo changes.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site
```

Deploy the `dist` folder to any static host (Netlify, Vercel, Cloudflare Pages, nginx).

## Layout

```
src/
  assets/photos/          photos from the source folder, optimized at build time
  components/ui/          shadcn/Radix base primitives (button)
  features/
    hero/                 opening scene and facts bar
    proof/                three-photo strip of statues, turtles, reef
    routes/               Option 1 and Option 2 cards
    includes/             what is on board
    trips/                sailing and fishing cards
    gallery/              masonry grid + Radix lightbox island
    about/                about section
    faq/                  accordion island
    booking/              availability and price band
    site/                 header, footer, mobile book bar, jukung mark
  layouts/BaseLayout.astro  head, metadata, JSON-LD, header/footer shell
  i18n/                   every word on the page: en.ts, fr.ts, types.ts
  lib/                    WhatsApp link, image map, gallery helper
  pages/index.astro       English page
  pages/fr/index.astro    French page
  pages/404.astro         not found page
  styles/global.css       design tokens and shared classes
```

## Deploy (Cloudflare)

The site is static, so Cloudflare only needs the built folder.

- `wrangler.jsonc` tells Wrangler to serve `./dist` as static assets, so the deploy command `npx wrangler deploy` works after `npm run build`.
- Cloudflare build settings: build command `npm run build`, deploy command `npx wrangler deploy`, root directory `/` (leave the output directory empty when the Worker reads `assets.directory` from the config file).
- If the project is on Cloudflare Pages instead of Workers: leave the deploy command empty and set the output directory to `dist`.
- Locally: `npm run deploy` builds and uploads. The Worker name is `snorkeling-lokal-amed`; attach the custom domain in the Cloudflare dashboard (Workers → the Worker → Settings → Domains & Routes).

## SEO

- `/robots.txt` and `/sitemap.xml` are generated at build time (`src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`) from `site` in `astro.config.mjs` and the languages in `src/i18n`.
- Page titles and descriptions live under `meta` in `src/i18n/*.ts`. Keep titles under about 60 characters and descriptions under about 160.
- Structured data (business, trips, FAQ) is built from the same copy in `src/lib/schema.ts`. Only add facts that are visible on the page.
- The 404 page is `noindex`; `wrangler.jsonc` makes Cloudflare serve it for unknown URLs.

## Notes

- The hero headline types through the phrases in `hero.phrases` (`src/i18n/en.ts` and `fr.ts`) and erases them again. `prefers-reduced-motion` keeps the first phrase static.

- Images are WebP with generated widths, lazily loaded below the fold.
- All motion is CSS and respects `prefers-reduced-motion`.
- The gallery lightbox is the only client island besides the FAQ accordion.
