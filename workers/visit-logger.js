/* eslint-env worker */
/* global URL, Response, console */
export default {
  // eslint-disable-next-line no-unused-vars
  async fetch(request, _env, _ctx) {
    const { method } = request;
    const url = new URL(request.url);
    const log = {
      ts: new Date().toISOString(),
      method,
      path: url.pathname,
      ua: request.headers.get('user-agent') || '',
      ip: request.headers.get('cf-connecting-ip') || ''
    };
    console.log(JSON.stringify(log));
    return new Response('ok', { status: 200, headers: { 'Content-Type': 'text/plain' } });
  }
};

// Deployment Guidance:
// 1. wrangler.toml: name = "visit-logger", main = "workers/visit-logger.js"
// 2. Add any KV/R2 bindings for persistence.
// 3. Route selectively (e.g., /_edge/visit) or wrap static asset serving.
