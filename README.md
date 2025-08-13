# Coastline Astro

Rebuild of the Coastline Spray Foam site with a focus on performance, semantic clarity, and durable SEO foundations.

## Stack
- Astro (static output)
- Tailwind CSS (utilities + typography)
- Content Collections: `services`, `faqs`, `testimonials`, `team`, `blog` (future), plus `benefits`, `processSteps`, `stats`
- Zod validation (schema safety)
- Structured Data helpers (JSON-LD): LocalBusiness, WebSite, Service, FAQPage, ItemList, HowTo, BreadcrumbList

## Content Model
| Collection | Purpose | Key Fields |
|------------|---------|-----------|
| services | Service offerings | title, slug, summary, order |
| faqs | Questions & answers | question, answer |
| testimonials | Social proof quotes | author, quote, location |
| team | Team bios | name, role, bio |
| benefits | Value propositions | name, description, icon, order |
| processSteps | Installation workflow | title, description, order |
| stats | Qualitative outcomes | label, description, order |
| blog | Long-form content (future) | title, description, published, tags |

## Structured Data Flags
Set on pages via `BaseLayout` / `SEO` props:
- `includeServicesSchema` + `services`
- `includeFaqSchema` + `faqs`
- `includeBenefitsSchema` + simplified benefits array
- `includeHowToSchema` + simplified processSteps array

Always emitted: WebSite + LocalBusiness.

## Slug & Redirect Strategy
Service slugs updated for clarity (`spray-foam-insulation`, `blown-in-insulation-upgrades`, `attic-air-sealing`). Legacy slugs redirected in `public/_redirects`.

## Build Note
Previously encountered missing data module emission with experimental `contentCollectionCache`; removed the flag to stabilize builds.
# Coastline Astro

Rebuild of the Coastline Spray Foam site with a focus on performance, semantic clarity, structured data breadth, and Cloudflare-friendly static delivery.

## Smoke Test
After any content change:
```bash
npm run build
| testimonials | Social proof quotes | author, quote, location, rating? |
npm run smoke
```
Script: `scripts/smoke.mjs` (counts entries for core collections; exits non‑zero on error).
npx astro sync
npm run dev
```
Open http://localhost:4321

## Deployment (Cloudflare Pages)
Build command: `npm run build`
## Build Notes
1. Previously encountered missing data module emission with experimental `contentCollectionCache`; removed the flag to stabilize builds.
2. Image optimization currently uses a gradient hero placeholder component (`Hero.astro`). Swap in a real asset under `src/assets/hero` and optionally adopt responsive `<Image />` sources.
Output directory: `dist`

## Form Endpoint Hardening
## Smoke Test
Enhanced to validate testimonial directory and warn if no ratings present; now also checks blog collection. After any content change:
`/api/quote` includes honeypot, timestamp freshness check, and IP rate limiting. Extend with mailer / CAPTCHA before production.

## Roadmap
- Image optimization & responsive sources
- Blog publishing workflow & author schema
- Gallery & enhanced testimonial presentation (Review schema)
- Optional on-site search (then add SearchAction in WebSite JSON-LD)
- Accessibility & performance automated audits


Add a `_headers` file (planned) for security & caching best practices. For previewing with Cloudflare Workers (e.g., visit logging / A/B before DNS cutover), a sample Worker script will be placed in `workers/visit-logger.js` (planned) – bind analytics store or KV later if needed.
## License
Proprietary – internal company project.
## Roadmap (Next Additions)
- Real hero photograph + responsive transformations
- Security headers `_headers` file
- Cloudflare Worker visit logging example
- Review / AggregateRating schema (derive from testimonial ratings)
- Optional on-site search (then enable WebSite SearchAction JSON-LD)
- Accessibility & performance automated audits
