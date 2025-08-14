#!/usr/bin/env node
/* eslint-env node */
/* global process */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

// Simple unified search index generator (blog, services, faqs).
// Produces a compact JSON file with minimal fields for client-side filtering.
// Intentionally excludes full article body / long answers to keep payload small.

const blogDir = path.resolve('src/content/blog');
const servicesDir = path.resolve('src/content/services');
const faqsDir = path.resolve('src/content/faqs');
const outDir = path.resolve('public');
const outFile = path.join(outDir, 'search-index.json');

/** Normalize a string for naive relevance scoring */
function normalize(str = '') {
  return str.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

const entries = [];
if (fs.existsSync(blogDir)) {
  for (const f of fs.readdirSync(blogDir)) {
    if (!/\.(md|mdx)$/i.test(f)) continue;
    const filePath = path.join(blogDir, f);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(raw);
    if (!data || data.published === false) continue; // skip drafts

    const slug = f.replace(/\.(md|mdx)$/i, '');
    const title = data.title || slug;
    const description = data.description || '';
    const tags = Array.isArray(data.tags) ? data.tags : [];
    const pubDate = data.pubDate || data.date || null;
    const updatedDate = data.updatedDate || null;
    // Extract first 40 words for preview snippet.
    const text = content.replace(/`{3}[\s\S]*?`{3}/g, ' ') // remove fenced code blocks
      .replace(/`[^`]*`/g, ' ') // inline code
      .replace(/<[^>]+>/g, ' ') // html tags
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'); // markdown links => text
    const words = text.split(/\s+/).filter(Boolean).slice(0, 40);
    const snippet = words.join(' ');

    entries.push({
      type: 'blog',
      slug,
      url: `/blog/${slug}/`,
      title,
      description,
      tags,
      pubDate,
      updatedDate,
      snippet,
      n: normalize(`${title} ${description} ${tags.join(' ')} ${snippet}`)
    });
  }
}

// Services
if (fs.existsSync(servicesDir)) {
  for (const f of fs.readdirSync(servicesDir)) {
    if (!/\.json$/i.test(f)) continue;
    const raw = JSON.parse(fs.readFileSync(path.join(servicesDir, f), 'utf-8'));
    if (!raw.title) continue;
    const slug = f.replace(/\.json$/i, '');
    entries.push({
      type: 'service',
      slug,
      url: `/services/${slug}/`,
      title: raw.title,
      description: raw.summary || '',
      snippet: raw.summary || '',
      n: normalize(`${raw.title} ${raw.summary || ''}`)
    });
  }
}

// FAQs
if (fs.existsSync(faqsDir)) {
  for (const f of fs.readdirSync(faqsDir)) {
    if (!/\.json$/i.test(f)) continue;
    const raw = JSON.parse(fs.readFileSync(path.join(faqsDir, f), 'utf-8'));
    if (!raw.question) continue;
    const slug = f.replace(/\.json$/i, '');
    // Keep answer snippet short
    const answer = (raw.answer || '').split(/\s+/).slice(0, 30).join(' ');
    entries.push({
      type: 'faq',
      slug,
      url: `/faq/#${slug}`,
      title: raw.question,
      description: answer,
      snippet: answer,
      n: normalize(`${raw.question} ${answer}`)
    });
  }
}

// Write compact index (pretty for repo readability; can minify later if desired)
const payload = {
  generated: new Date().toISOString(),
  count: entries.length,
  entries
};
fs.writeFileSync(outFile, JSON.stringify(payload, null, 2));
process.stdout.write(`Search index written: ${outFile} (${entries.length} entries)\n`);
