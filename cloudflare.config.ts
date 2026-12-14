import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'chestnutventuresgroup',
    compatibilityDate: '2026-12-10',
    observability: { enabled: true }
  }
});
