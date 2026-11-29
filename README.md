# Nashik Kumbh Mela 2027 — Pilgrim Almanac & Trip Planner

A minimalist, accessible, frosted-glass web application (Landing Page `/` + 4-Service Interactive Planner `/planner`) for the **Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027** (`31 Oct 2026 – 24 Jul 2028`).

## 4 Core Services
1. **Bath Dates**: Official Amrit Snan dates (`02 Aug`, `31 Aug`, `11–12 Sep 2027`) vs. calmer family Parvasnans with visual crowd meters.
2. **Map & Routes**: Interactive Dual-Corridor SVG map (`Ramkund` vs `Kushavarta Tirth`), outer Park-and-Ride lots, rail hubs, and arrival guides.
3. **Where to Stay**: 7 stay zones compared by distance-to-Ramkund progress bar, peak tariffs, elder lift accessibility, and 7 anti-scam checks.
4. **Budget & Plan**: Group cost estimator (`INR / USD / GBP / EUR`), 2N–5N itineraries, monsoon checklist, and printable/SVG Safety I-Card.

## Local Development & Verification

```bash
npm install
npm run dev      # Start Vite dev server on http://localhost:5173/
npm test         # Run unit, component, security & axe-core accessibility suite
npm run build    # TypeScript strict check + Vite production bundle
```

## Live Deployment (Cloudflare Workers)
- **Primary Custom Domain:** `https://nashik-kumbh-2027.dpdns.org/`
- **Workers.dev URL:** `https://nashik-kumbh-mela-2027.karankailashrathod9765.workers.dev/`
- **GitHub Repository:** `https://github.com/karanxrathod/nashik-kumbh-mela-2027`

### Attaching a Custom Domain & Auto-Deploy on Cloudflare
1. In **Cloudflare Dashboard → Compute (Workers) → Create → Import a repository**, connect `karanxrathod/nashik-kumbh-mela-2027` (`wrangler.jsonc` is pre-configured for Workers Static Assets SPA routing, observability, and custom domain bindings).
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
2. Or deploy once directly from your terminal: `npx wrangler login && npx wrangler deploy`.
3. Under **Settings → Domains & Routes**, `nashik-kumbh-2027.dpdns.org` and `www.nashik-kumbh-2027.dpdns.org` are pre-bound via Cloudflare Custom Domains.

## Deploying to Vercel (Alternative)
Import the GitHub repo in Vercel with Framework Preset **Vite** — `vercel.json` is pre-configured with security headers and SPA rewrites.

## Official Notice
Always verify final Tithi schedules, Akhada procession timings, and traffic advisories on the official Maharashtra Government portal: **https://simhasthamahakumbh.maharashtra.gov.in/**
