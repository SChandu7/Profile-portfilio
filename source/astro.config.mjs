import { defineConfig } from 'astro/config';
import { resolve } from 'node:path';

// The whole site is one HTML page. Styles and the small script go inside the
// page, so it can be drawn as soon as the first file arrives.
export default defineConfig({
  site: 'https://profile.chandus7.in',
  compressHTML: true,
  devToolbar: { enabled: false },
  build: { assets: 'assets', inlineStylesheets: 'always' },
  vite: {
    build: { assetsInlineLimit: 20000 },
    resolve: { alias: { '@content': resolve(import.meta.dirname, process.env.PF_CONTENT || 'src/data/content.js') } },
  },
});
