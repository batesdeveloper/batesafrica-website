# Real gift card images and the USDT logo

Put official card images in `public/cards/` and the website uses them automatically (restart `pnpm dev:web` or rebuild).

**Name each file `<brand>-<region>.<ext>`**, or `<brand>.<ext>` to use one image for every region.

- `<brand>`: the brand name from `src/content/cards.ts`, lower case, spaces and symbols replaced by `-`
  (Amazon → `amazon`, Google Play → `google-play`, Nintendo eShop → `nintendo-eshop`, American Express → `american-express`)
- `<region>`: `us`, `uk`, `ca`, `eu`, `au`
- `<ext>`: `.webp` (best), `.png`, `.jpg`, `.avif` or `.svg`

Examples: `amazon-us.webp`, `amazon-uk.webp`, `steam.png`, `google-play-us.webp`

**Size:** under 150 KB each. Card images appear as round brand bubbles (hero, brand strip, product cards, rate table and app screens), so a square logo-style image (e.g. 256 × 256 px) works best; it is cropped to a circle. Without an image, the site shows a neutral monogram (e.g. AM for Amazon).

**USDT logo:** `public/brand/usdt.svg` (or .png) replaces the ₮ token on the USDT card.

**Store buttons:** `public/brand/app-store-badge.png` (Apple's official badge) and `public/brand/google-play-icon.png`. Replace the badge with Apple's high-resolution SVG from developer.apple.com/app-store/marketing/guidelines when you can; the current file is small and looks soft on sharp screens. Add the store links in `src/components/StoreButtons.tsx` once the app is published.

## Use only images you're allowed to use

Brand card artwork and the Tether/USDT logo are trademarks of their owners. Get them from an official source that permits your use: the brand's or Tether's media/brand-assets page and its usage guidelines, your gift-card vendor or distributor (resellers often receive approved artwork), or written permission. Record where each file came from in `MEDIA-SOURCES.md`.
