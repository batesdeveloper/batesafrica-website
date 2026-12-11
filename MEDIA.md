# Real gift card images and the USDT logo

Put official card images in `apps/web/public/cards/` and the website uses them automatically (restart `pnpm dev:web` or rebuild).

**Name each file `<brand>-<region>.<ext>`**, or `<brand>.<ext>` to use one image for every region.

- `<brand>`: the brand name from `src/content/cards.ts`, lower case, spaces and symbols replaced by `-`
  (Amazon → `amazon`, Google Play → `google-play`, Nintendo eShop → `nintendo-eshop`, American Express → `american-express`)
- `<region>`: `us`, `uk`, `ca`, `eu`, `au`
- `<ext>`: `.webp` (best), `.png`, `.jpg`, `.avif` or `.svg`

Examples: `amazon-us.webp`, `amazon-uk.webp`, `steam.png`, `google-play-us.webp`

**Size:** landscape card shape, 1.586 : 1 (e.g. 800 × 504 px), under 150 KB each. Images are cropped to fill the tile.

**Hero section:** `public/hero/card-1.webp` and `public/hero/card-2.webp` replace the two floating cards at the top of the page.

**USDT logo:** `public/brand/usdt.svg` (or .png) replaces the ₮ token in the hero and appears in the USDT section.

## Use only images you're allowed to use

Brand card artwork and the Tether/USDT logo are trademarks of their owners. Get them from an official source that permits your use: the brand's or Tether's media/brand-assets page and its usage guidelines, your gift-card vendor or distributor (resellers often receive approved artwork), or written permission. Record where each file came from in `apps/web/MEDIA-SOURCES.md`.
