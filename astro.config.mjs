// https://astro.build/config
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.stedamb.dev',
  trailingSlash: 'never',
  // Every page is prerendered and served from the CDN; only the contact API
  // runs on request (prerender = false in src/pages/api/contact.ts).
  adapter: vercel({ imageService: true }),

  // The old sitemap URL, still linked from outside.
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
  },

  integrations: [react(), sitemap()],

  // One small stylesheet: inline it so first paint doesn't wait on a CSS request.
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
