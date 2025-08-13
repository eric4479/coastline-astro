# E-E-A-T / Trust & Credibility Strategy

This document summarizes current and planned signals implemented in the Astro site to support Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T) and broader quality / helpful content guidelines.

## Implemented Signals

### Technical / Structural
- Canonical URLs + accurate `site.url` config
- Structured Data: LocalBusiness, Service (services collection), FAQ (FAQ page), BreadcrumbList (service detail pages)
- Fast static delivery (Astro static output) and minimal render blocking assets
- System font stack (no remote font latency / privacy issues)

### Content & Entity Alignment
- Accurate business name, phone, email displayed in header/footer & Trust section
- Service taxonomy: separate service detail pages with descriptive titles
- FAQ content marked up as `FAQPage`
- TrustSignals component surfaces operational transparency & expertise claims

### User Protection & Quality
- Contact form hardened: honeypot, timestamp freshness check, rate limiting (basic in-memory) to reduce spam/noise
- Clear contact pathways (phone / email) in multiple site locations

## Planned / Future Enhancements
| Priority | Enhancement | Benefit | Approach |
|----------|-------------|---------|----------|
| High | Add testimonial collection & structured data (Review / AggregateRating) | Social proof & trust | Content collection + JSON-LD injection (only if authentic) |
| High | Location / service area page | Local relevance | Create `/service-area/` page with county coverage and internal links |
| Medium | Project/Gallery with before-after images | Demonstrate expertise | Add content collection with images + captions, lazy-loaded |
| Medium | Team member bios (Experience) | Human entity signals | Expand `team` collection with credentials / years experience |
| Medium | Licensing & insurance badges (verifiable) | Trust / compliance | Add verified license numbers; avoid fake seals |
| Low | Accessibility statement page | Inclusion / trust | Static page referencing WCAG intent & contact for issues |
| Low | Privacy & data handling page | Transparency | Clarify form data retention & processing |

## E-E-A-T Mapping
- Experience: Team bios, project gallery (planned), years of operation references
- Expertise: Detailed service descriptions, FAQ explanations, adherence to building science practices
- Authoritativeness: Consistent NAP (Name/Address/Phone) data, potential industry affiliations (add when verified)
- Trustworthiness: Clear contact info, form protections, transparent service descriptions, future privacy & accessibility pages

## Content Governance Checklist
- Each new service page: unique meta description, h1, ~150-300 words explanatory copy, optional illustrative image with descriptive alt text.
- Avoid duplicate boilerplate across pages; favor specific use-case details (residential attic vs commercial roof deck).
- Periodically validate structured data with Google Rich Results Tester.
- Keep business contact info consistent across site + external citations (future local SEO step).

## Anti-Pattern Watchlist
- No doorway pages targeting thin keyword variants without substantive unique value.
- Avoid exaggerated unsupported claims ("cut bills 70%") without verifiable evidence.
- Do not add synthetic reviews; only publish real customer feedback with consent.

## Maintenance Cadence
| Interval | Task |
|----------|------|
| Quarterly | Audit structured data validity & coverage |
| Quarterly | Refresh FAQ with emerging homeowner questions |
| Bi-annually | Review service descriptions for new techniques/materials |
| Continuous | Remove or consolidate underperforming thin pages |

---
_Last updated: ${new Date().toISOString().split('T')[0]}_
