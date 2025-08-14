import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site'; // site meta (url)

export const GET: APIRoute = async () => {
  const services = await getCollection('services');
  const faqs = await getCollection('faqs');
  const blog = await getCollection('blog');
  const base = site.url?.replace(/\/$/, '') || 'https://www.example.com';
  const staticPages = ['', 'services/', 'about/', 'contact/', 'faq/'];

  const entries: { loc: string; lastmod?: string }[] = [];
  // Static pages
  for (const p of staticPages) entries.push({ loc: `${base}/${p}` });
  // Services
  for (const s of services) {
    const lastmod = (s.data.updatedDate instanceof Date) ? s.data.updatedDate.toISOString() : undefined;
    entries.push({ loc: `${base}/services/${s.data.slug}/`, lastmod });
  }
  // Blog (published only)
  for (const post of blog.filter(p => p.data.published)) {
    entries.push({ loc: `${base}/blog/${post.slug}/`, lastmod: post.data.updatedDate?.toISOString() || post.data.pubDate?.toISOString() });
  }

  // De-dupe just in case
  const seen = new Set<string>();
  const deduped = entries.filter(e => { if (seen.has(e.loc)) return false; seen.add(e.loc); return true; });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    deduped.map(e => `<url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('') +
    `</urlset>`;

  return new Response(xml, { status: 200, headers: { 'content-type': 'application/xml' } });
};
