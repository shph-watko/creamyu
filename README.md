# CREAMYU

**Deployed preview:** https://creamyu.hr-phonixcenter.workers.dev/

ร้านเติมเกมออนไลน์ สร้างด้วย Cloudflare Workers, D1 และ R2

## โครงสร้าง
- `src/index.js` — Worker API, authentication, order/payment workflow, admin routes
- `src/site.js` — responsive storefront UI
- `migrations/0001_initial.sql` — schema and seed data
- `wrangler.jsonc` — Worker configuration and bindings

## Cloudflare bindings
- D1: `DB` → `creamyu-db`
- R2: `ASSETS` → `creamyu-assets`

## Required Worker secrets
Set these through Cloudflare Worker settings or `npx wrangler secret put NAME`:
- `BOOTSTRAP_ADMIN_KEY` — one-time key for creating the first store administrator
- `THUNDER_API_KEY` — Thunder QR generation API key
- `24TERM_API_KEY` — 24Term game top-up API key

Optional Worker variable:
- `GOOGLE_CLIENT_ID` — Google OAuth Web client ID

Never commit API keys or the bootstrap key to GitHub.

## First setup
1. The one-time `BOOTSTRAP_ADMIN_KEY` is already stored as a Worker secret. Use the value shared by the project owner; never commit it to GitHub.
2. Open `/admin` and create the first administrator.
3. Configure PromptPay phone number and the contact link in the admin panel.
4. Set `GOOGLE_CLIENT_ID` after configuring the Google OAuth client and authorized domain.
5. Add packages and prices in the admin panel.
6. Set provider product/package identifiers for 24Term packages only after verifying those identifiers with the provider.

## Payment flow
The first release uses manual slip review. A customer uploads a slip to the private R2 bucket; administrators approve or reject it. Slip verification is intentionally not automated yet. The QR endpoint is prepared for Thunder.

## Fulfillment safety
24Term requests use the order number as the stable reference. If a request times out or its result is ambiguous, the order is set to an unknown state and must be checked with the same reference before another submission. Never retry with a new reference.

## Local development
Install Wrangler in a development environment, then run:
```bash
npm install --save-dev wrangler
npx wrangler dev
```

## Current scope
The initial implementation covers public game catalogue, username/password registration and login, optional Google sign-in, orders, slip uploads, manual admin review, game/package management, legal pages, store settings and integration entry points. Agent applications, wallet top-ups/ledger workflows, banners/announcements management, configurable game-specific credential fields, automated slip verification, full profit reporting, notifications and 24Term order polling should be completed in later implementation steps before production launch.
