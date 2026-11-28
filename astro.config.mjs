// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Directory output (program/index.html) so /program works on any static host, Vercel included.
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true },
  vite: { build: { sourcemap: false } },
});
