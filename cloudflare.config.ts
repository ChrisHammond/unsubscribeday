import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'unsubscribeday',
    compatibilityDate: '2026-11-23',
    compatibilityFlags: ['global_fetch_strictly_public'],
    domains: ['unsubscribeday.com'],
    workersDev: true,
    previewUrls: true,
    observability: { enabled: true },
    assets: { notFoundHandling: '404-page' },
  },
});
