// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import twardeSpacje from './integrations/twarde-spacje.mjs';
import { SITE } from './src/config.ts';

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/dziekujemy/') && !page.includes('/panel/') && !page.includes('/koszyk/'),
    }),
    twardeSpacje(),
  ],
});
