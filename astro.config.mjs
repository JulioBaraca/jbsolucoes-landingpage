// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.jbsolucoesti.com',
  trailingSlash: 'ignore',
  // CSP do vercel.json só permite recursos de 'self': nada de CSS ou JS embutido no HTML.
  build: { inlineStylesheets: 'never', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
});
