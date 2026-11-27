// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  prefetch: { prefetchAll: true },
  vite: { build: { sourcemap: false } },
});
