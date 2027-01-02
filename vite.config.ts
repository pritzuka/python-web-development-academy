import { defineConfig } from '@lovable.dev/vite-tanstack-config';
import { pagesBasePath } from './scripts/pages-config';
// GitHub Pages only serves static files; keep the normal Lovable target unchanged.
const pages = process.env['GITHUB_PAGES'] === 'true';
const base = pages ? pagesBasePath(process.env['PAGES_BASE_PATH'], process.env['VITE_SITE_URL']) : '/';
export default defineConfig({
  vite: { base, ...(pages ? { define: { 'import.meta.env.VITE_GITHUB_PAGES': JSON.stringify('true') } } : {}) },
  ...(pages ? { nitro: false } : {}),
  tanstackStart: {
    server: { entry: 'server' },
    ...(pages ? {
      router: { basepath: base },
      prerender: { enabled: true, crawlLinks: false, autoStaticPathsDiscovery: false, failOnError: true, concurrency: 1 },
      pages: [{ path: '/', prerender: { enabled: true } }],
      sitemap: { enabled: false },
    } : {}),
  },
});
