# Migration Notes: spray-foam-website -> coastline-astro

This document reconstructs and formalizes the migration from the legacy repository [`eric4479/spray-foam-website`](https://github.com/eric4479/spray-foam-website) to this streamlined Astro rebuild.

## 1. Source & Target Overview
| Aspect | Old Repo (`spray-foam-website`) | New Repo (`coastline-astro`) |
|--------|---------------------------------|------------------------------|
| Structure | Mixed static HTML + `astro-website/` Astro subfolder + JS/CSS assets | Pure Astro project at root |
| Styling | Custom CSS + Bootstrap in Astro layouts | Tailwind CSS (utility-first) |
| Content | Hand-authored HTML pages + partial Astro pages + ad‑hoc JSON-LD scripts | Astro Content Collections (`/content/{services,faqs,team,testimonials,blog}`) validated with Zod |
| Navigation | Unified via `assets/js/unified-navigation.js` (documented in DEPLOYMENT-CHECKLIST) | Layout-driven (`BaseLayout.astro`) + componentized cards |
| SEO | Manual meta tags + structured data scripts in JS | Planned: structured data (TODO) + sitemap generator (`sitemap.xml.ts`) |
| Deployment | Cloudflare Pages (mixed root + astro-website build) | Cloudflare Pages (static output) |
| Forms | (Legacy form handling / not standardized) | `/api/quote` endpoint placeholder (logs only) |
| Images | Manual optimization + gallery script | Pending image pipeline (TODO) |

## 2. Discovered Migration References (Old Repo)
Although no explicit `MIGRATION.md` exists in the legacy repo, the following documents contain related context:
- `RECENT-MAJOR-CHANGES.md` – Sections: "ASTRO WEBSITE DEVELOPMENT", "TECHNICAL SUMMARY" (files added / modernized pages). 
- `DEPLOYMENT-CHECKLIST.md` – Notes on unified navigation, redirects, styling parity between legacy HTML and Astro blog, and resolved issues (e.g. redirect loop fix).
- `navigation-template.html` – Comment block enumerating completed / pending pages for unification.

No direct step-by-step export/import notes were found—migration knowledge was implicit.

## 3. Page / Route Mapping
| Legacy Page / Path | New Astro Equivalent | Status |
|--------------------|----------------------|--------|
| `index.html` | `/pages/index.astro` | Migrated (rewritten with Tailwind + content cards) |
| `services.html` | `/pages/services/index.astro` (was multi-section page in legacy) | Rebuilt (still expanding service detail pages) |
| `service-areas.html` | (Not yet ported) – could become `/pages/areas/index.astro` or content-driven | Pending |
| `about.html` | `/pages/about/index.astro` | Migrated |
| `contact.html` | `/pages/contact/index.astro` | Migrated (form endpoint still stub) |
| `blog.html` / `astro-website/src/pages/blog.astro` | Future: dynamic blog using content collections | In progress (only `welcome.mdx` placeholder) |
| `faq.html` | `/pages/faq/index.astro` + JSON content in `/content/faqs` | Migrated (structured data pending) |
| `gallery.html` | (Not yet ported) | Pending |
| `cost-calculator.html` | (Not yet ported) | Pending |
| `hurricane-preparation.html` | (Not yet ported) | Pending |
| `new-to-florida-guide.html` | (Not yet ported) | Pending |
| `service detail HTML blocks` | `/content/services/*.json` | Migrated to structured content |
| Phone / email hard-coded across pages | Centralized in `site.ts` (placeholders currently) | Needs real values & single source |

## 4. Content Model Evolution
Old site scattered service descriptions, FAQs, testimonials in raw HTML. New site centralizes domain entities via content collections:
- Services (`/content/services/*.json`) – title, slug, summary + (future) body / pricing / benefits
- FAQs (`/content/faqs/*.json`)
- Team (`/content/team/*.json`)
- Testimonials (`/content/testimonials/*.json`)
- Blog (`/content/blog/*.mdx`) – currently one starter file

Benefits: validation with Zod, future MDX rendering, easier expansion & programmatic SEO (schema, sitemaps, feeds).

## 5. Redirects & Legacy URL Strategy
`public/_redirects` contains a placeholder comment only:
```
# Legacy HTML to clean routes (add more as needed)
```
Recommended additions (example syntax for Cloudflare Pages / Netlify-compatible):
```
/service-areas     /areas           301
/cost-calculator   /tools/cost      301
/hurricane-preparation /guides/hurricane 301
/new-to-florida-guide /guides/new-to-florida 301
/blog.html         /blog            301
/services.html     /services        301
/contact.html      /contact         301
/about.html        /about           301
```
(Adjust paths once target routes are implemented.)

## 6. Outstanding Migration Tasks
| Task | Rationale | Priority |
|------|-----------|----------|
| Replace placeholders in `site.ts` (url, phone, email) | Consistent contact & schema accuracy | High |
| Implement structured data (JSON-LD) for services, FAQs, organization | Preserve / improve SEO parity with legacy scripts | High |
| Add image optimization pipeline (Astro `<Image/>` or Sharp + responsive sets) | Performance & Core Web Vitals | High |
| Build service detail pages (dynamic `[slug].astro`) | Deep content & internal linking | High |
| Implement blog listing & MDX rendering | Content marketing continuity | Medium |
| Port cost calculator & guides as content-driven pages | Maintain legacy value pages | Medium |
| Gallery page with optimized images & lazy loading | Visual trust & conversion | Medium |
| Contact form backend (Worker / email service) | Lead capture functioning | Medium |
| Add 301 redirects for legacy HTML paths | Preserve SEO equity & external links | High |
| Automated sitemap + RSS feed | Discoverability & freshness signals | Medium |
| Testimonials & team listing components | Social proof & trust | Medium |

## 7. Technical Differences & Refactors
- CSS Strategy: Bootstrap + bespoke CSS → Tailwind utilities (simplifies custom CSS surface area).
- Layout: Replaced monolithic `Layout.astro` from legacy subfolder with `BaseLayout.astro` + specialized UI components (`ServiceCard.astro`, etc.).
- Data Flow: Hard-coded markup → JSON/MDX content collections enabling build-time generation.
- API: Introduced `/api/quote` (serverless function placeholder) to unify form handling vs scattered form posts.
- Build: Still static (`output: "static"`); potential upgrade to hybrid/server for dynamic forms / auth later.

## 8. Suggested Next Steps (Process)
1. Confirm canonical production domain & update `site.ts` and `astro.config.mjs`.
2. Draft and implement redirect map; deploy & verify (curl / analytics).
3. Implement service detail route generator from content collection.
4. Add JSON-LD helpers (organization, service, FAQ, breadcrumb) injected per page.
5. Migrate remaining legacy value pages (guides, calculator) as MDX or structured pages.
6. Establish image pipeline (optimize legacy assets, add widths, lazy loading).
7. Wire form submission to Worker → Email + basic spam checks (honeypot / rate limit).
8. Add automated tests (build integrity & a11y smoke via Astro + Playwright optional).

## 9. Verification Checklist (Post-Migration Acceptance)
| Check | Method |
|-------|--------|
| All legacy key URLs 301 to new equivalents | curl / browser dev tools | 
| Metadata parity (titles, descriptions) | Diff old vs new SERP preview | 
| Structured data valid | Rich Results Test | 
| Lighthouse performance ≥ legacy | Lighthouse CI / PageSpeed | 
| Form submissions deliver email | Test environment logs | 
| Sitemap & robots accessible | HTTP 200 fetch | 
| No console errors | Browser dev tools | 

## 10. Historical Gap
Because explicit migration notes were not preserved during the transition, this document serves as the reconstructed record. Any additional institutional knowledge should be appended here.

---
Generated retroactively (date of creation in new repo) to prevent future knowledge loss. Update as tasks are completed.
