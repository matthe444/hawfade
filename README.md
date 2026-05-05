# Hawk & Fade Barbershop — Website

Production website for **Hawk & Fade Barbershop**, a 4-location premium men's grooming brand serving Charlotte, Kernersville, Durham, and Greenville. Built for fast loads, high local-SEO rankings, and frictionless online booking.

- **Live site:** https://www.hawkfade.com
- **Stack:** Astro 4 (static), Tailwind CSS 3, self-hosted fonts, Netlify hosting
- **Hosting:** Netlify (Git-deployed, automatic builds on `main`)
- **Booking:** Mangomint (Charlotte / Durham / Greenville) and Waitwhile (Kernersville)

---

## 1. Setup (local development)

```bash
# 1. Install dependencies
npm install

# 2. Download all source images (one-time, idempotent — skips existing files)
npm run fetch-images

# 3. Start dev server
npm run dev
# → http://localhost:4321
```

Production build:

```bash
npm run build       # downloads images then builds (full)
npm run build:no-images   # skips image download (CI)
npm run preview     # serve dist/ locally
```

---

## 2. Project structure

```
hawk-fade/
├── public/
│   ├── fonts/          ← self-hosted .woff2 files (see "Fonts" below)
│   ├── images/         ← populated by scripts/download-images.mjs
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   └── download-images.mjs    ← idempotent image fetcher
├── src/
│   ├── components/     ← Nav, Footer, Hero, ServiceCard, ReviewCard, LocationCard,
│   │                       BookingCTA, MobileBookingBar, LocationPageBody, Icon, Breadcrumbs
│   ├── data/           ← TypeScript data: locations, services, reviews, team, nav, faqs, schema
│   ├── layouts/
│   │   └── BaseLayout.astro    ← head, fonts, JSON-LD, GA placeholder
│   ├── pages/
│   │   ├── index.astro
│   │   ├── services.astro
│   │   ├── charlotte.astro · kernersville.astro · durham.astro · greenville.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   └── blog/
│   │       ├── index.astro
│   │       ├── best-barber-charlotte-nc.astro
│   │       └── mens-grooming-guide-fade.astro
│   └── styles/
│       └── global.css   ← Tailwind layers, font-face, components, base
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml
├── tsconfig.json
└── package.json
```

---

## 3. Booking system setup

Each location has its own booking provider — **Mangomint** or **Waitwhile**. The full booking config lives in **`src/data/locations.ts`**.

To update or replace a booking URL:

```ts
// src/data/locations.ts
{
  slug: 'charlotte',
  // ...
  bookingUrl: 'https://booking.mangomint.com/hawkfadebarbershop/southendcharlotte',
  bookingProvider: 'Mangomint', // or 'Waitwhile'
}
```

The `bookingUrl` is rendered on:
- Each location page's hero **Book Appointment** CTA
- The `<BookingCTA>` section on each location page
- The location card's **Book Now** button (homepage + footer)
- The mobile fixed booking bar
- The "Book This Service" links on `/services/`

No other file needs to be edited.

---

## 4. Adding a new location

1. **Add the data** in `src/data/locations.ts`:

   ```ts
   {
     slug: 'asheville',
     name: 'Downtown Asheville',
     city: 'Asheville',
     state: 'NC',
     // ...all fields from the Location interface
   }
   ```

2. **Add to nav dropdown** in `src/data/nav.ts` under the `Locations` entry's `children` array.

3. **Create the page** at `src/pages/asheville.astro`. Copy `src/pages/durham.astro` as a template — change the slug, location lookup, title, description, `aboutHtml`, and `nearbyParagraph`.

4. **Verify build** with `npm run build` — Astro will pick up the new page automatically and the sitemap regenerates.

---

## 5. Adding team members

Edit `src/data/team.ts`:

```ts
{
  name: 'New Barber',
  title: 'Senior Barber',
  location: 'Durham',
  bio: 'Short bio describing their specialty…',
  image: '/images/barber-newbarber.jpg',
  alt: 'New Barber portrait',
}
```

The team grid on `/about/` renders all entries automatically. Drop the headshot into `public/images/`.

---

## 6. Updating opening hours

Hours appear in two places — both should be kept in sync.

1. **Display copy** — in `src/components/LocationPageBody.astro` (sidebar) and `src/components/LocationCard.astro` (homepage card). Search for the `TODO: Confirm` comments.

2. **Schema.org JSON-LD** — in `src/data/schema.ts`, the `DEFAULT_HOURS` constant. Update `dayOfWeek`, `opens`, and `closes`. If hours differ per location, change `barberShopSchema()` to read per-location hours from each `Location` object rather than the default.

---

## 7. Netlify deployment

The site is configured for zero-config Netlify deployment via `netlify.toml`:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 20

To deploy:

1. Push the repo to GitHub/GitLab.
2. In Netlify, **New site from Git** → connect the repo.
3. Netlify auto-detects build command and publish dir from `netlify.toml`.
4. (Optional) Set `PUBLIC_GA_MEASUREMENT_ID` in Netlify env vars when GA is added.
5. Add the custom domain `www.hawkfade.com` in Netlify and apex-redirect from `hawkfade.com` (the `netlify.toml` already includes the redirect rule).

**Forms** — `src/pages/contact.astro` includes a `data-netlify="true"` form with honeypot. Form submissions appear in the Netlify dashboard under **Forms** with no extra config.

---

## 8. Fonts

Three self-hosted fonts, placed in `public/fonts/`:

| File | Family | Weight |
|---|---|---|
| `bebas-neue-regular.woff2` | Bebas Neue | 400 |
| `playfair-display-regular.woff2` | Playfair Display | 400 |
| `playfair-display-700.woff2` | Playfair Display | 700 |
| `inter-regular.woff2` | Inter | 400 |
| `inter-500.woff2` | Inter | 500 |
| `inter-700.woff2` | Inter | 700 |

**Where to source:**
- Bebas Neue — [fonts.google.com/specimen/Bebas+Neue](https://fonts.google.com/specimen/Bebas+Neue)
- Playfair Display — [fonts.google.com/specimen/Playfair+Display](https://fonts.google.com/specimen/Playfair+Display)
- Inter — [fonts.google.com/specimen/Inter](https://fonts.google.com/specimen/Inter)

Use the **google-webfonts-helper** ([gwfh.mranftl.com](https://gwfh.mranftl.com/fonts)) to download `.woff2` files for each weight, then drop them into `/public/fonts/` with the filenames above.

The `@font-face` declarations in `src/styles/global.css` already match those filenames. No further config required.

---

## 9. Google Analytics 4 setup

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com) → copy your **Measurement ID** (looks like `G-XXXXXXXXXX`).
2. Open `src/layouts/BaseLayout.astro`.
3. Find the commented-out GA block (search "Google Analytics 4 — replace") and:
   - Uncomment the `<script>` block
   - Replace **both** instances of `G-XXXXXXXXXX` with your real ID

Alternative: store the ID in `.env` as `PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` and access it in `BaseLayout.astro` via `import.meta.env.PUBLIC_GA_MEASUREMENT_ID`.

---

## 10. Google Search Console + sitemap

The `@astrojs/sitemap` integration auto-generates `sitemap-index.xml` (and child sitemaps) at build time. After your first deploy:

1. Sign in to [search.google.com/search-console](https://search.google.com/search-console).
2. Add the property `https://www.hawkfade.com` (URL prefix, not domain — easier).
3. Verify via DNS or via uploading the verification HTML file to `public/`.
4. **Submit the sitemap:** `https://www.hawkfade.com/sitemap-index.xml`
5. Request indexing of the most important pages (homepage + each location page).

---

## 11. Local SEO tips for the owner

The site is built to rank — but local SEO is half on-page and half off-page. Keep doing these to win:

- **Google Business Profile** — claim and verify all 4 locations on [google.com/business](https://www.google.com/business). Each profile must use the **exact** address and phone shown on the matching location page (Name/Address/Phone consistency, called NAP, is a top ranking signal).
- **Post photos to GBP monthly.** Fresh photos signal "active business" and visibly boost the Local Pack ranking. Two or three new shop or cut photos a month is plenty.
- **Reply to every Google review** — even one-line replies. Google rewards engagement; consumers trust shops that respond.
- **Citations** — get listed on Yelp, Apple Maps, Facebook Pages, Bing Places, Yellow Pages, and the local Chamber of Commerce for each city. Use the same NAP everywhere. [Moz Local](https://moz.com/products/local) can do most of this automatically.
- **Local backlinks** — sponsorships of local sports teams, partnerships with local clothing or barber-supply brands, and guest posts on local blogs all give you link equity that the chain shops can't compete with.
- **Service-area silos in content** — every blog post we add is an opportunity to rank for a long-tail local query. The two seed posts in `src/pages/blog/` are templates for that pattern.

---

## 12. Final checklist (before launch)

- [ ] Run `npm run fetch-images` and verify all 19 images downloaded to `public/images/`
- [ ] Add the 6 font files to `public/fonts/` (see "Fonts" section)
- [ ] Confirm and update opening hours in `src/components/LocationPageBody.astro`, `src/components/LocationCard.astro`, and `src/data/schema.ts` (search for `TODO: Confirm`)
- [ ] Run `npm run build` — verify zero errors
- [ ] Deploy to Netlify, attach domain `www.hawkfade.com`
- [ ] Wire up GA4 (see section 9)
- [ ] Submit sitemap to Google Search Console (see section 10)
- [ ] Claim & verify all 4 Google Business Profiles (see section 11)

---

## License

All site code is the property of Hawk & Fade Barbershop. All photography is © Hawk & Fade unless otherwise marked.
