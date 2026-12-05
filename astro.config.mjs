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
  output: 'server',
  adapter: vercel({ imageService: true }),

  integrations: [react(), sitemap()],

  // One small stylesheet: inline it so first paint doesn't wait on a CSS request.
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
