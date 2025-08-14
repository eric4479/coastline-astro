# Copilot Project Instructions

Concise, project-specific guidance for AI coding agents working on Coastline Astro. Focus on preserving existing architecture, performance, and structured data goals.

## 1. Architecture Overview
- Framework: Astro 5 (server mode with Cloudflare adapter) + Tailwind CSS 3 (typography plugin).
- Output: Hybrid static prerender + server ISR only for API route (`/api/quote`). Build shows `output: "static"` & `mode: "server"` because of adapter.
- Content Model: Astro Content Collections under `src/content/*` (data collections: services, faqs, testimonials, team, benefits, processSteps, stats; content: blog).
- Pages: Under `src/pages/` using `.astro` and some `*.ts` endpoints (e.g., `sitemap.xml.ts`, `robots.txt.ts`, `api/quote.ts`). Dynamic service pages under `services/[slug].astro`.
- Layout & Components: `src/components/layout/BaseLayout.astro` wraps pages adding SEO meta & will be where global structured data is injected. UI atoms in `src/components/ui/` (Logo, Button, ServiceCard). Sections like `Hero.astro`, `TrustSignals.astro` live directly in `components/`.
- Styling: Central Tailwind config `tailwind.config.cjs`; semantic brand palette under `theme.extend.colors.brand.*`. Avoid introducing ad-hoc hex colors—add to palette if needed.

## 2. Key Conventions
- Prefer content collections for structured data; do not hardcode service/testimonial/faq text inside components—query collection entries instead.
- Use Zod (v4) for any runtime validation (API or content ingestion). Existing example: `api/quote.ts`.
- Structured Data (JSON-LD) is emitted via layout or future helper components; reuse existing patterns (LocalBusiness, WebSite, Service, FAQPage, ItemList, HowTo, BreadcrumbList) when adding new schema.
- Navigation active state uses `Astro.url.pathname`; match by prefix for nested paths (update if adding deeper sections).
- Keep accessibility: interactive elements must be buttons (not divs), provide `aria-label` where icon-only.
- Favor semantic colors (e.g., `text-brand-deep`, `bg-brand-cream`) over legacy `brand-primary`/`brand-accent` (those are deprecated—remove only after confirming zero references).

## 3. Performance / SEO Principles
- Critical path minimal: avoid large client scripts; default to zero-JS islands unless necessary.
- Fonts: Google Fonts (Orbitron, Permanent Marker) already preconnected in `BaseLayout`; if adding new fonts, prefer asynchronous load + appropriate `font-display`.
- Images: Currently minimal. If adding hero or gallery images, consider using `<img loading="lazy" decoding="async">` and width/height to prevent CLS. The @astrojs/image integration is removed—reintroduce only if needed and compatible with Astro 5.
- Structured data breadth is a ranking lever—maintain accuracy (no placeholder schema on production pages).

## 4. Build & Dev Workflows
- Install: `npm install`
- Dev: `npm run dev` (Astro dev server).
- Sync content types after schema changes: `npx astro sync` (or let dev/build run it implicitly).
- Build: `npm run build` (runs prerender + server output). Cloudflare adapter warnings about sharp are expected.
- Smoke test: `npm run smoke` runs `scripts/smoke.mjs` to verify collection counts (extend if adding new critical collections).

## 5. API Endpoint Pattern
- File: `src/pages/api/quote.ts` uses Zod schema, honeypot field, timestamp freshness, IP rate limiting (in-memory) and returns JSON. POST only; GET returns 405 (added). Extend by replacing console logging with email/queue send—keep validation first.
- When adding new endpoints, replicate defensive pattern: content-type gating, Zod validation, rate limiting if user-submitted.

## 6. Tailwind & Styling
- Only modify `tailwind.config.cjs` for new design tokens. Use `extend` instead of overwriting defaults.
- Keep components free of magic numbers—prefer spacing/size utilities.
- Typography plugin is enabled; for article/blog content wrap in `prose` classes.

## 7. Adding Blog Content
- Blog collection is type `content`. Each post frontmatter must define: `title`, `description`, optional `published` (defaults false), `tags` array. Gate listing pages to show only `published === true` when implementing blog index logic.

## 8. Deployment Notes
- Cloudflare adapter requires proper KV binding if sessions feature is retained (currently logs a notice). If not using sessions, you may disable that feature (configure adapter) to silence message.
- Avoid introducing Node-only APIs in server code that Workers cannot run (no native fs during runtime; build-time only).

## 9. When Extending Structured Data
- Add new schema via a helper function and inject JSON-LD in `BaseLayout` just once per page. Ensure unique `@id` values and correct `@context` (`https://schema.org`).
- Derive lists (Services, FAQs) directly from collection data so they stay in sync.

## 10. Safe Change Checklist (Before PR / Commit)
1. Run build + smoke: `npm run build && npm run smoke`.
2. Scan output for warnings (collections, adapter). Eliminate new warnings unless justified.
3. Keep bundle JS diff minimal—log rationale if adding client-side script.
4. Ensure new colors or fonts go through configuration not inline.
5. Validate JSON-LD with a structured data testing tool if schema changed.

## 11. Anti-Patterns to Avoid
- Hardcoding repeated data (services/testimonials) in components.
- Adding client JS for simple hover or focus interactions (use CSS).
- Introducing image optimization assumptions relying on sharp at runtime (Cloudflare Workers limitation).
- Mixing legacy and new color tokens arbitrarily.

## 12. Future Upgrade Flags
- Tailwind 4 not yet supported by @astrojs/tailwind (peer mismatch) – revisit once integration updates peer range.
- Consider reintroducing official image optimization once an Astro 5 compatible version fits requirements.

## 13. Quick Reference Key Files
- Layout: `src/components/layout/BaseLayout.astro`
- Tailwind config: `tailwind.config.cjs`
- Content config: `src/content/config.ts`
- API endpoint example: `src/pages/api/quote.ts`
- SEO / Hero examples: `src/components/Hero.astro`, `src/components/ui/Logo.astro`

Adjust these instructions only when actual project practices change (avoid speculative guidance).

## 14. Design Quality & UX Principles
Goal: Preserve a clean, trustworthy, conversion-focused feel matching (and improving upon) the original site while leveraging Astro 5 performance.

Core foundations:
- Layout grid: Use a consistent max-width container (e.g., `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`). Avoid ad‑hoc per‑section widths.
- Vertical rhythm: Prefer Tailwind spacing scale; stick to an 8px (2 Tailwind units) baseline. Common stack: section padding `py-16 md:py-24`.
- Typography: Limit heading levels emphasized per section (usually one H1/H2 + supporting H3s). Use `prose` only for rich article content; keep marketing sections custom‑styled to avoid overly opinionated defaults.
- Color usage: Brand palette only; use neutral grays sparingly to keep emphasis on calls‑to‑action (CTAs). Ensure a minimum 4.5:1 contrast for body text.
- CTAs: Primary (solid brand color), Secondary (outline or subtle variant). Always provide hover + focus-visible states with clear contrast change (e.g., ring or bg shade shift) — no motion required.
- Iconography: Keep SVGs inline for theming. Name icons descriptively; use `aria-hidden="true"` when purely decorative and label the parent.
- Spacing density: Resist squeezing; whitespace communicates quality. If a card feels crowded, increase internal padding before shrinking font size.
- Interaction states: Focus ring must remain visible (do not `outline-none` without equivalent). Provide `:focus-visible` styles consistent across buttons, links.
- Accessibility: Logical heading order per page (no jumping from H1 to H4). Use landmark roles implicitly via semantic tags (`header`, `nav`, `main`, `footer`).
- Imagery (if introduced): Provide defined `width` & `height` attributes (or `aspect-[w/h]`) to prevent CLS; compress offline before committing.

Validation checklist per new/updated section:
1. Single clear primary action? (Yes/No)
2. Heading hierarchy linear? (Yes/No)
3. All text >= 16px base; no cramped line-height (<1.4)?
4. Contrast passes? (Use devtools / axe)
5. Mobile layout retains breathing room (no below 12px gutters)

## 15. Advanced SEO & Structured Data Best Practices
Meta & head hygiene:
- Title: 50–60 chars target; include unique service qualifier first, brand suffix last (e.g., "Spray Foam Insulation | Coastline Energy").
- Description: 140–155 chars; action-oriented, no keyword stuffing.
- Canonical: Add explicit `<link rel="canonical" href={Astro.site + Astro.url.pathname} />` (Astro `site` configured) to prevent parameter duplication.
- Robots: Only disallow non-production experimental routes. Ensure `X-Robots-Tag` not set to `noindex` accidentally.
- Open Graph / Twitter: Provide `og:title`, `og:description`, `og:type`, `og:url`, site-wide fallback image; consider per-service illustrative image later.

Structured Data strategy (JSON-LD aggregated in `BaseLayout`):
- Site-wide: `WebSite`, `Organization` (or `LocalBusiness` if local NAP details available), `SiteNavigationElement` (list top nav links).
- Collection-derived: `ItemList` for Services; `FAQPage` for aggregated FAQs (only if present on that page); `Review` / `Testimonial` schema when testimonials added (must reflect real data — avoid placeholders in production).
- Service pages (future dynamic): Add `Service` schema referencing provider `@id` (Organization) and include `areaServed` if geo service area is known.
- Breadcrumbs: Add `BreadcrumbList` when multi-level paths (e.g., `/services/{slug}`) exist.
- Avoid duplication: Only one `FAQPage` block per page; do not emit the same `Service` object multiple times.

Content & internal linking:
- Each service page links to at least 2 other related services and the contact form.
- FAQs link to related service page where relevant (anchor text natural, not forced keyword stuffing).
- Blog (when expanded) should internally link to service pages contextually (1–2 links per article, no sitewide repetitive footer links for keyword stuffing).

Indexation & crawl:
- Keep XML sitemap updated (`sitemap.xml.ts` already present). Ensure new dynamic pages appended.
- Use `lastmod` dates reflecting file mtime or frontmatter to hint freshness.
- Monitor Google Search Console coverage & Core Web Vitals.

Content quality quick pass rubric:
1. Unique value proposition above the fold? (H1 + supporting subhead)  
2. Scannability: subheadings every ~150–250 words.  
3. Plain-language benefits before technical specs.  
4. FAQ answers < 50 words when possible (featured snippet optimization).  
5. No thin pages (< 200 meaningful words) unless utility pages (contact, etc.).

## 16. Performance & Core Web Vitals Checklist
Targets: LCP < 2.5s, CLS < 0.05, INP < 200ms (beta), TTFB ~ Edge-fast (<200ms regional).

Critical recommendations:
- Zero/Low JavaScript: Keep islands only for future interactive widgets; prefer static markup + CSS.
- Font strategy: Consider self-hosting subset (latin) or using `display=swap`. Preload only a primary weight if removing FOUT is critical; avoid over-preloading.
- CSS: Tailwind JIT output is tree-shaken by Astro build → keep class usage purposeful. Avoid large arbitrary value proliferation.
- Images: Introduce a build-time optimization pipeline only if hero/portfolio images become significant (Cloudflare’s `imageService: 'compile'` or external service). Always set `loading="lazy"` for below-fold images.
- Resource hints: `rel=preconnect` to required origins only (currently Google Fonts). Avoid unnecessary DNS-prefetch duplication.
- Caching: Leverage Cloudflare edge caching for static assets (immutable hashed files). Set high TTL; rely on filename hashing for busting.
- HTML size: Keep inline critical content minimal; avoid embedding large SVG walls if they can be componentized.
- Defer non-critical JSON-LD? No — JSON-LD should remain in head for parsers; but do not inline large data dumps.
- Monitoring: Run Lighthouse (desktop + mobile) and WebPageTest for regressions before deploying major visual changes.

Performance regression guardrails (add to CI later):
- Budget suggestions: JS < 30KB (gz), CSS < 80KB (gz), Total requests initial < 25.
- Lighthouse Performance must remain ≥ 90 on mobile in test environment.

## 17. Upgrade Matrix & Version Blockers
Current dependency set (see `package.json`):
- Astro ^5.12.9 — minor upgrades safe; watch release notes for breaking adapter flags.
- @astrojs/cloudflare ^12.6.3 — keep aligned with Astro major series; verify changelog for adapter mode or experimental flags changes.
- @astrojs/tailwind ^6.0.2 + tailwindcss ^3.4.17 — Tailwind 4 is NOT yet supported because integration peer dependency still targets 3.x; upgrading early would break build or require an unreleased canary. Blocker: peer range mismatch & ecosystem plugin readiness (typography plugin not 4-ready in stable channel).
- @tailwindcss/typography ^0.5.13 — Will release a Tailwind 4 compatible major/minor; wait before bumping core.
- zod ^4.0.17 — Latest major already adopted; minor bumps usually safe.

What is stopping “latest everything”: Primarily Tailwind 4 adoption is gated by the official Astro Tailwind integration peer dependency & plugin ecosystem readiness. Forcing upgrade would mean:
1. Using `--force` to install incompatible versions (risk: build failures / missing utilities).
2. Maintaining custom PostCSS pipeline (undoing integration conveniences).
3. Potential runtime style drift affecting production reliability.

Upgrade watch plan:
1. Monthly (or dependabot) check for @astrojs/tailwind release adding Tailwind 4 peer support.
2. When available: create feature branch → bump tailwindcss + plugins → run `npx @tailwindcss/upgrade` (if provided) → verify class purging & generated size.
3. Run visual regression (Playwright screenshots) to confirm no spacing/typography shifts.

Other forward-looking considerations:
- Image optimization: Re-evaluate once an Astro 5-compatible official solution meets Cloudflare constraints.
- INP improvements: If interactivity grows, introduce partial hydration islands sparingly and consider early adoption of React signals/Preact islands only where justified.

## 18. Recommended Tooling Additions
Add soon:
- ESLint + `@typescript-eslint` (even if mostly .astro) to guard against logic mistakes in endpoints.
- Prettier (format Astro, TS, JSON, MD) + pre-commit hook (lint-staged) for consistency.
- Stylelint (optional) if authoring custom CSS beyond Tailwind utilities.
- GitHub Actions CI: (a) Install (b) `npm run build` (c) `npm run smoke` (d) Lighthouse CI (budget assertions) (e) (future) Playwright visual regression.
- Sitemap validation script to ensure new dynamic slugs appear (extend smoke script).

Example dev dependency additions (future):
```json
"devDependencies": {
  "eslint": "^9.x",
  "@typescript-eslint/parser": "^8.x",
  "@typescript-eslint/eslint-plugin": "^8.x",
  "prettier": "^3.x",
  "eslint-config-prettier": "^9.x",
  "lint-staged": "^15.x"
}
```

Package scripts (proposed):
```json
"lint": "eslint . --ext .js,.ts,.astro",
"format": "prettier --write .",
"ci": "npm run build && npm run smoke"
```

Pre-commit hook (husky or simple `prepare` script) can enforce style & tests pass before push.

## 19. Design Parity & Audit Workflow
Objective: Systematically compare current implementation to original reference (visual & UX) ensuring enhancements did not compromise clarity.

Audit steps:
1. Capture reference screenshots (original) vs current (desktop 1440px, tablet 834px, mobile 390px).
2. Check typography scale: heading sizes, line-heights, letter-spacing (avoid unintended shrink/expansion after Tailwind utility adjustments).
3. Color fidelity: Verify brand tokens map 1:1 to design intention (no unreviewed additions). Run contrast audit.
4. Spacing map: Measure vertical spacing between major sections — enforce consistent pattern (e.g., 4rem/6rem). Consolidate variants.
5. CTA visibility: Primary action appears above fold on hero and near bottom (repeat pattern) without looking spammy.
6. Structured data presence: Validate JSON-LD blocks via Rich Results test for homepage & a service page.
7. Performance snapshot: Lighthouse baseline scores saved (commit CI artifact) to detect regressions later.

Deliverable template for each audit run (store in `/docs/audits/YYYY-MM-DD.md`):
```
## Audit YYYY-MM-DD
Sections Reviewed: Hero, Services Grid, FAQ, Footer
Visual Parity Score (subjective 1-5): 4
Issues:
- [ ] Hero H1 line-height tighter than reference (should be ~1.1)
- [ ] FAQ icons inconsistent stroke width
Actions:
- Adjust H1 class to `leading-tight`
- Normalize icon stroke to 1.5
Performance Summary: LCP 1.9s, CLS 0.01, INP 120ms
SEO Notes: Missing `SiteNavigationElement` schema
```

Adopt a “small diff” philosophy: prefer incremental visual refinements over sweeping restyles that risk regressions.


---
## Appendix A. JSON-LD Helper Pattern
Create small pure functions that return JS objects, then inject once in `BaseLayout`:
```ts
// src/components/seo/schema/serviceList.ts
export function serviceListSchema(services) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.data.title,
        url: `/services/${s.slug}/`
      }
    }))
  };
}
```
In `BaseLayout.astro`:
```astro
// ... gather services ...
const schemas = [ serviceListSchema(services), localBusinessSchema(site) ];
```
Render:
```astro
{schemas.map(o => <script type="application/ld+json" set:html={JSON.stringify(o)} />)}
```
Avoid duplicate `@context` blocks for each tiny fragment—group logically.

## Appendix B. Extending the Smoke Test
File: `scripts/smoke.mjs` (counts collections). To add a new required collection:
```js
check('benefits >= 3', data.benefits.length >= 3);
```
Keep checks boolean & fail fast. Use it to enforce minimum SEO/content thresholds (e.g., at least 1 published blog post before deploy).

## Appendix C. Adding a New Collection
1. Define schema in `src/content/config.ts`:
```ts
const partners = defineCollection({
  type: 'data',
  schema: z.object({ name: z.string(), url: z.string().url(), order: z.number().optional() })
});
export const collections = { ...existing, partners };
```
2. Run `npx astro sync`.
3. Add JSON files under `src/content/partners/*.json`.
4. List them in a component:
```ts
const partners = await getCollection('partners', ({ data }) => true);
```
5. If surfaced in schema, convert to `ItemList` or `Organization` entries.

## Appendix D. Cloudflare Adapter Tweaks
Current config uses sessions KV (warning). To silence if unused:
```ts
import cloudflare from '@astrojs/cloudflare';
export default defineConfig({ adapter: cloudflare({ mode: 'directory', imageService: 'compile', experimental: { sessions: false } }) });
```
Use `imageService: 'compile'` if you re-enable image optimization during build (no sharp at runtime). Avoid Node APIs (fs, crypto random legacy) in runtime paths.

## Appendix E. Blog Publishing Gating Example
Listing page pattern:
```ts
import { getCollection } from 'astro:content';
const posts = (await getCollection('blog')).filter(p => p.data.published);
```
In template:
```astro
{posts.length === 0 ? <p>No articles yet.</p> : posts.map(p => <a href={`/blog/${p.slug}/`}>{p.data.title}</a>)}
```
Draft workflow: keep `published: false` until content + meta description finalized; smoke test can assert at least 1 published post before prod.

---
**Update Policy:** Keep appendices aligned with actual implementations; remove sections if deprecated.
