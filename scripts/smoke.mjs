#!/usr/bin/env node
/* eslint-env node */
/* global console, process */
import fs from 'node:fs';
import path from 'node:path';

// Minimum thresholds (adjust as site matures)
const MIN_THRESHOLDS = {
  services: 3,
  faqs: 2,
  testimonials: 1,
  blog: 1
};

// Simple fallback smoke test: ensure each collection directory exists and has >=1 JSON/MD file.
const collectionDirs = {
  services: 'src/content/services',
  faqs: 'src/content/faqs',
  benefits: 'src/content/benefits',
  processSteps: 'src/content/processSteps',
  stats: 'src/content/stats',
  testimonials: 'src/content/testimonials',
  blog: 'src/content/blog'
};

let ok = true;
const report = {};
for (const [name, rel] of Object.entries(collectionDirs)) {
  const full = path.resolve(rel);
  if (!fs.existsSync(full)) {
    report[name] = 'MISSING_DIR';
    ok = false;
    continue;
  }
  const files = fs.readdirSync(full).filter(f => /(\.json|\.md|\.mdx)$/i.test(f));
  report[name] = files.length;
  if (files.length === 0) ok = false;
  const min = MIN_THRESHOLDS[name];
  if (typeof min === 'number' && files.length < min) {
    console.error(`FAIL: Collection ${name} below minimum threshold (${files.length} < ${min}).`);
    ok = false;
  }
}

// Blog published flag sanity (only count files that indicate published true if markdown/mdx not implemented yet fallback to all)
try {
  const blogDir = path.resolve('src/content/blog');
  if (fs.existsSync(blogDir)) {
    const blogFiles = fs.readdirSync(blogDir).filter(f => /\.(md|mdx)$/i.test(f));
    if (blogFiles.length) {
      const published = blogFiles.filter(f => {
        const raw = fs.readFileSync(path.join(blogDir, f), 'utf-8');
        return /published:\s*true/.test(raw);
      });
      if (published.length === 0) {
        console.warn('WARN: No published:true blog posts detected in frontmatter.');
      }
    }
  }
} catch (e) {
  console.warn('WARN: Blog published check error', e.message);
}

// Additional testimonial rating check (warn if none have rating)
let testimonialRatingsOk = true;
try {
  const testimonialPath = path.resolve('src/content/testimonials');
  if (fs.existsSync(testimonialPath)) {
    const testimonialFiles = fs.readdirSync(testimonialPath).filter(f=>/\.json$/i.test(f));
    const ratingPresence = testimonialFiles.map(f => {
      const data = JSON.parse(fs.readFileSync(path.join(testimonialPath, f), 'utf-8'));
      return typeof data.rating === 'number';
    });
    if (!ratingPresence.some(Boolean)) {
      testimonialRatingsOk = false;
      console.warn('WARN: No testimonial ratings found.');
    }
  }
} catch (e) {
  console.warn('WARN: Error checking testimonial ratings', e.message);
}

console.log('Content directory file counts:', report);
if (!ok) {
  console.error('Smoke test failed: missing/empty or threshold not met.');
  process.exit(1);
}
if (!testimonialRatingsOk) {
  console.log('Smoke test passed with warnings.');
  process.exit(0);
}
console.log('Smoke test passed.');
