# Nashik Kumbh Mela 2027 — Pilgrim Almanac & Interactive Planner

A production-ready, accessible, frosted-glass web application (Landing Page `/` + 6-Step Interactive Planner `/planner`) for the **Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027** (`31 Oct 2026 – 24 Jul 2028`).

## Highlights
- **Landing Page (`/`) & 6-Step Dashboard (`/planner`)**: Order-of-operations planning flow covering Dates, Dual-Corridor Atlas (`Ramkund` vs `Kushavarta Tirth`), 7 Stay Zones, Budget Estimator (`INR / USD / GBP / EUR`), Itinerary Builder (`2N/3D`, `3N/4D`, `4N/5D`), Reach & Park-and-Ride, Monsoon Checklist, and Printable Safety I-Card.
- **Technical SEO & AI Search Optimization (GEO)**: Comprehensive Open Graph, Twitter Cards, JSON-LD `@graph` (`Event`, `WebApplication`, `FAQPage`, `HowTo`), `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `public/llms-full.txt`.
- **Security Hardening (`vercel.json` + client utilities)**: Strict Content-Security-Policy, HSTS, X-Frame-Options `DENY`, XML/SVG escaping, validated `localStorage`, and `noopener noreferrer` links.
- **Accessibility & Automated Testing**: WCAG 2.1 AA keyboard navigation, ARIA tablists, explicit form labels, `prefers-reduced-motion` support, and automated Vitest + Testing Library + `axe-core` audit.

## Local Development & Verification

```bash
npm install
npm run dev      # Start Vite dev server on http://localhost:5173/
npm test         # Run unit, component, security & axe-core accessibility suite
npm run build    # TypeScript strict check + optimized Vite production bundle
```

## Deploying to Vercel
1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Vite** — `vercel.json` is already configured with headers and SPA routing).
3. Update the placeholder domain `https://nashik-kumbh-mela-2027.vercel.app` inside `index.html` (canonical/OG tags) and `public/sitemap.xml` once your Vercel production URL is assigned, then submit `sitemap.xml` in Google Search Console.

## Official Notice
Always verify final Tithi schedules, Akhada procession timings, and traffic advisories on the official Maharashtra Government portal: **https://simhasthamahakumbh.maharashtra.gov.in/**
