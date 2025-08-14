import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://coastlinesprayfoam.com',
  adapter: cloudflare({ experimental: { sessions: false } }),
  integrations: [tailwind()]
});
