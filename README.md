# CREAMYU

**Production website:** https://creamyu.mywebapp.website/

ร้านเติมเกมออนไลน์ สร้างด้วย Cloudflare Workers, D1 และ R2

## โครงสร้าง
- `src/index.js` — Worker API, authentication, order/payment workflow, admin routes
- `src/site.js` — responsive storefront UI
- `migrations/0001_initial.sql` — schema and seed data
- `migrations/0002_auth_security.sql` — MFA, login challenges and recovery codes
- `wrangler.jsonc` — Worker configuration and bindings

## Cloudflare bindings
- D1: `DB` → `creamyu-db`
- R2: `ASSETS` → `creamyu-assets`

## Worker variables and secrets

Configure only the credentials for features you enable. Add variables and secrets in the Cloudflare Worker settings; never commit credential values to GitHub.

**Worker variables**
- `GOOGLE_CLIENT_ID` — Google Sign-In Web client ID.
- `GMAIL_SMTP_USER` — Gmail address used as the SMTP sender for email OTP.

**Worker secrets**
- `GMAIL_APP_PASSWORD` — Gmail App Password used with `GMAIL_SMTP_USER`.
- `MFA_ENCRYPTION_KEY` — a dedicated random 64-character hexadecimal secret used to encrypt stored authenticator secrets.
- `TERM24_API_KEY` — 24Term catalog and top-up integration.
- `THUNDER_API_KEY` — Thunder PromptPay QR generation.
- `PLAYER_DATA_ENCRYPTION_KEY` — exactly 64 hexadecimal characters; required before configuring password-type game fields.

**Optional social sign-in credentials**

Set each provider's values as Worker secrets unless explicitly marked as a variable. The callback/redirect URI to register with each provider is:

`https://creamyu.mywebapp.website/auth/provider/callback`

| Provider | Required Worker values |
| --- | --- |
| Facebook | `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` |
| Discord | `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET` |
| LINE | `LINE_CHANNEL_ID`, `LINE_CHANNEL_SECRET` |
| X | `X_CLIENT_ID`, `X_CLIENT_SECRET` |
| TikTok | `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET` |
| Steam | No client ID or secret; uses Steam OpenID |
| Roblox | `ROBLOX_CLIENT_ID`, `ROBLOX_CLIENT_SECRET` |

A provider's button is enabled only when its required credentials are configured. Steam uses OpenID rather than OAuth client credentials. Google is configured separately through `GOOGLE_CLIENT_ID`.

`BOOTSTRAP_ADMIN_KEY` was a one-time setup secret. The first administrator has already been created and the bootstrap secret removed, so it is not required for normal operation.

## First setup
The first administrator account has already been created and the one-time bootstrap secret has been removed. Sign in using that administrator account at `/admin`.

1. Configure the store's PromptPay number and contact link in the admin panel.
2. Add `THUNDER_API_KEY` as a Worker secret before enabling PromptPay QR generation.
3. Add `GOOGLE_CLIENT_ID` as a Worker variable after configuring Google OAuth origins and authorized domains.
4. Add `PLAYER_DATA_ENCRYPTION_KEY` as a Worker secret containing 64 hexadecimal characters before creating password-type game fields.
5. Add packages, retail prices, agent prices and cost prices in the admin panel.
6. Configure 24Term product/package mappings, or import packages from the provider catalog after verifying the product.
7. Review the Terms and Privacy HTML and adjust it to the shop's actual policies before accepting real customers.

## Account security

Two-factor authentication uses the standard TOTP format and works with compatible authenticator apps, including Duo Mobile and Google Authenticator. Members can enable it from **บัญชีของฉัน** after verifying their email. The TOTP secret is encrypted before it is stored in D1 using the Worker secret `MFA_ENCRYPTION_KEY` (64 hexadecimal characters). Keep this secret backed up securely; rotating it without re-encrypting existing MFA secrets will make authenticator accounts unavailable.

Enabling MFA creates ten one-time recovery codes. Members must save them securely; each code can be used only once. Fresh sign-ins with an enabled MFA account require an authenticator or recovery code after the primary sign-in provider.

Password recovery uses the registered email address. Accounts without MFA receive a one-time email code; accounts with MFA must use their authenticator or a recovery code. A generic response is returned so the recovery screen does not disclose whether an email belongs to a CREAMYU account. Completing a reset invalidates existing sessions and requires a fresh sign-in.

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
The current implementation includes the public catalogue, username/password accounts, Google Sign-In, optional social sign-in and linked-account management (Facebook, Discord, LINE, X, TikTok, Steam and Roblox), order history, private slip uploads with manual administrator review, game/package management with scheduled promotional pricing, wallet deposits and wallet checkout, agent applications and pricing, admin member credit adjustments, one-time refunds for confirmed failed orders, banners/announcements, legal page management, admin notifications, profit reporting, configurable game fields, and 24Term catalog/top-up status integration.

Slip verification remains manual by design. Password-type game fields require the `PLAYER_DATA_ENCRYPTION_KEY` secret before they can be configured. Provider credentials must be added before their features can be tested with live services. Review all prices, terms, privacy content, PromptPay details and game-specific input instructions before accepting real payments.


## 24Term status checks
Cloudflare currently reports that this account has reached the Free plan limit of five Cron Triggers across the account. Until a Cron slot is available or the account plan changes, administrators can use the “ตรวจสอบสถานะ 24Term” action in the order management panel. The Worker scheduled handler is included and can be enabled later by attaching a Cron Trigger.
