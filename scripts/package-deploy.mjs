/**
 * Packages the built site for upload.
 *
 * Produces:
 *   deploy/                    the exact folder contents to copy into public_html
 *   karun-website-upload.zip   the same thing zipped, ready to upload and extract
 *
 * Run after `npm run build`:  node scripts/package-deploy.mjs
 * (already wired into `npm run package`)
 */
import { rm, mkdir, cp, readFile, writeFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const DIST = 'dist';
const DEPLOY = 'deploy';
const GUIDE = 'deployment/README.txt';
const ZIP = 'karun-website-upload.zip';

await rm(DEPLOY, { recursive: true, force: true });
await mkdir(DEPLOY, { recursive: true });

// 1. Copy the build output
await cp(DIST, DEPLOY, { recursive: true });

// 2. Ship the upload guide inside the package
const guide = await readFile(GUIDE, 'utf8');
await writeFile(`${DEPLOY}/README.txt`, guide);

// 3. Zip it (from inside deploy/ so index.html lands at the archive root)
await rm(ZIP, { force: true });
execFileSync('zip', ['-qr', `../${ZIP}`, '.'], { cwd: DEPLOY });

const entries = await readdir(DEPLOY);
console.log(`[package-deploy] ${entries.length} items in ${DEPLOY}/ and ${ZIP}`);
