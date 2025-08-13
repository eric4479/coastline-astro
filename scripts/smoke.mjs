#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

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
  const files = fs.readdirSync(full).filter(f => /\.(json|md|mdx)$/i.test(f));
  report[name] = files.length;
  if (files.length === 0) ok = false;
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
  console.error('Smoke test failed: one or more collections missing or empty.');
  process.exit(1);
}
if (!testimonialRatingsOk) {
  console.log('Smoke test passed with warnings.');
  process.exit(0);
}
console.log('Smoke test passed.');
