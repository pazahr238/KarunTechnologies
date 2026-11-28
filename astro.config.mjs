// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.karuntechnologies.com',
  // Emit /index.html and /thank-you.html as plain files (no nested folders),
  // so the whole site can be dropped into any web root and opened directly.
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  trailingSlash: 'ignore',
  compressHTML: true,
  image: {
    // Generate modern formats for every optimized image
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  server: {
    host: true,
    // Allow proxied preview hosts (e.g. *.e2b.app) in hosted sandboxes
    allowedHosts: true,
  },
  vite: {
    build: {
      // esbuild keeps author-written -webkit- prefixes intact (lightningcss
      // strips them, which breaks gradient text on older WebKit).
      cssMinify: 'esbuild',
    },
    server: {
      allowedHosts: true,
    },
  },
});
