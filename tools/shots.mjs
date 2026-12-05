// Review screenshots: node tools/shots.mjs [outDir] [baseUrl]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] || 'review';
const base = process.argv[3] || 'http://127.0.0.1:4173/northpeak-roofing/';
mkdirSync(out, { recursive: true });
const exe = process.env.CHROME || `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b = await chromium.launch({ executablePath: exe });
const errors = [];
for (const [name, vp, mobile] of [['d', { width: 1440, height: 900 }, false], ['m', { width: 390, height: 844 }, true]]) {
  // static full page (reduced motion = final states)
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  p.on('console', (m) => { if (m.type() === 'error') errors.push(`${name}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  await p.goto(base, { waitUntil: 'networkidle' });
  await p.screenshot({ path: `${out}/${name}-fold.png` });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
  await p.goto(base + 'areas/edina.html', { waitUntil: 'networkidle' });
  await p.screenshot({ path: `${out}/${name}-area.png`, fullPage: true });
  await ctx.close();
  // motion: anatomy frames
  const c2 = await b.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const q = await c2.newPage();
  q.on('console', (m) => { if (m.type() === 'error') errors.push(`${name}-motion: ${m.text()}`); });
  q.on('pageerror', (e) => errors.push(`${name}-motion: ${e.message}`));
  await q.goto(base, { waitUntil: 'networkidle' });
  await q.waitForTimeout(600);
  const top = await q.evaluate(() => document.querySelector('.section_anatomy').getBoundingClientRect().top + scrollY);
  const span = vp.height * (mobile ? 2.6 : 3);
  for (const f of [0, 0.2, 0.45, 0.78, 0.97]) {
    await q.evaluate((y) => window.scrollTo(0, y), top + span * f);
    await q.waitForTimeout(900);
    await q.screenshot({ path: `${out}/${name}-anat-${Math.round(f * 100)}.png` });
  }
  await c2.close();
}
await b.close();
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
