# Coastline Astro

Rebuild of the Coastline Spray Foam site with a focus on performance, semantic clarity, and durable SEO foundations.

## Stack
- Astro (static output)
- Tailwind CSS (utilities + typography)
- Content Collections: `services`, `faqs`, `testimonials`, `team`, `blog`, `benefits`, `processSteps`, `stats`, `partners`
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
| blog | Long-form content | title, description, published, tags, pubDate, updatedDate, author |
| partners | Affiliation logos/links | name, url, order |

## Structured Data Flags
Set on pages via `BaseLayout` / `SEO` props:
- `includeServicesSchema` + `services`
- `includeFaqSchema` + `faqs`
- `includeBenefitsSchema` + simplified benefits array
- `includeHowToSchema` + simplified processSteps array
- `includePartnersSchema` + `partners`
- `includeWebsiteSearchAction` (adds SearchAction potentialAction)
- `includeAggregateRatingSchema` + `testimonials` (derives AggregateRating from ratings)

Always emitted: WebSite + LocalBusiness + SiteNavigation (deduped).

## Slug & Redirect Strategy
Service slugs updated for clarity (`spray-foam-insulation`, `blown-in-insulation-upgrades`, `attic-air-sealing`). Legacy slugs redirected in `public/_redirects`.

## Build Note
Previously encountered missing data module emission with experimental `contentCollectionCache`; removed the flag to stabilize builds.
# Coastline Astro

Rebuild of the Coastline Spray Foam site with a focus on performance, semantic clarity, structured data breadth, and Cloudflare-friendly static delivery.

## Dev Tooling & Verification
Scripts:
```bash
npm run lint               # ESLint (Astro + TS) with Prettier integration
npm run format             # Prettier write
npm run check:format       # Prettier check
npm run smoke              # Content thresholds & sanity checks
npm run build:search-index # Generate public/search-index.json from published blog posts
```
Typical local validation loop:
```bash
npm run build:search-index && npm run build && npm run smoke
```
Smoke script enforces minimum counts and warns on: no published blog post, testimonial ratings missing.

## Deployment (Cloudflare Pages)
Build command: `npm run build`
## Build Notes
1. Experimental `contentCollectionCache` removed earlier to avoid intermittent missing module emission.
2. Image optimization deferred (no heavy imagery yet). Add responsive `<img loading="lazy">` with defined width/height when introducing assets.
3. Search index generation is manual (run script) to keep build deterministic; can be hooked into prebuild later.
Output directory: `dist`.

## Form Endpoint Hardening
## Smoke Test & API
Smoke test: validates collection thresholds (services, faqs, etc.), ensures at least one published blog post, and warns if testimonials lack numeric ratings (affects AggregateRating schema).

`/api/quote` hardening: honeypot, timestamp freshness (anti-replay), basic in-memory IP rate limiting, Zod validation. Extend with email queue or CAPTCHA before production.

## Search (Initial)
`scripts/build-search-index.mjs` builds `public/search-index.json` with compact entries (title, description, snippet, tags) sourced from blog posts, service summaries, and FAQs. Page `/search` performs client-side filtering with minimal JavaScript (no framework island) and displays type badges. Ranking: simple term frequency + title boost.

SearchAction JSON-LD is now enabled by default in `BaseLayout` (can be disabled via `includeWebsiteSearchAction={false}` if needed).

## Roadmap (Condensed / Updated)
- Replace fallback logo with final optimized SVG asset.
- Dark-mode logo refinement & token contrast QA.
- Review schema objects for testimonials IMPLEMENTED (plus AggregateRating).
- Unified search now indexes services & FAQs (initial blog-only phase completed & expanded) with SearchAction enabled.
- CI workflow (lint, build, smoke, potential Lighthouse budget) – pending.
- Structured data validation script in CI.
- Optional email integration for quote API.
- Accessibility & performance automated audits (axe + Lighthouse CI).


For previewing with Cloudflare Workers (visit logging / A/B before DNS cutover), a sample Worker script may be added later – bind analytics store or KV as needed.
 
## Security Headers
`public/_headers` provides CSP (self + Google Fonts), HSTS, Permissions-Policy, cache control (immutable hashed assets vs. shorter HTML TTLs). Adjust if adding third-party resources.

## License
Proprietary – internal company project.
