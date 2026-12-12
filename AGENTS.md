# AGENTS.md — Rules for AI coding agents on the Bates website

This repository is the **public marketing website only**. The app, backend, wallet, vendor portal and all planning docs (roadmap, architecture, security) live in the platform repository `batesafrica` (GitHub `batesdevloper/batesafrica-`). Read its `AGENTS.md` for platform work.

## Before you change anything

State the objective, approach, risks and acceptance criteria. After changing: run `pnpm lint && pnpm typecheck && pnpm build`, review your diff, update `CHANGELOG.md`.

## Never

- Add login, customer data, payments, wallet balances or live rates to this site. Rates come only from the platform API, inside the app.
- Hardcode exchange rates or claim Bates is licensed, regulated, insured, the best, instant or guaranteed without evidence from the owner.
- Invent business details (address, RC number, phone, email). Placeholders stay visibly marked `[…]` until the owner provides them (`src/content/site.ts`).
- Draw, copy or download brand card artwork or the USDT/Tether logo. Only the owner adds official, permitted images (`MEDIA.md`).
- Show a gift card brand the owner hasn't confirmed (`src/content/cards.ts`).
- Add third-party scripts, trackers or fonts from other hosts without a privacy and CSP review.
- Weaken security headers or the CSP in `next.config.ts` to make something work.
- Commit secrets or `.env` files.

## Design rules (owner's checklist, 2026-12-12)

No purple or decorative gradients, no gradient washes or blurred glow blobs. No vague hero text. No fake reviews, testimonials, user counts, volume figures or animated counters. Keep motion to the hero moment and user-triggered interactions; no scroll-reveal on every section, no cursor-following effects. Buttons are rounded rectangles (rounded-xl), not pills. No emoji as icons. No em dashes in visible copy. No AI-generated images and no "made with AI" tags. Write plain, specific copy. Keep the favicon, Terms, Privacy and Risk pages, and serve the site on the custom domain.

The `apple-design` skill (`.claude/skills/apple-design`) is installed for design reviews and contrast checks: `node .claude/skills/apple-design/scripts/contrast.mjs --fg "#033823" --bg "#FFFFFF"`.

## Always

- TypeScript strict; no `any`.
- Brand colours from `src/app/globals.css` (`@theme`). Text must pass WCAG AA (4.5:1). Growth Green `#05A847` is for fills, not small text on white; use `#027A36`.
- Respect `prefers-reduced-motion`. Use `useReducedMotionSafe` (not motion's `useReducedMotion`) to avoid hydration errors. Content must stay visible without JavaScript.
- Keep it fast on low-end Android over slow networks: LCP < 2.5 s on slow 4G, CLS < 0.1. Prefer CSS animation to JS.
- Accessible markup: real buttons and links, labels, alt text, visible focus.
