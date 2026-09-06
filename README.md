# Mariam Hamdoun — Static React Media Kit

A static React + TypeScript recreation of the supplied media kit, adapted responsively while keeping the same scrapbook / paper-folder visual language.

## Stack

- React 19
- TypeScript
- Vite 8
- i18next + react-i18next
- i18next browser language detection
- CSS only for layout, texture, animation and responsive behavior

## Run locally

> Vite 8 requires Node 20.19+ or Node 22.12+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The production output is generated in `dist/` and can be deployed to any static host.

## Languages

- French and English are stored in `src/locales/fr.json` and `src/locales/en.json`.
- First visit uses the browser language when it is French or English, otherwise French is the fallback.
- A manual `FR / EN` switch is included.
- The selected language is remembered in localStorage.

## Navigation

The right-side folder tabs scroll to:

- About
- Numbers
- Services
- Packages
- Contact

The active tab changes styling as the visitor scrolls. On mobile the same navigation becomes a fixed bottom tab bar.

## Media extracted from the PDF

The following image assets were extracted directly from the supplied media kit and are in `public/assets/`:

- `about-photo.png`
- `instagram-analytics.png`
- `tiktok-analytics.png`
- `youtube-analytics.png`
- `contact-photo.png`

The three analytics snapshots are clickable and open the corresponding social profile in a new tab.

## Updating analytics

Headline analytics values are centralized in:

`src/data/mediaKit.ts` → `analyticsMetrics`

The website intentionally displays the original visual analytics snapshots for the closest possible match to the supplied media kit. When the analytics change, replace the three `*-analytics.png` files with updated screenshots/collages and update `analyticsMetrics` at the same time.

## Updating photos

Replace either file while keeping the same filename to update it without touching React code:

- `public/assets/about-photo.png`
- `public/assets/contact-photo.png`

## Packages section

The packages section is now a single call-to-action button that opens a pre-filled email to Mariam. Its copy lives in the `packages` key of the locale JSON files (`ctaText`, `ctaButton`), and the mail address is set directly on the button's `mailto:` link in `src/App.tsx`.

## Links

Social URLs are centralized in `src/data/mediaKit.ts` → `socials`.
