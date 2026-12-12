# Bates — Public website

Next.js (App Router) · TypeScript strict · Tailwind CSS v4 · motion (Framer Motion). Static, no customer data, no money.

The marketing website for Bates (gift cards and USDT). It is a separate project from the Bates app and backend, which live in the platform repository (`batesafrica`, GitHub `batesdevloper/batesafrica-`).

```bash
pnpm install
pnpm dev                # http://localhost:3000
pnpm build && pnpm start
pnpm lint && pnpm typecheck
```

Requirements: Node.js 22+, pnpm 10.

## How this relates to the app

|                       | This repo (website)       | Platform repo (app)                                   |
| --------------------- | ------------------------- | ----------------------------------------------------- |
| What                  | Public marketing site     | Mobile app, backend API, admin console, vendor portal |
| Users                 | Anyone on the internet    | Signed-in customers, staff, vendor                    |
| Money / customer data | None                      | Yes                                                   |
| Stack                 | Next.js, Tailwind, motion | Expo React Native, NestJS, PostgreSQL                 |

The website never calls the backend. It links people to the app. Brand colours are copied in `src/brand/tokens.ts` and `src/app/globals.css`; keep them in sync with the platform's `packages/brand`.

## Structure

```
src/app/            layout, homepage, legal pages, robots, sitemap, manifest, icon
src/components/     one file per section (Hero, BrandMarquee, Products, Rates, Features, HowItWorks, Security, Faq, Download, Footer) plus Phone, screens, BrandBubble, StoreButtons
src/content/        site.ts (business details), cards.ts (gift card list), faq.ts, legal.ts (draft Terms, Privacy, Risk)
src/lib/            media.ts (finds real card images), rates.ts (live rates from RATES_API_URL), useReducedMotionSafe.ts
src/brand/          tokens.ts (brand colours, copy of the platform's packages/brand)
public/             og.png (social share image), brand/bates-mark.svg
```

## Before public launch (owner)

- [ ] `src/content/site.ts`: real company name, RC number, address, support email/phone, social links (only verified details)
- [ ] `src/content/cards.ts`: confirm the brand/region list with the vendor; remove anything not supported
- [ ] Legal pages: drafts are in `src/content/legal.ts`; a lawyer must review them and fill the `[ ]` gaps
- [ ] Live rates: set `RATES_API_URL` once the backend serves rates (format in `src/lib/rates.ts`)
- [ ] Custom domain: add it in Vercel and set `NEXT_PUBLIC_SITE_URL`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain (used for canonical URLs, sitemap, Open Graph)
- [ ] Add real card images and the USDT logo (official, permitted files only): see `MEDIA.md`. Missing images fall back to the designed tiles automatically.

## Motion and accessibility

- Section reveals are pure CSS (`animation-timeline: view()`), so content is visible without JavaScript and on browsers without support.
- All motion respects `prefers-reduced-motion` (CSS media query + `MotionConfig reducedMotion="user"`).
- Keyboard: skip link, visible focus rings, native `<details>` FAQ, ARIA tabs for regions.

## Performance budget (Phase 7 enforces in CI)

LCP < 2.5 s on slow 4G, CLS < 0.1, home page JS < 170 KB gzipped, Lighthouse mobile ≥ 90 performance.

## Security

Headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) are in `next.config.ts`. CSP is applied in production builds only, because the dev server needs `eval`.
