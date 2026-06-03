// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import { site } from './src/data/site.ts';

// https://astro.build/config
// Static output (Astro default) — deploys cleanly to Cloudflare Pages.
// No SSR adapter, per the build spec.
export default defineConfig({
  site: site.seo.siteUrl,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
