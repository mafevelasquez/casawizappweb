import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// The deploy workflow sets both from the repository's GitHub Pages settings, so
// adding a custom domain there needs no change here.
const site = process.env.SITE_URL || 'https://mafevelasquez.github.io';
const base = process.env.BASE_PATH ?? '/casawizappweb';

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
  integrations: [
    // Of the demo, only its first page is meant for search engines.
    sitemap({ filter: (page) => !/\/demo\/.+/.test(page), i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
