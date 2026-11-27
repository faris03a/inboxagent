# InboxAgent

Marketing site for **InboxAgent**, an AI customer-support agent that answers, refunds and resolves tickets overnight —
so the team wakes up to inbox zero.

The site is built around one idea, **the night shift**. The page reads like a single night: it opens at 2 AM with the
agent working live in the hero, the sky turns from night to dawn as you scroll, and the story lands at 7:00 AM on
"Good morning. Inbox zero." The closing CTA brings the sun back down.

## Highlights

- **Live agent console (hero).** A scripted night shift plays on a loop: a ticket arrives, the agent detects the
  intent, looks up the order in Shopify, applies a refund policy, issues the refund through Stripe, types the reply and
  stamps it resolved. A risky ticket (chargeback threat, above the refund limit) gets drafted for a human instead. The
  loop pauses when it's off-screen or the tab is hidden, and shows a static frame for reduced-motion users.
- **Scroll-driven sunrise.** One sticky viewport where scroll position drives the sky color, a rising sun, the clock
  (02:14 → 07:00), the resolved-ticket counter and an overnight activity log.
- **Interactive product demos instead of feature grids.**
  - A 24-hour ticket chart that toggles between "your team" and "with InboxAgent" coverage.
  - A sticky five-step walkthrough of how a ticket gets resolved.
  - A live autopilot rules panel with per-intent Auto / Draft / Off controls and shadow mode.
  - An ROI calculator that picks the right plan for your volume.
- **Every call to action works.** There are four complete flows:
  - A two-step trial signup with validation.
  - Demo booking with a real date/time picker in the visitor's timezone and an `.ics` calendar download.
  - Magic-link login.
  - Contact forms for sales, security and custom presets.

  All four post to a real API route. Dialogs trap focus, close on Esc, restore focus and turn into bottom sheets on
  mobile.
- **Considered details.**
  - Odometer-style numbers.
  - A custom envelope-and-check logo mark.
  - Rubber-stamp "resolved" marks.
  - A generated Open Graph image so shared links get a proper preview.
  - Sitemap, robots and JSON-LD.
  - Locale-safe number formatting, so there are no hydration mismatches.

## Stack

- [Next.js 15](https://nextjs.org) (App Router, static generation, route handlers, `next/og`)
- React 19, TypeScript (strict)
- Tailwind CSS 3 with theme-scoped CSS variables (`.day` / `.night`)
- [Framer Motion](https://www.framer.com/motion/) for scroll-linked and layout animation
- Geist, Geist Mono and Instrument Serif via `next/font`
- Brand marks from [Simple Icons](https://simpleicons.org) (CC0)

## Project structure

```
app/                  routes, metadata, OG image, API route (api/lead)
components/home/      homepage sections (Hero, AgentConsole, Sunrise, …)
components/modals/    dialog shell + signup / demo / login / contact flows
components/shared/    pieces reused across pages (pricing, page hero, CTA band, accordion)
components/ui/        primitives (Button, Words, RollingNumber, Stamp, Marquee, icons, logo)
lib/                  site config, pricing model, scripted tickets, presets, formatting
```

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Forms

All forms post to `app/api/lead/route.ts`. It validates the payload, silently drops bots through a honeypot field, and
logs each submission (visible in your Vercel function logs). Replace the `console.info` with your CRM, email provider
or database when you want leads delivered somewhere.

## Deploying

Deploys to Vercel with no configuration. Absolute URLs (canonical links, Open Graph, sitemap) use
`VERCEL_PROJECT_PRODUCTION_URL` automatically; set `NEXT_PUBLIC_SITE_URL` to override them with a custom domain.

## Content note

Customer brands, testimonials, metrics and certifications on the site are illustrative placeholders for a product
concept. Replace them with real ones before using the site commercially.
