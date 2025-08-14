import type { APIRoute } from 'astro';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().optional(),
  company: z.string().optional(), // honeypot (must be empty)
  _ts: z.string().optional() // submission timestamp
});

// Simple in-memory rate limiter (IP -> timestamps[]) (ephemeral per instance)
const RATE_LIMIT_MAX = 5; // max submissions
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const submissions = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const arr = submissions.get(ip) || [];
  const fresh = arr.filter(t => now - t < RATE_LIMIT_WINDOW_MS);
  if (fresh.length >= RATE_LIMIT_MAX) return true;
  fresh.push(now);
  submissions.set(ip, fresh);
  return false;
}

export const prerender = false; // ensure this is a server endpoint

export const POST: APIRoute = async ({ request }) => {
  const start = Date.now();
  const contentType = request.headers.get('content-type') || '';
  let data: any = {};
  try {
    if (contentType.includes('application/json')) {
      data = await request.json();
    } else if (contentType.includes('application/x-www-form-urlencoded')) {
      const form = await request.formData();
      data = Object.fromEntries(form.entries());
    } else {
      return new Response(JSON.stringify({ error: 'Unsupported content type' }), { status: 415 });
    }
    const parsed = schema.parse(data);
    // Honeypot triggered
    if (parsed.company && parsed.company.trim().length > 0) {
      console.warn(JSON.stringify({ evt: 'quote_spam', ip: request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown', tookMs: Date.now() - start }));
      return new Response(JSON.stringify({ error: 'Spam detected' }), { status: 400, headers: { 'content-type': 'application/json' } });
    }
    // Timestamp freshness (reject if older than 30 min or missing)
    if (parsed._ts) {
      const ts = Number(parsed._ts);
      if (isNaN(ts) || Date.now() - ts > 30 * 60 * 1000) {
        return new Response(JSON.stringify({ error: 'Stale submission' }), { status: 400, headers: { 'content-type': 'application/json' } });
      }
    }
    // Rate limiting by IP
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
    if (rateLimited(ip)) {
      console.warn(JSON.stringify({ evt: 'quote_rate_limited', ip, tookMs: Date.now() - start }));
      return new Response(JSON.stringify({ error: 'Too many submissions, please try later.' }), { status: 429, headers: { 'content-type': 'application/json' } });
    }
    // Placeholder: forward to email / queue service here
    console.log(JSON.stringify({ evt: 'quote_submit', ip, tookMs: Date.now() - start, name: parsed.name, email: parsed.email }));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return new Response(JSON.stringify({ error: 'Validation failed', issues: err.issues }), { status: 400, headers: { 'content-type': 'application/json' } });
    }
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
};

export const GET: APIRoute = async () => {
  return new Response(JSON.stringify({ error: 'Method not allowed. Use POST.' }), {
    status: 405,
    headers: { 'content-type': 'application/json', 'allow': 'POST' }
  });
};
