// Post-build: inline the (small) stylesheet into every HTML file so the first paint
// needs one request, not two. Run after `vite build`.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const BASE = '/northpeak-roofing/';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
let n = 0;
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  let html = readFileSync(file, 'utf8');
  html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/g, (m, href) => {
    const css = readFileSync(join(DIST, href.replace(BASE, '')), 'utf8');
    n++;
    // lightningcss drops the unprefixed backdrop-filter; put it back next to the -webkit- one
    return `<style>${css.replace(/-webkit-backdrop-filter:((?:[a-z-]+\([^)]*\)\s*)+)(?=[;}])/g, '-webkit-backdrop-filter:$1;backdrop-filter:$1')}</style>`;
  });
  writeFileSync(file, html);
}
console.log(`inlined CSS into ${n} pages`);
