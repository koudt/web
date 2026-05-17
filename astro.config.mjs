import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://koudt.dev',
  base,
  output: 'static',
  trailingSlash: 'always',

  integrations: [
    sitemap({
      filter: (page) =>
        ![
          '/contact/',
          '/support/',
          '/privacy/',
          '/terms/',
          '/en/contact/',
          '/en/support/',
          '/en/privacy/',
          '/en/terms/',
        ].some((pathname) => page.endsWith(pathname)),
    }),
  ],

  adapter: cloudflare(),
});