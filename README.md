# Milan Soap Centre — website

Single-page business site (Vite + vanilla JS + CSS). No backend, no database, no tracking. Fonts (Fraunces + Inter) are self-hosted via `@fontsource-variable`.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run dev:phone      # same as dev, but reachable from a phone on the same Wi-Fi
npm run preview:phone  # production preview, reachable from a phone
```

## Update shop details

Edit **`src/config/business.js`** — the only place with business details.

| Field | Format | Notes |
|---|---|---|
| `phoneDisplay` / `phoneDial` | `"+91 98765 43210"` / `"+919876543210"` | Empty → no Call buttons |
| `whatsappNumber` | digits only, e.g. `"919876543210"` | Empty → no WhatsApp buttons |
| `address` | `street`, `area`, `city`, `region`, `postalCode`, `country` | Split so Google can read it |
| `landmark` | e.g. `"Near Canara Bank"` | Shown prominently in the hero and contact card |
| `hours` | `monday: ["10:00", "22:00"]`, `null` = closed | Drives the weekly table, the live "Open now / Closed" badge and Google data |
| `timeZone` | `"Asia/Kolkata"` | Used for the "Open now" badge |
| `openThroughLunch` | `true` / `false` | Shows "Open through lunch" |
| `nameLocal`, `owner`, `since` | text / year | Marathi name, owner shown in About, "Since 2000" and years of service |
| `rating`, `reviewCount` | `4.3`, `16` | Google rating shown in the hero; update now and then, or set `rating: null` to hide |
| `delivery` | `{ minOrder: 500, radiusKm: 5 }` | Home delivery terms |
| `brands` | list of names | Shown as plain text in the products section |
| `bulkCustomers`, `bulkProducts` | lists | Shown in the Bulk supply card |

`mapsUrl` is the owner's Google Maps link, used for every "Get directions" button. `mapLat`/`mapLng` position the embedded map.
LocalBusiness data (JSON-LD, including address, geo, phone and opening hours) is generated from these values.

## Design

- Tailwind CSS v4 is configured via `@tailwindcss/vite` (`vite.config.js`, `src/styles/tailwind.css`). Brand tokens are available as utilities such as `bg-forest-800`, `text-gold-400`, `bg-ivory`, `font-display` and `font-body`. Preflight is skipped because the site's own reset lives in `src/styles/main.css`.
- The existing component styles live in `src/styles/main.css`, `components.css` and `responsive.css`; colours and fonts are tokens at the top of `main.css` (forest green, ivory/sand neutrals, gold accent).
- Phones get a bottom action bar (Call · WhatsApp · Directions); desktop gets a floating WhatsApp button.

## Deploy to Vercel

`vercel.json` is included: Vercel runs `npm run build` and serves `dist/`, with an SPA rewrite to `/index.html`. Import the repo in Vercel (or run `npx vercel`) — no extra settings needed.

## Routing

This is a single page with in-page anchor links, so `react-router-dom` is not installed. The SPA rewrite in `vercel.json` is already in place, so if the site later moves to React with `react-router-dom`, deep links will work on refresh.

## Photos

`public/images/photos/` holds free stock photos from [Unsplash](https://unsplash.com/license) (free for commercial use, no attribution required). They were checked for readable brand names and downloaded as optimised WebP:

| File | Used for | Unsplash image |
|---|---|---|
| `hero-1100.webp`, `hero-700.webp` | Hero | `photo-1600857544200-b2f666a9a2ec` |
| `soaps.webp` | Bathing soaps | `photo-1636846528145-46195929433c` |
| `laundry.webp` | Laundry & detergents | `photo-1582735689369-4fe89db7114c` |
| `dishwashing.webp` | Dishwashing | `photo-1787784573490-0688cdc749b1` |
| `personal-care.webp` | Personal care | `photo-1772038786507-647371ac686b` |
| `cleaning.webp` | Household cleaning | `photo-1642505172378-a6f5e5b15580` |
| `essentials.webp` | Daily essentials | `photo-1631524254770-03abe3f42a0d` |
| `about.webp` | About | `photo-1607006344380-b6775a0824a7` |

(Full URL: `https://images.unsplash.com/<id>`.) To use the shop's own photos, replace a file with one of the same name and similar proportions.

## Still to supply

- **Real shop photos** (shop front, shelves, counter) would replace the stock images and build the most trust.
- **Social-share image** (1200×630 JPG/PNG) for `og:image`, so links shared on WhatsApp show a preview.
- Official logo, if one exists (the header uses a text wordmark with an "M" monogram).
- Brands stocked, if the owner wants them listed.

The old illustration files in `public/images/` are no longer used by the page.
