/**
 * Makes the build output fully portable.
 *
 * Astro emits root-absolute URLs (`/_astro/...`, `/fonts/...`). Those only work
 * when the site sits at the domain root. This script rewrites every internal
 * reference to a *relative* one, so the same folder works whether it is
 * uploaded to the root of a domain, to a subdomain, or into a sub-folder such
 * as `public_html/karun/`, and also when opened straight from disk.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';

function relativise(html) {
  return (
    html
      // The brand/home link: "/" -> "index.html"
      .replace(/(href|src|action)="\/"/g, '$1="index.html"')
      // href="/foo", src="/foo", action="/foo" (not protocol-relative "//cdn")
      .replace(/\b(href|src|action)="\/(?!\/)/g, '$1="')
      // srcset candidates, including the very first one
      .replace(/srcset="([^"]*)"/g, (_, value) => {
        const cleaned = value
          .split(',')
          .map((candidate) => candidate.trim().replace(/^\//, ''))
          .join(', ');
        return `srcset="${cleaned}"`;
      })
      // root-absolute asset URLs inside inline CSS
      .replace(/url\((['"]?)\//g, 'url($1')
  );
}

async function main() {
  let changed = 0;

  for (const file of await readdir(DIST)) {
    if (!file.endsWith('.html')) continue;
    const path = join(DIST, file);
    const html = await readFile(path, 'utf8');
    const next = relativise(html);
    if (next !== html) {
      await writeFile(path, next);
      changed += 1;
    }
  }

  // CSS lives one level down in /_astro, so its /fonts/ URLs need a "../"
  // prefix rather than having the slash stripped.
  let astroDir = join(DIST, '_astro');
  for (const file of await readdir(astroDir)) {
    if (!file.endsWith('.css')) continue;
    const path = join(astroDir, file);
    const css = await readFile(path, 'utf8');
    const next = css.replace(/url\((['"]?)\//g, 'url($1../');
    if (next !== css) {
      await writeFile(path, next);
      changed += 1;
    }
  }

  console.log(`[relative-paths] rewrote ${changed} file(s) for portable hosting`);
}

await main();
