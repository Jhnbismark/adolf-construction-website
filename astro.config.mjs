// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import { site } from './src/data/site.ts';

// https://astro.build/config
// Static output (Astro default) — deploys cleanly to Cloudflare Pages
// and GitHub Pages. No SSR adapter, per the build spec.
//
// BASE_PATH / SITE_URL are injected by the GitHub Pages workflow so the site
// builds correctly under a project sub-path. Locally they're unset, so the
// site serves from "/" exactly as in development.
export default defineConfig({
  site: process.env.SITE_URL || site.seo.siteUrl,
  base: process.env.BASE_PATH || '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
