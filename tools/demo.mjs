// Records demo.mp4 (~26 s, 1080p) from the preview server.
import { chromium } from 'playwright';
import { execSync } from 'node:child_process';
import { rmSync, mkdirSync, writeFileSync } from 'node:fs';
const base = process.argv[2] || 'http://127.0.0.1:4173/northpeak-roofing/';
const exe = `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const VD = 'tools/.video'; rmSync(VD, { recursive: true, force: true }); mkdirSync(VD);
const b = await chromium.launch({ executablePath: exe });
const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } });
const p = await ctx.newPage();
await p.goto(base, { waitUntil: 'networkidle' });
// CDP screencast -> JPEG frames with timestamps -> system ffmpeg (no Playwright ffmpeg needed)
const cdp = await ctx.newCDPSession(p);
const frames = [];
cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
  const f = `${VD}/f${String(frames.length).padStart(5, '0')}.jpg`;
  writeFileSync(f, Buffer.from(data, 'base64'));
  frames.push({ f, t: metadata.timestamp });
  await cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
});
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
const t0 = Date.now();
const scroll = (to, ms) => p.evaluate(([to, ms]) => new Promise((res) => {
  const from = scrollY, start = performance.now();
  const target = typeof to === 'string' ? document.querySelector(to).getBoundingClientRect().top + scrollY - 80 : to;
  const e = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const f = (now) => { const t = Math.min(1, (now - start) / ms); scrollTo(0, from + (target - from) * e(t)); t < 1 ? requestAnimationFrame(f) : res(); };
  requestAnimationFrame(f);
}), [to, ms]);
await p.waitForTimeout(2200);
await p.locator('#wf-form-Hero-Estimate label.chip:has-text("Storm damage")').click(); await p.waitForTimeout(500);
await p.locator('#wf-form-Hero-Estimate label.chip:has-text("Replace")').click(); await p.waitForTimeout(500);
const top = await p.evaluate(() => document.querySelector('.section_anatomy').getBoundingClientRect().top + scrollY);
await scroll(top, 1200);
await scroll(top + 1080 * 3, 7500);
await p.waitForTimeout(500);
await scroll('#estimate', 1300);
const slider = p.locator('#est-size');
for (const v of [2200, 2500, 2800, 3100, 2900]) { await slider.fill(String(v)); await p.waitForTimeout(180); }
await p.locator('label.shape-opt:has-text("Hip")').click(); await p.waitForTimeout(600);
await p.locator('label.seg_opt:has-text("Standing-seam metal")').click(); await p.waitForTimeout(700);
await p.locator('label.seg_opt:has-text("Architectural asphalt")').click(); await p.waitForTimeout(500);
await scroll('#work', 1200); await p.waitForTimeout(1800);
const box = await p.locator('.ba_frame').boundingBox();
await p.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2); await p.mouse.down();
for (let i = 0; i <= 30; i++) { await p.mouse.move(box.x + box.width * (0.5 - 0.35 * Math.sin((i / 30) * Math.PI)), box.y + box.height / 2); await p.waitForTimeout(30); }
await p.mouse.up();
await p.locator('.ba_tab:has-text("St. Paul")').click(); await p.waitForTimeout(1000);
await scroll('#reviews', 1100); await p.locator('[data-rev="next"]').click(); await p.waitForTimeout(1100);
await scroll('#area', 1100);
for (const c of ['edina', 'st-paul', 'woodbury']) { await p.locator(`.area_link[data-city="${c}"]`).hover(); await p.waitForTimeout(400); }
await scroll('#estimate', 900);
await p.locator('[data-handoff]').click(); await p.waitForTimeout(2200);
const dur = (Date.now() - t0) / 1000;
await cdp.send('Page.stopScreencast');
await ctx.close(); await b.close();
let list = '';
frames.forEach((fr, i) => { const next = frames[i + 1] ? frames[i + 1].t : fr.t + 0.5; list += `file '${fr.f.split('/').pop()}'\nduration ${Math.max(0.001, next - fr.t).toFixed(4)}\n`; });
list += `file '${frames.at(-1).f.split('/').pop()}'\n`;
writeFileSync(`${VD}/list.txt`, list);
execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i ${VD}/list.txt -vf "fps=30,scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 20 -movflags +faststart -an demo.mp4`);
rmSync(VD, { recursive: true, force: true });
console.log('frames', frames.length, 'scripted seconds', dur.toFixed(1));
