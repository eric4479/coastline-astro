#!/usr/bin/env node
/* global process, console */
/**
 * Simple JSON-LD validation script.
 * Scans built HTML in dist/ for <script type="application/ld+json"> blocks
 * and ensures each contains required '@context' and '@type'. It also warns
 * when duplicate @type+name combos appear in the same file.
 */
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const distDir = join(process.cwd(), 'dist');
let filesChecked = 0;
let errors = 0;
let warnings = 0;

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) yield full;
  }
}

for (const file of walk(distDir)) {
  filesChecked++;
  const html = readFileSync(file, 'utf8');
  const matches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const seen = new Set();
  matches.forEach((m, idx) => {
    const raw = m[1].trim();
    // Handle multiple JSON objects separated by newlines
    const docs = raw
      .split(/\n+/)
      .map(l => l.trim())
      .filter(Boolean);
    docs.forEach((doc, i) => {
      try {
        const json = JSON.parse(doc);
        if (!json['@context']) {
          console.error(`ERROR: Missing @context in ${file} block#${idx} part${i}`);
          errors++;
        }
        if (!json['@type']) {
          console.error(`ERROR: Missing @type in ${file} block#${idx} part${i}`);
          errors++;
        }
        const key = `${json['@type']}|${json.name || json.url || json['@id'] || ''}`;
        if (seen.has(key)) {
          console.warn(`WARN: Duplicate schema node ${key} in ${file}`);
          warnings++;
        } else {
          seen.add(key);
        }
      } catch (e) {
        console.error(`ERROR: Invalid JSON-LD in ${file} block#${idx} part${i}: ${(e && e.message) || e}`);
        errors++;
      }
    });
  });
}

if (filesChecked === 0) {
  console.warn('No HTML files found under dist/. Did you run build first?');
}

console.log(`Schema validation complete. Files: ${filesChecked}, Errors: ${errors}, Warnings: ${warnings}`);
if (errors > 0) process.exit(1);
