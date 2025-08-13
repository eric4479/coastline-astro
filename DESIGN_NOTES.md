# Design Notes (Initial Parity Phase)

## Source Reference
Production site: https://coastlinesprayfoam.com (used for palette + layout inspiration; enhancements layered for performance & SEO).

## Palette Extracted from Logo SVG
| Token | Hex | Intended Usage |
|-------|-----|----------------|
| brand-cream | #FDF7EA | Base background, soft sections |
| brand-teal | #9BBFC4 | Accent surfaces / cards |
| brand-tealMuted | #9DBABD | Subtle alt backgrounds |
| brand-sky | #5AC1DA | Primary CTA / interactive highlight |
| brand-grayBlue | #A2B8B9 | Neutral text on light backgrounds |
| brand-aqua | #8BB2B8 | Secondary buttons / hovers |
| brand-aquaMuted | #92B9BF | Borders, subtle dividers |
| brand-ocean | #7AB0BB | Heading alt / emphasized copy |
| brand-deep | #6BA6B3 | Footer / high-contrast bands |

Legacy tokens retained: `brand.primary`, `brand.accent`, `brand.dark` (will deprecate once all components migrated).

## Typography
Requested brand fonts:
- Display / Logo: "Azonix" (wide geometric)
- Script Accent (subtitle / occasional emphasis): "Another Danger" (rough marker script)

Status: Using open-source performance fallbacks first:
- Display: Orbitron (subset weights 500–700) as stand‑in for Azonix; will replace with licensed self-host if provided.
- Script: Permanent Marker as stand‑in for Another Danger (reduces licensing risk, predictable load).

Performance tactics:
- `preconnect` to fonts domains; single stylesheet request.
- `font-display: swap` via Google Fonts to avoid FOIT; minimal CLS because similar fallback width.
- Will subset & self-host if final brand fonts approved to eliminate external request.

## Components Added
- `Logo.astro`: Inline raw SVG for zero layout shift and color control.
- `Header.astro`: Sticky, translucent, accessible mobile toggle (no JS framework; minimal inline script).
- `Footer.astro`: High contrast band with CTA and semantic grouping.
- `BaseLayout.astro`: Integrated header/footer, shifted body background to brand cream, brand text color.

## Planned Enhancements
1. Typography integration (self-hosted or Google Fonts subset) with `font-display: swap` and preconnect.
2. Add utility classes for gradient hero derived from palette (cream → sky → deep).
3. Refactor old brand tokens usage to new semantic tokens (search for `brand-accent`, `brand.primary`).
4. Create button component variants (primary / secondary / subtle) for consistency.
5. Add dark-mode optional inversion (low priority; brand style appears light-forward).
6. Lighthouse + Web Vitals pass post-font integration (ensure no layout shift, subset fonts).

## Performance & SEO Considerations
- Inline SVG avoids extra request; ensure it's sized via CSS to prevent layout reflow.
- Added canonical URL & theme-color; preconnect for fonts.
- Sticky header uses backdrop-filter; confirm fallback color is opaque enough for contrast (WCAG check on scroll backgrounds upcoming).
- Navigation links are plain anchors for crawlability (no client-side router override needed yet).
- Future: Add `aria-current="page"` logic in header based on `Astro.url.pathname` for accessibility.
- Consider preloading critical hero image (when real asset available) with `fetchpriority="high"`.

## Open Questions / Inputs Needed
- Confirm license / distribution allowance for Azonix & Another Danger for web embedding.
- Provide any spacing scale preferences beyond Tailwind defaults.
- Provide brand imagery style (photography vs vector pattern) to tune hero & section dividers.

---
_Last updated: 2025-08-13_
