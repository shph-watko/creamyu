# CREAMYU

**Production website:** https://creamyu.mywebapp.website/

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
- `TERM24_API_KEY` — 24Term game top-up API key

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
The current implementation includes the public catalogue, username/password accounts, optional Google Sign-in, order history, private slip uploads with manual administrator review, game/package management, wallet deposits and wallet checkout, agent applications and pricing, admin member credit adjustments, one-time refunds for confirmed failed orders, banners/announcements, legal page management, admin notifications, profit reporting, configurable game fields, and 24Term catalog/top-up status integration.

Slip verification remains manual by design. Password-type game fields require the `PLAYER_DATA_ENCRYPTION_KEY` secret before they can be configured. Provider credentials must be added before their features can be tested with live services. Review all prices, terms, privacy content, PromptPay details and game-specific input instructions before accepting real payments.


## 24Term status checks
Cloudflare currently reports that this account has reached the Free plan limit of five Cron Triggers across the account. Until a Cron slot is available or the account plan changes, administrators can use the “ตรวจสอบสถานะ 24Term” action in the order management panel. The Worker scheduled handler is included and can be enabled later by attaching a Cron Trigger.
