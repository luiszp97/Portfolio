// @ts-check
import { defineConfig } from 'astro/config';

// Fully static output. `site` is a placeholder until the domain is chosen.
export default defineConfig({
  site: 'https://example.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
