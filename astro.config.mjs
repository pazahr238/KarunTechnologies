// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.karuntechnologies.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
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
      cssMinify: 'lightningcss',
    },
    server: {
      allowedHosts: true,
    },
  },
});
