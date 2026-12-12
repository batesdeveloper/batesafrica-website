# Changelog

## [Unreleased]

### Changed (2026-12-12): redesign

- Light, app-first redesign inspired by the patterns of leading Nigerian gift-card sites (not their designs): hero with a full app screen and brand bubbles, product cards, rate table by country (reads live rates from `RATES_API_URL`), trade-receipt feature, interactive four-step walkthrough with changing phone screens, download section.
- Applied the owner's "AI website tells" checklist: removed gradients, glows, animated counters, scroll progress bar, pill buttons and em dashes; plainer copy.
- Real draft Terms, Privacy (NDPA 2023) and Risk pages replace the placeholders, marked as drafts for legal review.
- Added favicon.ico and Apple touch icon; `vercel.json`.
- Installed the `apple-design` skill for Claude Code in `.claude/skills`.

### Changed — 2026-12-11

- Split out of the platform monorepo (`batesafrica/apps/web`) into its own repository. Brand tokens copied to `src/brand/tokens.ts`.

### Added — 2026-12-10

- Public website: hero, how it works, gift-card marketplace preview, USDT, why Bates, app preview, trust & security, FAQ, footer; placeholder legal pages; SEO metadata, sitemap, robots, Open Graph image.
- Real image support: official card images, hero cards and USDT logo are picked up from `public/` automatically (`MEDIA.md`).
- Motion graphics: hero entrance and parallax, scroll progress, brand strip, travelling step pulse, card tilt, USDT transfer diagram, animated app preview. All disabled under reduced motion.
