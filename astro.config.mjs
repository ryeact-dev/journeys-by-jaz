import { defineConfig } from 'astro/config';

// Static site on Cloudflare. CSS and JS are inlined; assets use root-absolute paths (/img/...).
export default defineConfig({
  site: 'https://journeysbyjaz.com',
  // Canonical host: apex (journeysbyjaz.com). Pages use directory URLs with a trailing slash (/privacy/).
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always', format: 'directory' },
});
