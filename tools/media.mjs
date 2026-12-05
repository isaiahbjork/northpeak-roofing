// Media: og.png, cover.png, shot-1..4.png. Run against the preview server:
//   node tools/media.mjs [baseUrl]
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
const base = process.argv[2] || 'http://127.0.0.1:4173/northpeak-roofing/';
const exe = `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const TMP = 'tools/.cap'; mkdirSync(TMP, { recursive: true });
const b = await chromium.launch({ executablePath: exe });
const b64 = (f) => 'data:image/png;base64,' + readFileSync(f).toString('base64');
const inter = 'data:font/woff2;base64,' + readFileSync('node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2').toString('base64');

async function cap(name, { vp, url = base, mobile = false, scrollTo, anatomy, setup, rm = false }) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile, reducedMotion: rm ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); });
  await p.waitForTimeout(300);
  if (anatomy != null) {
    const top = await p.evaluate(() => document.querySelector('.section_anatomy').getBoundingClientRect().top + scrollY);
    await p.evaluate((y) => scrollTo(0, y), top + vp.height * (mobile ? 2.6 : 3) * anatomy);
    await p.waitForTimeout(1500);
  } else if (scrollTo) {
    await p.evaluate((sel) => { const el = document.querySelector(sel); scrollTo(0, el.getBoundingClientRect().top + scrollY - 80); }, scrollTo);
    await p.waitForTimeout(1300);
  }
  if (setup) await setup(p);
  await p.screenshot({ path: `${TMP}/${name}.png` });
  await ctx.close();
  return `${TMP}/${name}.png`;
}

const browser = (img, w, h) => `<div style="width:${w}px;border-radius:14px;overflow:hidden;background:#1b1b1f;box-shadow:0 40px 80px -20px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.07)">
<div style="height:40px;display:flex;align-items:center;gap:8px;padding:0 16px;background:#202024"><i style="width:12px;height:12px;border-radius:50%;background:#ff5f57"></i><i style="width:12px;height:12px;border-radius:50%;background:#febc2e"></i><i style="width:12px;height:12px;border-radius:50%;background:#28c840"></i>
<span style="margin-left:18px;flex:1;max-width:420px;height:24px;border-radius:6px;background:#2c2c31;color:#9a9aa2;font:500 12px Inter;display:flex;align-items:center;padding:0 12px">isaiahbjork.github.io/northpeak-roofing</span></div>
<img src="${img}" style="display:block;width:${w}px;height:${h}px;object-fit:cover;object-position:top"></div>`;
const phone = (img, w) => `<div style="width:${w}px;padding:10px;border-radius:44px;background:#1b1b1f;box-shadow:0 40px 80px -20px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08)"><img src="${img}" style="display:block;width:100%;border-radius:34px"></div>`;

async function compose(out, inner, { w = 1600, h = 1200, title = 'Northpeak Roofing · Webflow website' } = {}) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(`<style>@font-face{font-family:Inter;src:url(${inter});font-weight:600}body{margin:0;width:${w}px;height:${h}px;background:#0E0E10;position:relative;overflow:hidden;font-family:Inter}</style>
${inner}${title ? `<div style="position:absolute;left:64px;bottom:52px;color:#fff;font:600 30px Inter;letter-spacing:-.01em">${title}</div>` : ''}`);
  await p.waitForTimeout(300);
  await p.screenshot({ path: out });
  await p.close();
}

const D = { width: 1440, height: 900 }, M = { width: 390, height: 844 };
const fold = await cap('fold', { vp: D });
const anat = await cap('anat', { vp: D, anatomy: 0.62 });
const est = await cap('est', { vp: D, scrollTo: '#estimate', setup: async (p) => { await p.locator('#est-size').fill('2600'); await p.locator('label.shape-opt:has-text("Hip")').click(); await p.waitForTimeout(500); } });
const work = await cap('work', { vp: D, scrollTo: '#work', setup: async (p) => { await p.evaluate(() => { const f = document.querySelector('.ba_frame'); f.style.setProperty('--pos', '58%'); }); } });
const reviews = await cap('reviews', { vp: D, scrollTo: '#reviews' });
const area = await cap('area', { vp: D, url: base + 'areas/edina.html', scrollTo: '.section_city-detail' });
const map = await cap('map', { vp: D, scrollTo: '#area', setup: async (p) => { await p.waitForTimeout(5200); } });
const post = await cap('post', { vp: D, url: base + 'blog/roof-replacement-cost-twin-cities.html', scrollTo: '.post_layout', setup: async (p) => { await p.evaluate(() => scrollBy(0, 420)); await p.waitForTimeout(500); } });
const blogIdx = await cap('blog', { vp: D, url: base + 'blog/' });
const mFold = await cap('m-fold', { vp: M, mobile: true });
const mAnat = await cap('m-anat', { vp: M, mobile: true, anatomy: 0.5 });
const mEst = await cap('m-est', { vp: M, mobile: true, scrollTo: '.estimator_result' });

// og image (1200x630), lives in public/
await compose('public/og.png', `<img src="${b64(fold)}" style="position:absolute;inset:0;width:1200px;height:750px;object-fit:cover;object-position:top">`, { w: 1200, h: 630, title: '' });

// cover: desktop hero large + phone overlapping
await compose('cover.png', `<div style="position:absolute;left:64px;top:64px">${browser(b64(fold), 1300, 812)}</div>
<div style="position:absolute;right:56px;top:300px">${phone(b64(mFold), 300)}</div>`);

await compose('shot-1.png', `<div style="position:absolute;left:64px;top:56px">${browser(b64(anat), 1472, 800)}</div>`, { h: 1000, title: 'Signature: the roof comes apart layer by layer on scroll' });
await compose('shot-2.png', `<div style="position:absolute;left:64px;top:56px">${browser(b64(est), 1472, 800)}</div>`, { h: 1000, title: 'Instant estimate that pre-fills the quote form' });
await compose('shot-3.png', `<div style="position:absolute;left:64px;top:64px;display:flex;gap:48px;justify-content:center;width:1472px">${phone(b64(mFold), 400)}${phone(b64(mAnat), 400)}${phone(b64(mEst), 400)}</div>`, { title: 'Mobile: tap-to-call bar, 3-field form, pinned roof story' });
await compose('shot-4.png', `<div style="position:absolute;left:64px;top:56px">${browser(b64(map), 1472, 800)}</div>`, { h: 1000, title: 'Service-area map from US Census data, touring each drive from the yard' });
await compose('shot-5.png', `<div style="position:absolute;left:64px;top:56px">${browser(b64(blogIdx), 880, 550)}</div><div style="position:absolute;left:656px;top:300px">${browser(b64(post), 880, 550)}</div>`, { h: 1000, title: 'Blog: 8 local-SEO articles with schema and internal links' });
await compose('shot-6.png', `<div style="position:absolute;left:64px;top:56px">${browser(b64(work), 880, 550)}</div><div style="position:absolute;left:656px;top:300px">${browser(b64(area), 880, 550)}</div>`, { h: 1000, title: 'Before/after projects and CMS city pages' });
await b.close();
console.log('media done');
