#!/usr/bin/env node
/**
 * Download all source images from the live hawkfade.com WordPress site
 * and save them to /public/images/ with clean, descriptive filenames.
 *
 * Usage:
 *   node scripts/download-images.mjs
 *   npm run fetch-images
 *
 * This script is idempotent — already-downloaded files are skipped.
 * Run once after `npm install`, then again only when adding new image sources.
 */

import { createWriteStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMG_DIR = join(__dirname, '..', 'public', 'images');

// Logo + brand assets
const LOGO_ASSETS = [
  ['https://hawkfade.com/wp-content/uploads/2024/05/HAWK-FADE-BARBERSHOP-LOGO-razor.jpg', 'logo-color.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/LOGO-razor-white.png', 'logo-white.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/mustache.png', 'icon-mustache.png'],
];

// Shop atmosphere & barbers
const SHOP_ASSETS = [
  ['https://hawkfade.com/wp-content/uploads/2024/06/about-012.png', 'shop-interior-01.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/barber-1.png', 'barber-expert-01.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/barber-shop.png', 'shop-atmosphere-01.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/barber-2.png', 'barber-expert-02.png'],
];

// Service photography
const SERVICE_ASSETS = [
  ['https://hawkfade.com/wp-content/uploads/2024/05/HAWK-AND-FADE-CHARLOTTE-NC-BEST-BARBERSHOP-edited.png', 'service-haircut.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/pexels-cottonbro-3998429-scaled.jpg', 'service-razor-shave.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2024/05/SIMPLE-BARD-TRIM-HAWK-AND-FADE-BARBERSHOP-CHARLOTTE-NC-edited.jpeg', 'service-beard-trim.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/360_F_288480491_sSOxyfSGfwPlMrHCvpNEQZHTbEiEgkIO.jpg', 'service-beard-half-shave.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/pexels-maksgelatin-4422102-scaled.jpg', 'service-buzz-cut.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/pexels-instasky-9992819-scaled.jpg', 'service-shave-haircut.jpg'],
];

// Location photography
const LOCATION_ASSETS = [
  ['https://hawkfade.com/wp-content/uploads/2025/07/Charlotte-300x200.jpeg', 'location-charlotte.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2025/07/Kernersville-300x225.jpg', 'location-kernersville.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2025/07/Greenville-loc-300x181.jpg', 'location-greenville.jpg'],
  ['https://hawkfade.com/wp-content/uploads/2025/07/Durham-loc-300x200.jpg', 'location-durham.jpg'],
];

// Amenity / feature icons
const ICON_ASSETS = [
  ['https://hawkfade.com/wp-content/uploads/2024/06/parking-1.png', 'icon-parking.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/walking-1.png', 'icon-walkin.png'],
  ['https://hawkfade.com/wp-content/uploads/2024/06/appointment-1.png', 'icon-appointment.png'],
];

const ALL_ASSETS = [
  ...LOGO_ASSETS,
  ...SHOP_ASSETS,
  ...SERVICE_ASSETS,
  ...LOCATION_ASSETS,
  ...ICON_ASSETS,
];

async function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

async function downloadOne([url, filename]) {
  const dest = join(IMG_DIR, filename);

  if (existsSync(dest)) {
    const size = statSync(dest).size;
    if (size > 1024) {
      console.log(`  ✓ ${filename} (cached, ${(size / 1024).toFixed(1)} KB)`);
      return { ok: true, cached: true };
    }
  }

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; HawkFadeImageFetcher/1.0; +https://www.hawkfade.com/)',
        Accept: 'image/avif,image/webp,image/png,image/jpeg,*/*;q=0.8',
      },
      redirect: 'follow',
    });

    if (!res.ok) {
      console.warn(`  ✗ ${filename} — HTTP ${res.status} ${res.statusText}`);
      return { ok: false, reason: `HTTP ${res.status}` };
    }

    if (!res.body) {
      console.warn(`  ✗ ${filename} — empty body`);
      return { ok: false, reason: 'empty body' };
    }

    await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    const size = statSync(dest).size;
    console.log(`  ✓ ${filename} (${(size / 1024).toFixed(1)} KB)`);
    return { ok: true };
  } catch (err) {
    console.warn(`  ✗ ${filename} — ${err.message}`);
    return { ok: false, reason: err.message };
  }
}

async function main() {
  await ensureDir(IMG_DIR);
  console.log(`\n  Downloading ${ALL_ASSETS.length} images to ${IMG_DIR}\n`);

  let ok = 0;
  let cached = 0;
  let failed = 0;

  // Sequential to be polite to the WordPress origin.
  for (const asset of ALL_ASSETS) {
    const result = await downloadOne(asset);
    if (result.ok) {
      ok++;
      if (result.cached) cached++;
    } else {
      failed++;
    }
  }

  console.log(
    `\n  Done — ${ok} ok (${cached} cached), ${failed} failed of ${ALL_ASSETS.length} total.\n`
  );

  if (failed > 0) {
    console.warn(
      '  Note: some images failed to download. The build will continue — fix sources or run again to retry.\n'
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
