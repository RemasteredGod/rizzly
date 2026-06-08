# Rizzly

**Never get left on read again.** AI wingman that turns any screenshot into the perfect reply — in seconds.

## What this is

A mobile-first pre-launch marketing website. Visitors discover Rizzly, try a live demo of the reply generator, and join the waitlist — all before the app ships. Built for real mobile and desktop browsers, not an iOS frame prototype.

## Sections

| Section | Purpose |
|---------|---------|
| **Nav** | Sticky, live waitlist count pill, "Join →" scroll anchor |
| **Hero** | Headline + email signup above the fold, countdown timer, chat preview card (desktop) |
| **Demo** | Screenshot → generate → 3 copyable rizzponses, interactive |
| **Features** | 3 benefit cards (speed, voice match, never freeze) |
| **Proof** | 3 beta tester quotes + 4.9★ stat |
| **FAQ** | Waitlist-focused Q&A |
| **Final CTA** | Repeated email form, bottom of page |
| **Footer** | Logo, legal links (Privacy / Terms / Refunds / Delete my data / Cookies) + Contact |

## Domain

- **Site:** `rizzly.live` (served by `serve` via PM2 on the VPS, behind Cloudflare Tunnel)
- **API:** `api.rizzly.live` (Cloudflare Tunnel → VPS)
- **Email return-path:** `send.rizzly.live`
- **Email open/click tracking:** disabled (removed the tracking pixel + link rewriting to improve inbox placement on a new domain)
- **Referral links:** `rizzly.live/r/:code`

## Stack

- React 18 + TypeScript + Vite
- PostHog (event analytics)
- Static hosting via `serve` (PM2) behind Cloudflare Tunnel; Supabase (Postgres database)
- Resend (transactional email — domain: `rizzly.live`; open/click tracking disabled)
- Google Fonts: Bricolage Grotesque · Hanken Grotesk · Caveat

## Design system

All tokens live in `src/brand.tsx`. Aesthetic: warm cream canvas (`#fdf7ec`), sunny yellow accent (`#ffc233`), highlighter swipes on key words, handwritten Caveat annotations, chunky tactile buttons with a hard bottom edge.

| Export | Purpose |
|--------|---------|
| `RZ` | Design tokens (colors, fonts) |
| `BearMark` | Geometric bear logo mark |
| `Wordmark` | "rizzly" logotype |
| `Mark` | Highlighter swipe behind text |
| `Scribble` | Handwritten Caveat annotation |
| `MarkerArrow` | Hand-drawn marker arrow SVG |
| `AvatarStack` | Overlapping avatar social proof |
| `StatStars` | Star rating display |
| `ChatBubble` | iMessage-style chat bubble |
| `ReplyCard` | Generated reply card with copy button |

## Project structure

```
src/
  brand.tsx                  # Design tokens + shared UI components
  analytics.ts               # PostHog init + track() helper
  api.ts                     # signupWaitlist() + fetchCount() — hits /api/waitlist & /api/count
  hooks/
    useWaitlist.ts           # Waitlist state machine (idle | loading | success | error)
  components/
    Nav.tsx                  # Sticky nav with live count
    Hero.tsx                 # Above-the-fold section + countdown
    DemoSection.tsx          # Interactive reply generator demo
    Features.tsx             # 3 benefit cards
    Proof.tsx                # Beta tester quotes + rating
    FAQ.tsx                  # Frequently asked questions
    FinalCTA.tsx             # Bottom repeated signup form
    SignupForm.tsx           # Shared email form + success state
    Footer.tsx               # Footer links
  App.tsx                    # Page composition + sticky mobile bar
  index.css                  # Global styles, CSS custom properties, animations
```

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

> **Note:** Legal pages (`/privacy`, `/terms`, etc.) use clean URLs via `serve.json` in production. In local dev, access them with `.html` extension (e.g. `http://localhost:5173/privacy.html`).

## What's new (ui-changes branch)

- **Signup animations** — smooth bee avatar fly-in with trailing dots, confetti burst, "you! 🔥" arrow pop on successful signup
- **Live referral count** — polls referral API every 15s, shows "X joined 🎉" badge in success state
- **Referral link support** — `/r/:code` routes pass referral code to signup
- **Live waitlist count** — `useLiveCount` hook with periodic polling + optimistic bump
- **Count-up animation** — waitlist number animates on change
- **Mobile form stacking** — email row stacks vertically on screens ≤520px
- **RizzScoreCard redesign** — header/footer strips, improved share card PNG layout
- **Demo personalization** — reply cards show "Ash's replies · in your voice"
- **Smoother transitions** — `rzSlideIn`/`rzSlideInBack` classes for page transitions

## Environment variables

### Frontend (this repo — `.env`)

Copy `.env.example` to `.env`:

```
VITE_API_URL=https://api.rizzly.live
VITE_SUPABASE_URL=https://wdceexstosrjrgapwprt.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
VITE_POSTHOG_KEY=phc_...
VITE_POSTHOG_HOST=https://us.i.posthog.com
```

`VITE_` vars are bundled into public JS — never put secrets here. When `VITE_API_URL` is unset, signups simulate a response locally.

### Backend (server — `~/rizzly-api/.env`)

```
SUPABASE_URL=https://wdceexstosrjrgapwprt.supabase.co
SUPABASE_SERVICE_KEY=<service_role key — Supabase → Settings → API>
RESEND_API_KEY=<from resend.com → API Keys>
FROM_EMAIL=hi@rizzly.live
PORT=3001
```

These are server-side secrets and must never be committed to the repo.

## Backend API

Two endpoints required on your server:

### `POST /api/waitlist`

```json
// Request
{ "email": "user@example.com" }

// Response
{ "position": 4217, "referralCode": "abc123" }
```

### `GET /api/count`

```json
// Response
{ "count": 4217 }
```

Recommended: Cloudflare WAF rate limiting on `POST /api/waitlist` (e.g. 5 req / IP / minute).

## Changing the launch date

Edit `LAUNCH_TARGET` in `src/components/Hero.tsx`:

```ts
const LAUNCH_TARGET = new Date('2026-06-21T17:00:00').getTime();
```

## Deployment

### Frontend (VPS — `serve` via PM2 behind Cloudflare Tunnel)

```bash
npm run build                                   # outputs to dist/
pm2 start "serve /home/<user>/rizzly/dist -l 3000" --name rizzly-frontend
pm2 save
```

Routing is controlled by `public/serve.json` (copied into `dist/` on build):

```jsonc
{
  "cleanUrls": true,                            // /privacy resolves to /privacy.html
  "rewrites": [
    { "source": "/r/:code", "destination": "/index.html" }  // referral links → SPA
  ]
}
```

> Do **not** run `serve` with `-s` (single mode): it rewrites every clean URL to
> `index.html`, which breaks the static legal pages. `cleanUrls` + the targeted
> `/r/:code` rewrite is the correct setup.

The Cloudflare Tunnel routes `rizzly.live` / `www.rizzly.live` → `localhost:3000`
and `api.rizzly.live` → `localhost:3001`.

### Legal pages

Static pages live in `public/` and are served at clean URLs (required before
Play Store submission):

| URL | File |
|-----|------|
| `/privacy` | `public/privacy.html` |
| `/terms` | `public/terms.html` |
| `/refunds` | `public/refunds.html` |
| `/delete` | `public/delete.html` |
| `/cookies` | `public/cookies.html` |

### Backend (VPS via Cloudflare Tunnel)

```bash
# On server
pm2 start index.js --name rizzly-api
pm2 save

# Tunnel
sudo systemctl start cloudflared
```

Tunnel routes `api.rizzly.live` → `localhost:3001`. No open ports on the server.

### Email (Resend)

Domain `rizzly.live` verified in Resend with:
- Return-path subdomain: `send`
- Open/click tracking: **disabled** (tracking pixel + link rewriting removed to
  improve inbox placement while the domain builds sending reputation)

From address: `hi@rizzly.live`
