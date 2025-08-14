import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Dynamic Open Graph SVG for service detail pages
// Generates a branded social card using service title & summary

const BG = '#0f2c36';
const FG = '#FDF7EA';
const ACCENT = '#5AC1DA';

function sanitize(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = async ({ params }) => {
  const { slug } = params;
  if (!slug) {
    return new Response('Missing slug', { status: 400 });
  }
  const services = await getCollection('services');
  const service = services.find(s => s.data.slug === slug);
  if (!service) {
    return new Response('Not found', { status: 404 });
  }
  const title = sanitize(service.data.title);
  const summary = sanitize(service.data.summary || 'Professional Spray Foam & Insulation Service');

  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${title} Open Graph Image">\n  <defs>\n    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">\n      <stop offset="0%" stop-color="${BG}" />\n      <stop offset="100%" stop-color="#143946" />\n    </linearGradient>\n  </defs>\n  <rect width="1200" height="630" fill="url(#g)" />\n  <rect x="40" y="40" width="1120" height="550" rx="28" fill="${BG}" stroke="${ACCENT}" stroke-width="4" />\n  <text x="80" y="210" font-family="'Orbitron', system-ui, sans-serif" font-size="86" font-weight="700" fill="${FG}" letter-spacing="1">\n    ${title}\n  </text>\n  <text x="80" y="300" font-family="'Permanent Marker','Segoe UI',sans-serif" font-size="42" fill="${ACCENT}">\n    Coastline Energy\n  </text>\n  <text x="80" y="380" font-family="system-ui, Arial, sans-serif" font-size="34" fill="${FG}" opacity="0.92">\n    ${summary}\n  </text>\n  <text x="80" y="470" font-family="system-ui, Arial, sans-serif" font-size="30" fill="${ACCENT}" opacity="0.85">/services/${slug}/</text>\n  <circle cx="1080" cy="110" r="60" fill="none" stroke="${ACCENT}" stroke-width="6" />\n  <circle cx="1030" cy="160" r="30" fill="none" stroke="${ACCENT}" stroke-width="4" />\n  <circle cx="1095" cy="185" r="18" fill="${ACCENT}" opacity="0.5" />\n  <style><![CDATA[text{paint-order:stroke; white-space:pre;}]]></style>\n</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800'
    }
  });
};

// This route must be dynamic (no prerender) so newly added services work instantly without rebuild
export const prerender = false;
