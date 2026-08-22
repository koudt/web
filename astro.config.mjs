import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://koudt.dev',
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap(),
  ],
});
