// Writes services/index.html and one page per service (CMS template "Service").
// Called from scripts/gen.mjs with the shared page helpers, so the head, nav, form and footer stay identical.
import { readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICE_PAGES, PAGES, JOB_FILES } from '../src/services.mjs';
import { proofStrip } from '../src/proof.mjs';
import { BRAND, CITIES, REVIEWS, LAYERS } from '../src/content.mjs';
import { POSTS } from '../src/blog.mjs';
import { icon, stars } from '../src/svg/icons.mjs';
import { roofSVG } from '../src/svg/roof.mjs';
import { estimate } from '../src/estimate-calc.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGES_CSS = '<link rel="stylesheet" href="../src/pages.css">\n</head>';

// Which exported widths exist for each photo name (tools/photos.py writes <name>-<w>.avif).
let photoIndex = null;
function widthsOf(name) {
  if (!photoIndex) {
    photoIndex = {};
    try {
      for (const f of readdirSync(join(ROOT, 'public', 'photos'))) {
        const m = f.match(/^(.+)-(\d+)\.avif$/);
        if (m) (photoIndex[m[1]] ||= []).push(+m[2]);
      }
    } catch { /* no photos yet */ }
    for (const k in photoIndex) photoIndex[k].sort((a, b) => a - b);
  }
  return photoIndex[name] || null;
}
const firstPhoto = (names, used) => names.find((n) => widthsOf(n) && !used.has(n)) || null;

const review = (r) => (typeof r === 'string' ? (() => { const x = REVIEWS.find((y) => y.name === r); return { name: x.name, where: x.where, text: x.text }; })() : r);
const postBySlug = Object.fromEntries(POSTS.map((p) => [p.slug, p]));

export function genServices(ctx) {
  const { head, nav, footer, leadForm, pic, ld, crumbLd, schemaBiz, out, SITE, trustRow = '', STORM = [] } = ctx;
  const proof = proofStrip('../');
  const pre = '../';
  const areaServed = CITIES.map((c) => ({ '@type': 'City', name: `${c.name}, MN` }));
  const bizRef = { '@id': `${SITE}#business` };
  const form = (intent, name) => leadForm('Service-Estimate', { title: `<p class="lead-form_title heading-style-h5">Free estimate: ${name.toLowerCase()}</p>` })
    .replace(/ checked>/g, '>').replace(`value="${intent}">`, `value="${intent}" checked>`);
  const band = (names, alt, used) => {
    const n = firstPhoto(names, used);
    if (!n) return '';
    used.add(n);
    const ws = widthsOf(n).slice(-2);
    return `<div class="svc_band"><div class="padding-global"><div class="container-large">${pic({ name: n, widths: ws, w: ws[ws.length - 1], h: Math.round(ws[ws.length - 1] * 8 / 21), sizes: '(min-width: 1360px) 1280px, 92vw', alt })}</div></div></div>`;
  };
  const cityRow = `<section class="section_svc-cities" aria-labelledby="where-h">
  <div class="padding-global"><div class="container-large svc_cities">
    <h2 class="svc_k" id="where-h">Where we do this</h2>
    <ul role="list">${CITIES.map((c) => `<li><a href="${pre}areas/${c.slug}.html">${c.name}${icon('arrow', 'icon is-small')}</a></li>`).join('')}</ul>
  </div></div>
</section>`;
  const reviewsBlock = (rs, name) => `<section class="section_svc-reviews" aria-labelledby="rev-h">
  <div class="padding-global"><div class="container-large">
    <div class="svc_head"><h2 class="heading-style-h3" id="rev-h">What neighbors said about their ${name.toLowerCase()}</h2><a class="text-link" href="${pre}#reviews">All ${BRAND.reviews} reviews</a></div>
    <ul class="svc_reviews" role="list">${rs.map(review).map((r) => `<li class="svc_review"><div class="review-card_stars" role="img" aria-label="5 out of 5 stars">${stars(5)}</div><blockquote><p>${r.text}</p></blockquote><p class="svc_review-by"><strong>${r.name}</strong> · ${r.where}</p></li>`).join('')}</ul>
  </div></div>
</section>`;
  const faqBlock = (faqs, name) => `<section class="section_faq is-svc" id="faq" aria-labelledby="faq-h">
  <div class="padding-global"><div class="container-large faq_layout">
    <div><h2 class="heading-style-h3" id="faq-h">${name}: straight answers.</h2><p class="svc_faq-note">Something else? Call <a class="text-link" href="tel:${BRAND.tel}">${BRAND.phone}</a>. A person answers, 7a–6p.</p></div>
    <div class="faq_list">${faqs.map(([q, a]) => `<details class="faq_item"><summary class="faq_q"><span>${q}</span><span class="faq_icon" aria-hidden="true"></span></summary><div class="faq_a"><p>${a}</p></div></details>`).join('')}</div>
  </div></div>
</section>`;
  const relatedBlock = (slugs) => `<section class="section_city-reading" aria-labelledby="read-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="blog-list_h" id="read-h">Read before you call</h2>
    <ul class="blog-teaser_list" role="list">${slugs.map((s) => postBySlug[s]).map((p) => `<li><a href="${pre}blog/${p.slug}.html"><span class="blog-teaser_cat">${p.cat}</span><span class="blog-teaser_title">${p.title}</span>${icon('arrow', 'icon is-small')}</a></li>`).join('')}</ul>
  </div></div>
</section>`;
  const cta = (h) => `<section class="section_cta is-slim" id="quote" aria-labelledby="cta-h">
  <div class="padding-global"><div class="container-large cta_slim">
    <h2 class="heading-style-h3" id="cta-h">${h}</h2>
    <a class="button is-amber" href="${pre}#estimate">Open the instant estimate ${icon('arrow', 'icon is-small')}</a>
    <a class="button is-outline-light" href="tel:${BRAND.tel}">Call ${BRAND.phone}</a>
  </div></div>
</section>`;

  // ---------------------------------------------------------------- core blocks
  const core = {
    'roof-replacement': (P, used) => {
      const ex = [['1,100 sq ft rambler, gable', { size: 1100, stories: 1, shape: 'gable' }], ['1,600 sq ft story-and-a-half', { size: 1600, stories: 2, shape: 'gable' }], ['2,400 sq ft two-story, hip', { size: 2400, stories: 2, shape: 'hip' }], ['3,200 sq ft two-story, complex', { size: 3200, stories: 2, shape: 'complex' }]];
      const jobs = JOB_FILES; // the same three jobs (and photos) appear on their city pages
      return `<section class="section_svc-quote" aria-labelledby="quote-h">
  <div class="padding-global"><div class="container-large svc_split">
    <div class="svc_split-head"><h2 class="heading-style-h2" id="quote-h">What's in every replacement quote.</h2><p class="svc_lead">Ten lines, every time. If another bid leaves one out, ask them why.</p></div>
    <ol class="svc_lines" role="list">${P.quote.map(([h, t], i) => `<li><span class="svc_lines-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3 class="svc_lines-h">${h}</h3><p>${t}</p></div></li>`).join('')}</ol>
  </div></div>
</section>
<section class="section_anatomy is-static" aria-labelledby="anat-h">
  <div class="padding-global"><div class="container-large anatomy_layout">
    <div class="anatomy_copy">
      <h2 class="heading-style-h2" id="anat-h">The layers, in order.</h2>
      <p class="anatomy_intro">What goes between your rafters and a Minnesota winter, from the deck up.</p>
      <ol class="anatomy_list" role="list">${LAYERS.map((l, i) => `<li class="anatomy_item"><span class="anatomy_num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3 class="anatomy_name"><span class="sr-only">Layer ${i + 1}: </span>${l.name}</h3></div></li>`).join('')}</ol>
      <a class="anatomy_final-cta" href="${pre}#anatomy">Take it apart layer by layer ${icon('arrow', 'icon is-small')}</a>
    </div>
    <div class="anatomy_visual">${roofSVG()}</div>
  </div></div>
</section>
<section class="section_svc-days" aria-labelledby="days-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="heading-style-h2" id="days-h">How the week goes.</h2>
    <ol class="svc_days" role="list">${P.days.map(([d, h, t]) => `<li class="svc_day"><p class="svc_day-k">${d}</p><h3 class="svc_day-h">${h}</h3><p>${t}</p></li>`).join('')}</ol>
  </div></div>
</section>
<section class="section_svc-cost" aria-labelledby="cost-h">
  <div class="padding-global"><div class="container-large svc_split">
    <div class="svc_split-head"><h2 class="heading-style-h2" id="cost-h">What it costs here, in 2026.</h2><p class="svc_lead">Installed prices from the same model as the instant estimate: tear-off, disposal, permit and clean-up included. An attached two-car garage and a 7/12 pitch are assumed.</p><a class="button is-amber" href="${pre}#estimate">Price your own house ${icon('arrow', 'icon is-small')}</a></div>
    <div class="svc_table-wrap"><table class="svc_table"><caption class="sr-only">Typical installed price ranges by house</caption><thead><tr><th scope="col">House</th><th scope="col">Architectural asphalt</th><th scope="col">Standing-seam metal</th></tr></thead><tbody>${ex.map(([label, o]) => { const a = estimate({ ...o, material: 'asphalt' }), m = estimate({ ...o, material: 'metal' }); return `<tr><th scope="row">${label}</th><td data-label="Asphalt">${a.range.replace(' – ', '–')}</td><td data-label="Metal">${m.range.replace(' – ', '–')}</td></tr>`; }).join('')}</tbody></table><p class="svc_table-note">Ramblers have more roof per square foot of house: the whole floor plan sits under one roof, so the rambler costs more than the bigger story-and-a-half. Ranges, not quotes. Deck repair is priced per sheet and confirmed on the roof.</p></div>
  </div></div>
</section>
${jobs.length ? `<section class="section_svc-jobs" aria-labelledby="jobs-h">
  <div class="padding-global"><div class="container-large">
    <div class="svc_head"><h2 class="heading-style-h2" id="jobs-h">Three roofs from this year.</h2><a class="text-link" href="${pre}#area">Jobs by city</a></div>
    <ul class="svc_jobs" role="list">${jobs.map((j) => { return `<li class="svc_job"><a class="svc_job-link" href="${pre}areas/${j.city}.html"><figure>${pic({ name: j.photo, widths: [600, 1000], w: 1000, h: 750, sizes: '(min-width: 992px) 30vw, 92vw', alt: j.alt })}</figure></a><p class="svc_job-k">${j.where} · ${j.days} ${j.days === 1 ? "day" : "days"}</p><h3 class="svc_job-h">${j.what}</h3><p class="svc_job-mat">${j.mat}</p><p class="svc_job-scope">${j.scope}</p></li>`; }).join('')}</ul>
  </div></div>
</section>` : ''}`;
    },
    'storm-hail-damage': (P) => `<section class="section_svc-claim" aria-labelledby="claim-h">
  <div class="padding-global"><div class="container-large svc_split">
    <div class="svc_split-head"><h2 class="heading-style-h2" id="claim-h">How the claim goes.</h2><p class="svc_lead">Hannah has run more than 900 claims from our office. Four steps, and you're never on the phone with the adjuster alone.</p></div>
    <ol class="storm_steps" role="list">${STORM.map(([h, t], i) => `<li class="storm_step"><span class="storm_step-num" aria-hidden="true">${i + 1}</span><div><h3 class="storm_step-h">${h}</h3><p>${t}</p></div></li>`).join('')}</ol>
  </div></div>
</section>
<section class="section_svc-hail" aria-labelledby="hail-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="heading-style-h2" id="hail-h">What hail damage looks like.</h2>
    <ul class="svc_hail" role="list">${P.hail.map((h, i) => { const ws = widthsOf(h.photo); return `<li class="svc_hail-item${ws ? '' : ' is-text'}">${ws ? `<figure>${pic({ name: h.photo, widths: [ws[0]], w: 600, h: 450, sizes: '(min-width: 992px) 30vw, 92vw', alt: h.alt })}</figure>` : `<span class="svc_hail-n" aria-hidden="true">${i + 1}</span>`}<p>${h.cap}</p></li>`; }).join('')}</ul>
  </div></div>
</section>
<section class="section_svc-law" aria-labelledby="law-h">
  <div class="padding-global"><div class="container-large svc_law">
    <h2 class="svc_k" id="law-h">Minnesota law, in plain words</h2>
    <div class="svc_law-cols">
      <p><strong>You pay your deductible.</strong> A roofer can't pay it, waive it or "cover it" with a discount (Minn. Stat. § 325E.66). An offer to do that is the first sign of a storm chaser.</p>
      <p><strong>Only you negotiate the claim.</strong> We show the adjuster the damage and explain the scope. You, or a licensed public adjuster you hire, negotiate.</p>
      <p><strong>You can cancel.</strong> If your insurer denies the claim in writing, you have 72 hours to cancel a storm-repair contract you signed.</p>
    </div>
  </div></div>
</section>
<section class="section_svc-stormline" aria-labelledby="line-h">
  <div class="padding-global"><div class="container-large svc_stormline">
    <span class="svc_stormline-icon">${icon('tarp')}</span>
    <div><h2 class="heading-style-h4" id="line-h">Water coming in tonight?</h2><p>The storm line is answered 24/7. We tarp the same day, photograph it for your insurer and come back for the real repair.</p></div>
    <a class="button is-amber" href="tel:${BRAND.tel}">Call the storm line ${icon('phone', 'icon is-small')}</a>
  </div></div>
</section>`,
    'roof-repair': (P) => `<section class="section_svc-prices" aria-labelledby="price-h">
  <div class="padding-global"><div class="container-large svc_split">
    <div class="svc_split-head"><h2 class="heading-style-h2" id="price-h">Repair prices, on the page.</h2><p class="svc_lead">Typical 2026 prices, confirmed on the roof. They include the trip, materials, haul-away and a 2-year leak warranty. If we find more than you called about, you get photos and a new price before we touch it.</p></div>
    <div class="svc_table-wrap"><table class="svc_table is-prices"><caption class="svc_caption">Typical 2026 prices, confirmed on the roof</caption><thead><tr><th scope="col">Repair</th><th scope="col">What's included</th><th scope="col">Price</th></tr></thead><tbody>${P.prices.map(([r, w, p]) => `<tr><th scope="row">${r}</th><td data-label="Includes">${w}</td><td data-label="Price" class="svc_price">${p}</td></tr>`).join('')}</tbody></table></div>
  </div></div>
</section>
<section class="section_svc-tarp" id="emergency-tarping" aria-labelledby="tarp-h">
  <div class="padding-global"><div class="container-large svc_split">
    <div class="svc_split-head"><p class="svc_k is-red">24/7</p><h2 class="heading-style-h2" id="tarp-h">Emergency tarping.</h2><p class="svc_lead">A tree limb, a blown-off section, an ice dam pouring through a ceiling light. Call the storm line any hour.</p><a class="button is-amber" href="tel:${BRAND.tel}">Call ${BRAND.phone} ${icon('phone', 'icon is-small')}</a></div>
    <ol class="svc_lines is-tarp" role="list">
      <li><span class="svc_lines-n" aria-hidden="true">01</span><div><h3 class="svc_lines-h">A person answers</h3><p>Not a voicemail. Tell us where the water is coming in and send a photo if you can do it safely from the ground.</p></div></li>
      <li><span class="svc_lines-n" aria-hidden="true">02</span><div><h3 class="svc_lines-h">A crew is on the way</h3><p>Most nights inside the 494/694 loop we're there within a few hours. In ice or lightning we'll wait for it to be safe, and tell you so.</p></div></li>
      <li><span class="svc_lines-n" aria-hidden="true">03</span><div><h3 class="svc_lines-h">Tarped, battened, photographed</h3><p>Heavy poly fastened with wood battens, not sandbags, and photos before and after for your insurer. Keep the receipt: most policies expect you to prevent further damage.</p></div></li>
      <li><span class="svc_lines-n" aria-hidden="true">04</span><div><h3 class="svc_lines-h">Then the real repair</h3><p>We come back in daylight, find the source and price the fix on this page's list, or tell you it's time for a new roof.</p></div></li>
    </ol>
  </div></div>
</section>`,
  };
  const specs = (P) => `<section class="section_svc-specs" aria-labelledby="spec-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="sr-only" id="spec-h">How we build it</h2>
    <ul class="svc_specs" role="list">${P.specs.map(([h, t], i) => `<li class="svc_spec"><span class="svc_lines-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3 class="svc_spec-h">${h}</h3><p>${t}</p></li>`).join('')}</ul>
  </div></div>
</section>`;

  // ---------------------------------------------------------------- pages
  const navLinks = [];
  for (const S of SERVICE_PAGES) {
    const P = PAGES[S.slug];
    const used = new Set();
    const url = `${SITE}services/${S.slug}.html`;
    const photo = band(P.photo, P.photoAlt, used);
    const body = core[S.slug] ? core[S.slug](P, used) : specs(P);
    const html = `${head({ title: P.title, desc: P.desc, path: `services/${S.slug}.html`, pre }).replace('</head>', PAGES_CSS)}
<body data-wf-page="service" data-wf-item-slug="${S.slug}">
${nav(pre, false)}
<div class="page-wrapper">
<main class="main-wrapper" id="main">
<section class="section_hero is-area is-svc" aria-labelledby="hero-h1">
  <div class="padding-global"><div class="container-large">
    <nav class="breadcrumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${pre}">Home</a></li><li><a href="./">Services</a></li><li aria-current="page">${S.name}</li></ol></nav>
    <div class="hero_layout">
      <div class="hero_content">
        <h1 class="heading-style-h1 hero_h1" id="hero-h1">${P.h1}</h1>
        <p class="hero_lede">${P.lede}</p>
        ${trustRow}
      </div>
      <div class="hero_side">${form(S.intent, S.name)}</div>
    </div>
  </div></div>
</section>
${proof}
${photo}
${body}
${reviewsBlock(P.reviews, S.name)}
${faqBlock(P.faqs, S.name)}
${cityRow}
${relatedBlock(P.related)}
${cta(S.slug === 'commercial-flat-roofs' ? 'Send us the building address.' : 'Price your roof in 30 seconds.')}
</main>
${footer(pre)}
</div>
${ld({ '@context': 'https://schema.org', '@type': 'Service', name: S.name, serviceType: S.name, url, description: P.desc, provider: bizRef, areaServed })}${ld(crumbLd([['Home', SITE], ['Services', `${SITE}services/`], [S.name, url]]))}${ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: P.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}
<script type="module" src="../src/area.js"></script>
</body>
</html>
`;
    out(`services/${S.slug}.html`, html);
    navLinks.push(S);
  }

  // ---------------------------------------------------------------- index
  const index = `${head({ title: 'Roofing & Exterior Services, Twin Cities | Northpeak', desc: 'Roof replacement, storm and hail damage, repairs, seamless gutters, siding and commercial flat roofs across Minneapolis, St. Paul and the suburbs.', path: 'services/', pre }).replace('</head>', PAGES_CSS)}
<body data-wf-page="services">
${nav(pre, false)}
<div class="page-wrapper">
<main class="main-wrapper" id="main">
<section class="section_hero is-area is-svc" aria-labelledby="hero-h1">
  <div class="padding-global"><div class="container-large">
    <nav class="breadcrumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${pre}">Home</a></li><li aria-current="page">Services</li></ol></nav>
    <h1 class="heading-style-h1 svc_index-h1" id="hero-h1">Everything above your top-floor ceiling, and the walls under it.</h1>
    <p class="hero_lede">One family-owned company, our own W-2 crews, one 25-year workmanship warranty. Pick what's going on.</p>
  </div></div>
</section>
${proof}
<section class="section_svc-index" aria-label="Services">
  <div class="padding-global"><div class="container-large">
    <ul class="svc_index" role="list">${SERVICE_PAGES.map((S) => `<li><a class="svc_index-row" href="${S.slug}.html"><span class="svc_index-icon">${icon(S.icon)}</span><span class="svc_index-name">${S.name}</span><span class="svc_index-line">${S.nav}</span>${icon('arrow', 'icon is-small')}</a></li>`).join('')}<li><a class="svc_index-row is-red" href="roof-repair.html#emergency-tarping"><span class="svc_index-icon">${icon('tarp')}</span><span class="svc_index-name">Emergency tarping, 24/7</span><span class="svc_index-line">A person answers the storm line at any hour</span>${icon('arrow', 'icon is-small')}</a></li></ul>
  </div></div>
</section>
${cityRow}
${cta('Not sure which one you need?')}
</main>
${footer(pre)}
</div>
${ld({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SERVICE_PAGES.map((S, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}services/${S.slug}.html`, name: S.name })) })}${ld(crumbLd([['Home', SITE], ['Services', `${SITE}services/`]]))}
<script type="module" src="../src/area.js"></script>
</body>
</html>
`;
  out('services/index.html', index);
  return ['services/', ...SERVICE_PAGES.map((S) => `services/${S.slug}.html`)];
}
