# Theming & Neumorphic Design

This project now supports two presentational modes: classic (default) and neo (neumorphic) controlled by a `data-theme` attribute on `<html>`.

## Architecture
- Early inline script in `BaseLayout.astro` sets `data-theme` before first paint from `localStorage('theme')`.
- A global function `window.__setTheme(theme)` updates attribute + persists preference.
- `ThemeToggle.astro` is a zero-hydration control that calls the global setter.
- CSS variables live in `globals.css` under `:root` (classic) and `html[data-theme='neo']` (neo overrides).

## Core Tokens (CSS Variables)
- `--surface-bg`, `--surface-alt`, `--surface-border`, `--surface-text`
- Accent: `--surface-accent`, `--surface-accent-contrast`
- Shadows: `--neo-shadow-out`, `--neo-shadow-in`
- Shape: `--radius-neo`
- Motion: `--transition-press`

## Utility Classes
- `.neo-surface`: Elevated outer surface (rounded, dual shadow)
- `.neo-surface-inset`: Inset style (inner shadow)
- `.neo-btn` / `.neo-btn-accent`: Button styles with press animation
- `.theme-toggle-switch`: Minimal toggle pill used by the ThemeToggle component

## Surface Component
`src/components/ui/Surface.astro` provides a minimal wrapper to standardize applying surface variants while allowing semantic tags.

## Tailwind Extensions
Added in `tailwind.config.cjs`:
- `boxShadow`: `neo-sm`, `neo`, `neo-inset`
- `borderRadius.neo`
- `transitionTimingFunction.neo-press`
- `scale.98` (used for active press states where needed)

## Applying Neumorphism
Prefer selective usage to maintain hierarchy:
1. Key card collections (services, benefits, stats, testimonials)
2. Process step numerals use `neo-surface-inset` for differentiation
3. Avoid wrapping entire page in a surface—reserve surfaces for distinct modules

## Accessibility & Contrast
Even with soft shadows, maintain sufficient text contrast (4.5:1 for body). Token choices ensure base text remains dark on light backgrounds. For any new accent surfaces, verify contrast with a tool (e.g. axe or Lighthouse).

## Adding a New Variant
1. Extend CSS variables or add a new utility in `globals.css`.
2. (Optional) Expand `Surface.astro` to accept new variant name.
3. Use semantic naming (e.g. `warning`, `promo`) rather than presentational (`yellow-box`).

## Dark Mode?
The current design focuses on light themes only. A future dark mode could layer additional overrides under `html[data-theme='dark']` without disrupting `neo` vs `classic` (treat them orthogonally or combine as `data-theme="neo dark"`).

## Performance Notes
- Pure CSS approach, no framework hydration.
- Shadow usage kept reasonable to limit repaint cost; large lists should paginate if growth leads to performance concerns.

## Testing Checklist
Before merging visual changes:
- [ ] Build + smoke pass
- [ ] No Lighthouse performance regression (> 2-3 points)
- [ ] Focus styles still visible on interactive surfaces
- [ ] JSON-LD blocks unaffected (verify `BaseLayout` output)

## Future Enhancements
- Introduce motion-reduced variants (respect `prefers-reduced-motion`) by disabling scale transform.
- Add a subtle focus ring utility that harmonizes with neumorphic elevation.
