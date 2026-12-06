import { chromium } from 'playwright';
const base = process.argv[2] || 'https://isaiahbjork.github.io/northpeak-roofing/';
const exe = `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const b = await chromium.launch({ executablePath: exe });
const errs = [];
const blog = ['', 'ice-dams-minnesota', 'hail-damage-roof-insurance-claim-minnesota', 'metal-roof-vs-asphalt-shingles-minnesota', 'roof-replacement-cost-twin-cities', 'signs-you-need-a-new-roof', 'roofing-permits-minneapolis-st-paul', 'best-time-to-replace-a-roof-in-minnesota', 'attic-ventilation-minnesota'].map((s) => base + 'blog/' + (s ? s + '.html' : ''));
for (const url of [base, base + 'areas/edina.html', base + 'areas/st-paul.html', ...blog, base + 'nope/missing']) {
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp });
    p.on('console', (m) => { if (m.type() === 'error') errs.push(`${url} ${vp.width}: ${m.text()}`); });
    p.on('pageerror', (e) => errs.push(`${url} ${vp.width}: ${e.message}`));
    p.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('nope/missing')) errs.push(`${r.status()} ${r.url()}`); });
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
    await p.waitForTimeout(400);
    console.log(vp.width, url.replace(base, '/'), '|', await p.title());
    await p.close();
  }
}
// estimator -> quote handoff + form validation
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(base, { waitUntil: 'networkidle' });
await p.locator('#est-size').fill('3200');
await p.locator('label.shape-opt:has-text("Hip")').click();
const range = await p.locator('[data-out="range"]').textContent();
await p.locator('[data-handoff]').click();
await p.waitForTimeout(1800);
console.log('estimate', range, '| handoff:', await p.locator('#wf-form-Quote [data-estimate-summary]').textContent(), '| focus:', await p.evaluate(() => document.activeElement.name));
await p.locator('#wf-form-Quote button[type=submit]').click();
console.log('invalid shown:', await p.locator('#Quote-address-err').isVisible());
await p.locator('#Quote-address').fill('5012 Halifax Ave, Edina'); await p.locator('#Quote-phone').fill('6125550100');
await p.locator('#wf-form-Quote button[type=submit]').click();
await p.waitForTimeout(1000); // the button shows "Sending…" for a moment first
console.log('done shown:', await p.locator('#wf-form-Quote + .w-form-done').isVisible(), '| form hidden:', !(await p.locator('#wf-form-Quote').isVisible()));
await b.close();
console.log(errs.length ? 'ERRORS\n' + errs.join('\n') : 'no console errors, no failed requests');
