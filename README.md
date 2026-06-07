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
| **Footer** | Logo, Privacy / Terms / Contact links |

## Domain

- **Site:** `rizzly.live` (Cloudflare Pages)
- **API:** `api.rizzly.live` (Cloudflare Tunnel → VPS)
- **Email return-path:** `send.rizzly.live`
- **Email tracking:** `track.rizzly.live`
- **Referral links:** `rizzly.live/r/:code`

## Stack

- React 18 + TypeScript + Vite
- PostHog (event analytics)
- Cloudflare Pages (static hosting) + Cloudflare Tunnel (API) + Cloudflare WAF
- Supabase (Postgres database)
- Resend (transactional email — domain: `rizzly.live`, tracking subdomain: `track`)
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
const LAUNCH_TARGET = new Date('2026-06-15T17:00:00').getTime();
```

## Deployment

### Frontend (Cloudflare Pages)

```bash
npm run build
npx wrangler pages deploy dist --project-name rizzly
```

Set in Pages dashboard environment variables:
```
VITE_API_URL=https://api.rizzly.live
VITE_POSTHOG_KEY=...
```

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
- Tracking subdomain: `track`

From address: `hi@rizzly.live`
