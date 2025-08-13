# Coastline Astro

Astro-based rebuild of the Coastline Spray Foam site.

## Stack
- Astro (static output for now)
- Tailwind CSS
- Content Collections (services, faqs, testimonials, team, blog draft)
- Zod validation (forms & collections)

## Local Development
```bash
npm install
npx astro sync
npm run dev
```
Open http://localhost:4321

## Deployment (Cloudflare Pages)
Set project root to this repository root.
Build command: `npm run build`
Output directory: `dist`

If you later switch to server output (for dynamic functions) update `astro.config.mjs` and Cloudflare preset.

## Form Endpoint
`/api/quote` currently logs validated submissions. Replace with a Cloudflare Worker/Email service later.

## TODO
- Service detail pages
- Structured data (JSON-LD)
- Image optimization pipeline
- AI blog generation workflow
- Gallery & testimonials section enhancements

## License
Proprietary – internal company project.
