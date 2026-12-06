// Generates index.html, areas/*.html and 404.html in Webflow-export style (Client-First classes).
// Run: node scripts/gen.mjs  (npm run dev/build call it first)
import { writeFileSync, mkdirSync } from 'node:fs';
import { proofStrip } from '../src/proof.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRAND, CITIES, LAYERS, REVIEWS, FAQS, CREW, SERVICES } from '../src/content.mjs';
import { icon, stars, LOGO_MARK, SHAPES, BADGE_WARRANTY } from '../src/svg/icons.mjs';
import { roofSVG } from '../src/svg/roof.mjs';
import { mapSVG, writeMapLayers } from '../src/svg/map.mjs';
import { estimate } from '../src/estimate-calc.mjs';
import { POSTS, AUTHORS, CATEGORIES } from '../src/blog.mjs';
import { existsSync } from 'node:fs';
import { genServices } from './gen-services.mjs';
import { SERVICE_PAGES, SERVICE_HREF } from '../src/services.mjs';
import { cityHousesSection, cityLocalSection, cityFaqLd, cityProjects } from '../src/cities-extra.mjs';
import { injectFigs } from '../src/blog-figs.mjs';
const E0 = estimate({});
writeMapLayers(join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'map'));

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://isaiahbjork.github.io/northpeak-roofing/';
const out = (p, s) => { mkdirSync(dirname(join(ROOT, p)), { recursive: true }); writeFileSync(join(ROOT, p), s); };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Photos live in public/photos (graded + resized by tools/photos.py). AVIF -> WebP -> JPG.
// pic() writes Webflow-friendly <picture> markup; in Webflow use the native Image element (it builds srcset itself).
const PH = '/photos/';
const srcset = (name, widths, ext) => widths.map((w) => `${PH}${name}-${w}.${ext} ${w}w`).join(', ');
function pic({ name, widths, w, h, alt, cls = '', sizes = '100vw', eager = false, high = false, art = null }) {
  const sources = [];
  if (art) for (const ext of ['avif', 'webp']) sources.push(`<source media="${art.media}" type="image/${ext}" srcset="${srcset(art.name, art.widths, ext)}" sizes="${art.sizes}">`);
  for (const ext of ['avif', 'webp']) sources.push(`<source type="image/${ext}" srcset="${srcset(name, widths, ext)}" sizes="${sizes}">`);
  return `<picture>${sources.join('')}<img class="${cls}" src="${PH}${name}-${widths[0]}.jpg" width="${w}" height="${h}" alt="${alt}" ${eager ? '' : 'loading="lazy" '}decoding="async"${high ? ' fetchpriority="high"' : ''}></picture>`;
}

function head({ title, desc, path = '', pre = '', apre = pre, type = 'website', image = `${SITE}og.png`, extra = '' }) {
  return `<!DOCTYPE html>
<html lang="en" data-wf-site="northpeak">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1F3B2D">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${image}">
<meta property="og:site_name" content="Northpeak Roofing &amp; Exteriors">${extra}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${pre}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${pre}fonts/archivo-expanded-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${apre}src/styles.css">
</head>`;
}

function nav(pre, isHome) {
  const h = isHome ? '' : (pre || './');
  return `<a class="skip-link" href="#main">Skip to content</a>
<div class="utility-bar">
  <div class="padding-global"><div class="container-large utility-bar_inner">
    <p class="utility-bar_storm"><span class="utility-bar_dot" aria-hidden="true"></span><span class="hide-mobile-portrait">Storm damage? Free inspection within 48 hours</span><span class="show-mobile-portrait">48-hr storm inspections</span></p>
    <a class="utility-bar_phone" href="tel:${BRAND.tel}">${icon('phone', 'icon is-small')}<span>${BRAND.phone}</span></a>
    <p class="utility-bar_license hide-tablet">Licensed ${BRAND.license} · Insured</p>
  </div></div>
</div>
<div class="navbar w-nav" data-collapse="medium" role="banner">
  <div class="padding-global"><div class="container-large navbar_inner">
    <a href="${pre || './'}" class="navbar_logo w-nav-brand">${LOGO_MARK}<span class="navbar_wordmark"><span class="navbar_name">NORTHPEAK</span><span class="navbar_sub">Roofing &amp; Exteriors<span class="sr-only">, home</span></span></span></a>
    <nav class="navbar_menu w-nav-menu" id="site-menu" aria-label="Main">
      <div class="navbar_dd" data-nav-dd>
        <button class="navbar_link navbar_dd-btn" type="button" aria-expanded="false" aria-controls="nav-services">Services<svg class="navbar_dd-chev" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="navbar_dd-panel" id="nav-services">
          <ul role="list">${SERVICE_PAGES.map((s) => `<li><a class="navbar_dd-link" href="${pre}services/${s.slug}.html"><span class="navbar_dd-name">${s.name}</span><span class="navbar_dd-line">${s.nav}</span></a></li>`).join('')}</ul>
          <div class="navbar_dd-foot"><a class="navbar_dd-all" href="${pre}services/">All services</a><a class="navbar_dd-red" href="${pre}services/roof-repair.html#emergency-tarping">Emergency tarping, 24/7</a></div>
        </div>
      </div>
      <a href="${h}#work" class="navbar_link w-nav-link">Our work</a>
      <a href="${h}#financing" class="navbar_link w-nav-link">Financing</a>
      <a href="${h}#reviews" class="navbar_link w-nav-link">Reviews</a>
      <a href="${h}#crew" class="navbar_link w-nav-link">About</a>
      <a href="${pre}blog/" class="navbar_link w-nav-link">Blog</a>
      <a href="tel:${BRAND.tel}" class="navbar_link is-phone w-nav-link">${icon('phone', 'icon is-small')}${BRAND.phone}</a>
      <a href="${h}#quote" class="button is-amber navbar_menu-cta" data-cta="menu">Free estimate</a>
    </nav>
    <div class="navbar_actions">
      <a class="navbar_call" href="tel:${BRAND.tel}">${icon('phone', 'icon is-small')}<span>${BRAND.phone}</span></a>
      <a href="${h}#quote" class="button is-amber is-small" data-cta="nav">Free estimate</a>
      <button class="navbar_toggle w-nav-button" type="button" aria-expanded="false" aria-controls="site-menu"><span class="sr-only">Menu</span><span class="navbar_toggle-bars" aria-hidden="true"></span></button>
    </div>
  </div></div>
</div>`;
}

function leadForm(id, { title = '', compact = false, city = 'Edina' } = {}) {
  const chips = [['leak', 'Leak'], ['replace', 'Replace'], ['storm', 'Storm damage'], ['unsure', 'Not sure']];
  return `<div class="lead-form w-form${compact ? ' is-compact' : ''}">
<form id="wf-form-${id}" name="wf-form-${id}" data-name="${id}" class="lead-form_form" data-lead-form novalidate>
  ${title}
  <fieldset class="lead-form_chips">
    <legend class="lead-form_label">What's going on?</legend>
    <div class="chip-group">${chips.map(([v, l], i) => `<label class="chip"><input type="radio" name="issue" value="${v}"${i === 1 ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>
  </fieldset>
  <div class="lead-form_row">
    <div class="lead-form_field">
      <label class="lead-form_label" for="${id}-address">Home address</label>
      <input class="form_input w-input" id="${id}-address" name="address" type="text" autocomplete="street-address" placeholder="1234 Elm St, ${city}" required aria-describedby="${id}-address-err">
      <p class="lead-form_error" id="${id}-address-err" hidden>Add the street address so we can look at the roof before we call.</p>
    </div>
    <div class="lead-form_field">
      <label class="lead-form_label" for="${id}-phone">Mobile number</label>
      <input class="form_input w-input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(612) 555-0100" required aria-describedby="${id}-phone-err">
      <p class="lead-form_error" id="${id}-phone-err" hidden>Add a 10-digit number. We only use it to call or text you about this roof.</p>
    </div>
  </div>
  <input type="hidden" name="estimate" value="">
  <div class="lead-form_estimate" hidden><span class="lead-form_estimate-label">Your estimate is attached:</span> <span data-estimate-summary></span></div>
  <button type="submit" class="button is-amber is-full">Get my free estimate ${icon('arrow', 'icon is-small')}</button>
  <p class="lead-form_note"><span class="lead-form_faces" aria-hidden="true">${pic({ name: 'team-hannah', widths: [120], w: 120, h: 120, sizes: '28px', alt: '' })}${pic({ name: 'dave-face', widths: [160], w: 160, h: 160, sizes: '28px', alt: '' })}</span><span>Hannah or Dave calls you back within 1 business hour. No robocalls, no porch contracts.</span></p>
</form>
<div class="w-form-done lead-form_done" role="status" tabindex="-1" hidden>
  <p class="lead-form_done-h" data-done-h>Got it. Hannah will call you within the hour.</p>
  <ol class="lead-form_next" role="list">
    <li>Dave pulls up <span data-done-street>your street</span> on satellite.</li>
    <li>We call to set a time that suits you.</li>
    <li>Free inspection within 48 hours.</li>
  </ol>
  <div class="lead-form_prep">
    <p class="lead-form_prep-h">Help us prep <span>(optional)</span></p>
    ${[['Roof age', ['Under 10', '10–20', '20+', 'Not sure']], ['Insurance claim?', ['Yes', 'No', 'Not sure']], ['Best time', ['Morning', 'Afternoon', 'Evening']]].map(([q, opts], gi) => `<fieldset class="lead-form_prep-row"><legend>${q}</legend><div class="lead-form_prep-chips">${opts.map((o) => `<label class="chip is-small"><input type="radio" name="${id}-prep-${gi}" value="${o}"><span>${o}</span></label>`).join('')}</div></fieldset>`).join('')}
  </div>
  <p class="lead-form_storm">Water coming in now? <a href="tel:${BRAND.tel}">Storm line ${BRAND.phone}</a></p>
  <p class="lead-form_fine">This copy of the form isn't connected to an inbox, so nothing was sent.</p>
</div>
</div>`;
}

function footer(pre) {
  return `<footer class="footer">
  <div class="padding-global"><div class="container-large">
    <div class="footer_top">
      <div class="footer_brand">
        <a href="${pre || './'}" class="navbar_logo is-footer">${LOGO_MARK}<span class="navbar_wordmark"><span class="navbar_name">NORTHPEAK</span><span class="navbar_sub">Roofing &amp; Exteriors<span class="sr-only">, home</span></span></span></a>
        <p class="footer_tag">Roofs built for Minnesota winters. Straight answers, written warranties, no storm-chaser games.</p>
        <a class="footer_phone" href="tel:${BRAND.tel}">${BRAND.phone}</a>
        <p class="footer_meta">${BRAND.address}<br>${BRAND.hours}<br>Licensed ${BRAND.license} · Insured · Family-owned since ${BRAND.founded}</p>
      </div>
      <nav class="footer_col" aria-label="Services"><h2 class="footer_h">Services</h2><ul role="list">${SERVICES.map((s) => `<li><a href="${pre}services/${SERVICE_HREF[s.slug]}.html">${s.name}</a></li>`).join('')}<li><a class="is-red" href="tel:${BRAND.tel}">Emergency tarping, 24/7</a></li></ul></nav>
      <nav class="footer_col" aria-label="Roofing guides"><h2 class="footer_h">Roofing guides</h2><ul role="list">${POSTS.slice(0, 5).map((p) => `<li><a href="${pre}blog/${p.slug}.html">${p.seo.split(':')[0].replace(/ \(.*\)/, '')}</a></li>`).join('')}<li><a href="${pre}blog/">All articles</a></li></ul></nav>
      <nav class="footer_col" aria-label="Service area"><h2 class="footer_h">Service area</h2><ul role="list">${CITIES.map((c) => `<li><a href="${pre}areas/${c.slug}.html">${c.name}</a></li>`).join('')}</ul></nav>
    </div>
    <div class="footer_bottom">
      <p>© <span data-live="year">2026</span> Northpeak Roofing &amp; Exteriors LLC</p>
      <p>Site by Isaiah Bjorklund. Names, reviews, financing offers and figures on this site are illustrative.</p>
    </div>
  </div></div>
</footer>
<div class="mobile-bar" role="navigation" aria-label="Quick contact">
  <a class="mobile-bar_link" href="tel:${BRAND.tel}">${icon('phone')}<span>Call</span></a>
  <a class="mobile-bar_link is-primary" href="${pre}#quote" data-cta="mobile-bar">${icon('calendar')}<span>Free estimate</span></a>
  <a class="mobile-bar_link" href="sms:${BRAND.sms}">${icon('text')}<span>Text us</span></a>
</div>`;
}

const trustRow = `<ul class="trust-row" role="list">
  <li class="trust-row_item is-rating"><span class="trust-row_stars">${stars(5)}</span><span><strong>${BRAND.rating}</strong> · ${BRAND.reviews} <span class="hide-mobile-portrait">Google </span>reviews</span></li>
  <li class="trust-row_item">${icon('crew', 'icon is-small')}<span><span class="hide-mobile-portrait">Family-owned since</span><span class="show-mobile-portrait">Since</span> ${BRAND.founded}</span></li>
  <li class="trust-row_item">${icon('shield', 'icon is-small')}<span>25-yr written warranty</span></li>
  <li class="trust-row_item">${icon('financing', 'icon is-small')}<span>0% for 18 months<sup><a href="#fn-fin" aria-label="Financing footnote">*</a></sup></span></li>
</ul>`;


const trustStrip = proofStrip('');
// One photo per city page, matched to the housing stock the page describes (tools/photos.py exports city-<slug>).
const CITY_ALT = {
  edina: 'Brick rambler under a big hip roof, with white shutters and a columned front porch',
  minneapolis: 'Craftsman bungalow with a deep front porch and a low-pitched gable roof',
  'st-paul': 'Victorian with a brick chimney, several roof planes and valleys, and a wraparound porch roof',
  woodbury: 'Two-story suburban house with several roof planes and dormers',
  'maple-grove': 'Newer brick two-story with an attached garage',
  bloomington: 'Split-entry house with a long gable roof over wood siding and a brick lower level',
  eagan: 'Brick ranch with a hip roof, front gables and an attached garage',
  plymouth: 'Large two-story with stacked gables and long valleys in charcoal shingles',
};

const STORM = [
  ['Free inspection within 48 hours', "We climb the roof and go in the attic. If the damage isn't worth a claim, we tell you, and that's the end of it."],
  ['We photograph every slope', 'Dated photos of each slope, every hail hit chalked, plus gutters, vents and siding. You get the full set the same day.'],
  ['We meet your adjuster on the roof', "We're up there with the photos and a line-item scope when the adjuster comes, so nothing gets missed or rounded down."],
  ['You pay only your deductible', "Insurance pays the approved claim. You pay your deductible, and we never offer to waive it. In Minnesota that's illegal."],
];
const stormSection = `<section class="section_storm" id="storm" aria-labelledby="storm-h">
  <div class="padding-global"><div class="container-large">
    <div class="storm_layout">
      <figure class="storm_photo">${pic({ name: 'storm', widths: [560, 900], w: 900, h: 1125, sizes: '(min-width: 992px) 34vw, 92vw', alt: 'A hailstone in the lawn after a summer storm' })}</figure>
      <div class="storm_main">
        <p class="eyebrow">Storm and hail claims</p>
        <h2 class="heading-style-h2" id="storm-h">Hail last night? Here's how the claim goes.</h2>
        <p class="storm_intro">Hannah has run more than 900 insurance claims from our office. Four steps, and you're never on the phone with the adjuster alone.</p>
        <ol class="storm_steps" role="list">
          ${STORM.map(([h, t], i) => `<li class="storm_step"><span class="storm_step-num" aria-hidden="true">${i + 1}</span><div><h3 class="storm_step-h">${h}</h3><p>${t}</p></div></li>`).join('\n          ')}
        </ol>
        <div class="storm_actions"><a class="button is-amber" href="#quote" data-issue="storm">Book a free storm inspection ${icon('arrow', 'icon is-small')}</a><a class="text-link" href="tel:${BRAND.tel}">or call ${BRAND.phone}</a></div>
      </div>
    </div>
  </div></div>
</section>`;

const PROMISES = [
  ['Written 25-year workmanship warranty', "On our installation, on top of the manufacturer's material warranty. It transfers once if you sell the house."],
  ['The same crew, start to finish', 'Our own W-2 crews, not subcontractors. The lead who starts your roof is the one who signs it off.'],
  ['Tarps down, magnet sweep twice', 'Landscaping covered before the first shingle comes off. Yard and driveway swept with a magnet at the end of each day.'],
  ['A price that only changes if you change it', "If the deck is rotten, you'll know before you sign, with a per-sheet price written into the quote."],
];

const schemaBiz = {
  '@context': 'https://schema.org', '@type': 'RoofingContractor', '@id': `${SITE}#business`, name: BRAND.name, telephone: '+1-612-555-0187', url: SITE,
  image: `${SITE}og.png`, priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: '2418 Snelling Ave N', addressLocality: 'Roseville', addressRegion: 'MN', postalCode: '55113', addressCountry: 'US' },
  areaServed: CITIES.map((c) => ({ '@type': 'City', name: `${c.name}, MN` })),
  aggregateRating: { '@type': 'AggregateRating', ratingValue: BRAND.rating, reviewCount: BRAND.reviews },
  openingHours: ['Mo-Fr 07:00-18:00', 'Sa 08:00-13:00'], foundingDate: '2004',
};
const schemaFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })) };
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const crumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });
const ORG = { '@type': 'Organization', name: BRAND.name, url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}og.png` } };

// ------------------------------------------------------------------ HOME
const PROJECTS = [
  { k: 'edina', scope: 'Tear-off to the deck · 4 sheets of new OSB · ice & water 24″ past the wall · valley rebuilt · new ridge vent', city: 'Edina', hood: 'Morningside', mat: 'Architectural asphalt, charcoal', days: 3, extra: 'Valley rebuilt with ice & water shield', w: 1200, widths: [600, 1200], before: 'moss in the valley, curled and missing shingles', after: 'new charcoal architectural shingles and a clean, rebuilt valley' },
  { k: 'woodbury', scope: 'Tear-off · ice & water at every eave · 24-gauge standing seam · snow guards over the entry', city: 'Woodbury', hood: 'Wedgewood', mat: 'Standing-seam metal, galvalume', days: 4, extra: 'Cape Cod, dormers re-flashed', w: 1200, widths: [600, 1200], before: 'mossy, sagging asphalt shingles on a Cape Cod', after: 'standing-seam metal roof with re-flashed dormers' },
  { k: 'stpaul', scope: 'Tear-off · 6 sheets of new OSB · step flashing at the dormer · 6-nail pattern · new ridge vent', city: 'St. Paul', hood: 'Mac-Groveland', mat: 'Architectural asphalt, storm claim', days: 2, extra: 'Tarped the night of the storm', w: 1200, widths: [600, 1200], before: 'hail-worn, mossy shingles on a Tudor', after: 'new dark architectural shingles on the same Tudor' },
];

const home = `${head({ title: 'Roof Replacement in the Twin Cities | Northpeak Roofing & Exteriors', desc: 'Family-owned Twin Cities roofer since 2004. Roof replacement, storm and hail damage, repairs and gutters in Minneapolis, St. Paul, Edina and nearby. 25-year written warranty. Call (612) 555-0187.' })}
<body data-wf-page="home">
${nav('', true)}
<div class="page-wrapper">
<main class="main-wrapper" id="main">

<section class="section_hero" aria-labelledby="hero-h1">
  <div class="padding-global"><div class="container-large">
    <div class="hero_layout">
      <div class="hero_content">
        <p class="eyebrow"><span class="hide-mobile-portrait">Minneapolis · St. Paul · the metro around them</span><span class="show-mobile-portrait">Licensed ${BRAND.license} · Insured</span></p>
        <span class="chalk" aria-hidden="true"></span>
        <h1 class="heading-style-h1 hero_h1" id="hero-h1">Twin Cities roof replacement, quoted from your attic, not the driveway.</h1>
        ${trustRow}
        ${leadForm('Hero-Estimate')}
        <p class="hero_call">Rather talk? <a href="tel:${BRAND.tel}" class="text-link">Call ${BRAND.phone}</a> <span class="text-color-muted">· a person answers, 7a–6p</span></p>
      </div>
      <div class="hero_visual">
        <figure class="hero_art" data-photo-slot="hero">${pic({ name: 'hero', widths: [640, 960, 1280], w: 1333, h: 1600, cls: 'hero_photo', sizes: '(min-width: 992px) 44vw, 92vw', eager: true, high: true, alt: 'Three Northpeak roofers in spruce-green crew shirts and fall-protection harnesses nailing a new course of charcoal shingles', art: { media: '(max-width: 991px)', name: 'hero-wide', widths: [480, 800], sizes: '92vw' } })}</figure>
        <div class="hero_chip is-week"><span>${icon('calendar', 'icon is-small')}</span><span>Booking installs for <strong data-live="install-week">about two weeks out</strong></span></div>
        <div class="hero_badge">${BADGE_WARRANTY}</div>
      </div>
    </div>
  </div></div>
</section>

${trustStrip}

<section class="section_paths" aria-labelledby="paths-h" id="services">
  <div class="padding-global"><div class="container-large">
    <h2 class="sr-only" id="paths-h">How can we help?</h2>
    <div class="paths_grid">
      <a class="path-card" href="services/roof-repair.html">
        <span class="path-card_icon">${icon('leak')}</span>
        <span class="path-card_title heading-style-h4">Repair a leak</span>
        <span class="path-card_text">Flashing, vents, lifted shingles, ice-dam damage. Most repairs are fixed-price.</span>
        <span class="path-card_price">Repair prices from $395 <span class="path-card_arrow">${icon('arrow', 'icon is-small')}</span></span>
      </a>
      <a class="path-card is-featured" href="services/roof-replacement.html">
        <span class="path-card_icon">${icon('replace')}</span>
        <span class="path-card_title heading-style-h4">Replace my roof</span>
        <span class="path-card_text">Tear-off to ridge vent, usually 1–3 days. A written quote within 24 hours of our visit.</span>
        <span class="path-card_price">What's in every quote <span class="path-card_arrow">${icon('arrow', 'icon is-small')}</span></span>
      </a>
      <a class="path-card" href="services/storm-hail-damage.html">
        <span class="path-card_icon">${icon('hail')}</span>
        <span class="path-card_title heading-style-h4">Storm or hail damage</span>
        <span class="path-card_text">We photograph every slope, then meet your adjuster on the roof. No porch contracts.</span>
        <span class="path-card_price">How a claim works <span class="path-card_arrow">${icon('arrow', 'icon is-small')}</span></span>
      </a>
    </div>
    <p class="paths_emergency"><span class="paths_emergency-icon">${icon('tarp', 'icon is-small')}</span>Water coming in right now? <a href="tel:${BRAND.tel}">Emergency tarping, 24/7: ${BRAND.phone}</a></p>
    <div class="process_photos">
      <figure class="process_photo">${pic({ name: 'tearoff', widths: [560, 900], w: 900, h: 675, sizes: '(min-width: 768px) 40vw, 92vw', alt: 'Two Northpeak roofers stripping old shingles to the plywood deck, the dump trailer parked below the eave' })}<figcaption><strong>Day one:</strong> tear-off to the deck on every slope, so we see every sheet of plywood before anything new goes on. Harnessed, every time.</figcaption></figure>
      <figure class="process_photo">${pic({ name: 'process', widths: [560, 900], w: 900, h: 675, sizes: '(min-width: 768px) 40vw, 92vw', alt: 'A finished eave: new shingles, drip edge and a clean gutter line' })}<figcaption><strong>Last day:</strong> we blow the roof clean, run a magnet over the yard and walk the gutters with you.</figcaption></figure>
    </div>
    <p class="paths_also"><span class="paths_also-h">Also</span><a href="services/gutters.html">Seamless gutters</a><a href="services/siding.html">Siding</a><a href="services/commercial-flat-roofs.html">Commercial flat roofs</a><a class="is-red" href="services/roof-repair.html#emergency-tarping">Emergency tarping, 24/7</a></p>
  </div></div>
</section>

<section class="section_work" id="work" aria-labelledby="work-h">
  <div class="padding-global"><div class="container-large">
    <div class="section-header is-split">
      <div><h2 class="heading-style-h2" id="work-h">Same houses. Different winters ahead.</h2></div>
      <div class="ba_tabs" role="tablist" aria-label="Projects">
        ${PROJECTS.map((p, i) => `<button class="ba_tab" role="tab" id="ba-tab-${p.k}" aria-selected="${i === 0}" aria-controls="ba-panel" data-project="${i}" tabindex="${i === 0 ? 0 : -1}">${p.city}</button>`).join('')}
      </div>
    </div>
    <div class="ba" id="ba-panel" role="tabpanel" aria-labelledby="ba-tab-edina">
      <div class="ba_frame" style="--pos:50%">
        ${PROJECTS.map((p, i) => `<div class="ba_set${i === 0 ? ' is-active' : ''}" data-set="${i}" data-photo-slot="ba-${p.k}"><!-- Before and after must be the same size and framing (4:3). tools/photos.py aligns them. -->
          ${pic({ name: `ba-${p.k}-after`, widths: p.widths, w: p.w, h: p.w * 3 / 4, cls: 'ba_img is-after', sizes: '(min-width: 992px) 60vw, 92vw', alt: `${p.city} after: ${p.after}` })}
          ${pic({ name: `ba-${p.k}-before`, widths: p.widths, w: p.w, h: p.w * 3 / 4, cls: 'ba_img is-before', sizes: '(min-width: 992px) 60vw, 92vw', alt: `${p.city} before: ${p.before}` })}
        </div>`).join('')}
        <span class="ba_tag is-before" aria-hidden="true">Before</span><span class="ba_tag is-after" aria-hidden="true">After</span>
        <span class="ba_handle" aria-hidden="true"><span class="ba_knob">${icon('chevL', 'icon is-small')}${icon('chevR', 'icon is-small')}</span></span>
        <input class="ba_range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">
      </div>
      <div class="ba_meta">
        ${PROJECTS.map((p, i) => `<dl class="ba_meta-set${i === 0 ? ' is-active' : ''}" data-meta="${i}"><div><dt>Where</dt><dd>${p.hood}, ${p.city}</dd></div><div><dt>Material</dt><dd>${p.mat}</dd></div><div><dt>On site</dt><dd>${p.days} days</dd></div><div><dt>Note</dt><dd>${p.extra}</dd></div><div class="is-scope"><dt>Scope</dt><dd>${p.scope}</dd></div></dl>`).join('')}
        <p class="ba_note">Before image is a reconstruction of the old roof, made from the after photo.</p>
      </div>
    </div>
  </div></div>
</section>

<section class="section_reviews" id="reviews" aria-labelledby="reviews-h">
  <div class="padding-global"><div class="container-large">
    <div class="reviews_layout">
      <div class="reviews_summary">
        <p class="eyebrow">Reviews</p>
        <h2 class="heading-style-h2" id="reviews-h">612 neighbors wrote it down.</h2>
        <div class="reviews_score"><span class="reviews_big">4.9</span><div>${stars(5)}<p>${BRAND.reviews} reviews on Google</p></div></div>
        <ul class="reviews_bars" role="list" aria-label="Rating breakdown">
          ${[[5, 91], [4, 6], [3, 2], [2, 0.5], [1, 0.5]].map(([s, p]) => `<li><span>${s} star</span><span class="reviews_bar"><span style="width:${p}%"></span></span><span>${p < 1 ? '&lt;1' : p}%</span></li>`).join('')}
        </ul>
        <p class="reviews_policy">We answer every review, the 4-stars too. Dave reads them all.</p>
      </div>
      <div class="reviews_carousel" role="region" aria-roledescription="carousel" aria-label="Customer reviews">
        <div class="reviews_controls">
          <button class="icon-button" type="button" data-rev="prev" aria-label="Previous review" disabled>${icon('chevL')}</button>
          <button class="icon-button" type="button" data-rev="next" aria-label="Next review">${icon('chevR')}</button>
        </div>
        <ul class="reviews_track" role="list" tabindex="0" aria-label="Reviews, scroll horizontally">
          ${REVIEWS.map((r, i) => `<li class="review-card" aria-roledescription="slide" aria-label="${i + 1} of ${REVIEWS.length}">
            <div class="review-card_head"><span class="review-card_avatar" aria-hidden="true">${r.name[0]}</span><div><p class="review-card_name">${r.name}</p><p class="review-card_meta">${r.where}<br>${r.date}</p></div></div>
            <div class="review-card_stars" role="img" aria-label="${r.stars} out of 5 stars">${stars(r.stars)}</div>
            <p class="review-card_text">${r.text}</p>
            <div class="review-card_reply"><p class="review-card_reply-h">Owner's reply</p><p>${r.reply}</p></div>
          </li>`).join('\n          ')}
        </ul>
      </div>
    </div>
  </div></div>
</section>

<section class="section_estimate" id="estimate" aria-labelledby="estimate-h">
  <div class="padding-global"><div class="container-large">
    <div class="section-header">
      <p class="eyebrow">Instant estimate</p>
      <h2 class="heading-style-h2" id="estimate-h">What will a new roof cost? Here's a real range.</h2>
      <p class="section-header_text">Based on 1,900 Northpeak jobs since 2019. Tear-off, disposal, permit and clean-up are in the number. We confirm it on the roof, in writing.</p>
    </div>
    <form class="estimator" id="estimator" aria-label="Roof cost estimator" onsubmit="return false">
      <div class="estimator_inputs">
        <div class="estimator_group">
          <div class="estimator_label-row"><label class="estimator_label" for="est-size">Finished living area</label><output class="estimator_value" for="est-size" id="est-size-out">2,000 sq ft</output></div>
          <input class="estimator_range" type="range" id="est-size" name="size" min="1000" max="5000" step="100" value="2000" aria-valuetext="2,000 square feet">
          <div class="estimator_scale" aria-hidden="true"><span>1,000</span><span>5,000 sq ft</span></div>
          <p class="estimator_help">Assumes a 7/12 pitch. We measure the real roof on the visit.</p>
        </div>
        <fieldset class="estimator_group">
          <legend class="estimator_label">Attached garage</legend>
          <div class="seg is-wide">${[['yes', 'Attached 2-car'], ['no', 'Detached or none']].map(([v, l], i) => `<label class="seg_opt"><input type="radio" name="garage" value="${v}"${i === 0 ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>
        </fieldset>
        <fieldset class="estimator_group">
          <legend class="estimator_label">Stories</legend>
          <div class="seg">${[1, 2, 3].map((n) => `<label class="seg_opt"><input type="radio" name="stories" value="${n}"${n === 2 ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div>
          <p class="estimator_help">Ramblers have more roof per square foot of house, so one story can cost more than two.</p>
        </fieldset>
        <fieldset class="estimator_group">
          <legend class="estimator_label">Roof shape</legend>
          <div class="shape-picker">${[['gable', 'Gable'], ['hip', 'Hip'], ['complex', 'Complex']].map(([v, l], i) => `<label class="shape-opt"><input type="radio" name="shape" value="${v}"${i === 0 ? ' checked' : ''}><span class="shape-opt_box">${SHAPES[v]}<span>${l}</span></span></label>`).join('')}</div>
        </fieldset>
        <fieldset class="estimator_group">
          <legend class="estimator_label">Material</legend>
          <div class="seg is-wide">${[['asphalt', 'Architectural asphalt'], ['metal', 'Standing-seam metal']].map(([v, l], i) => `<label class="seg_opt"><input type="radio" name="material" value="${v}"${i === 0 ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>
        </fieldset>
      </div>
      <div class="estimator_result">
        <p class="estimator_result-label">Estimated installed price</p>
        <p class="estimator_price" aria-live="polite" aria-atomic="true"><span data-out="range">${E0.range}</span></p>
        <p class="estimator_monthly">or about <strong data-out="monthly">${E0.monthlyText}</strong> with financing<sup><a href="#fn-fin" aria-label="Financing footnote">*</a></sup></p>
        <ul class="estimator_facts" role="list">
          <li>${icon('check', 'icon is-small')}<span data-out="squares">About ${E0.squares} squares of roof</span></li>
          <li>${icon('check', 'icon is-small')}<span data-out="days">Usually ${E0.days} days on site</span></li>
          <li>${icon('check', 'icon is-small')}<span>25-yr workmanship warranty included</span></li>
        </ul>
        <div class="estimator_split">
          <p class="estimator_split-h" id="est-split-h">Where the money goes <span>typical split on our jobs</span></p>
          <div class="estimator_bar" aria-hidden="true">${E0.split.map((x, i) => `<span class="is-${i + 1}" data-split-bar="${i}" style="flex-grow:${x.pct}"></span>`).join('')}</div>
          <ul class="estimator_split-list" role="list" aria-labelledby="est-split-h">
            ${E0.split.map((x, i) => `<li><span class="estimator_sw is-${i + 1}" aria-hidden="true"></span><span class="estimator_split-l"><span data-split-l="${i}">${x.label}</span> <span class="estimator_split-p" data-split-p="${i}">${x.pct}%</span></span><span class="estimator_split-v" data-split-v="${i}">${x.text}</span></li>`).join('\n            ')}
          </ul>
        </div>
        <button type="button" class="button is-amber is-full" data-handoff>Get your exact quote ${icon('arrow', 'icon is-small')}</button>
        <p class="estimator_note">Your answers carry over, so you won't type them twice.</p>
      </div>
    </form>
  </div></div>
</section>

${stormSection}

<section class="section_anatomy" id="anatomy" aria-labelledby="anatomy-h">
  <div class="anatomy_pin">
    <div class="padding-global"><div class="container-large anatomy_layout">
      <div class="anatomy_copy">
        <p class="eyebrow is-light">What goes on your house</p>
        <h2 class="heading-style-h2" id="anatomy-h">Anatomy of a Northpeak roof</h2>
        <p class="anatomy_intro">Eight layers between your rafters and a Minnesota winter. Most bids list three. <span class="anatomy_hint">Scroll to take ours apart.</span></p>
        <ol class="anatomy_list" role="list">
          ${LAYERS.map((l, i) => `<li class="anatomy_item" data-step="${i}"><span class="anatomy_num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h3 class="anatomy_name"><span class="sr-only">Layer ${i + 1}: </span>${l.name}</h3><p class="anatomy_why">${l.why}</p></div></li>`).join('\n          ')}
        </ol>
        <a class="anatomy_skip" href="#why">Skip the layers ↓</a>
        <div class="anatomy_final"><p class="anatomy_final-line"><span>Every layer, every roof.</span> <span class="text-color-amber">In writing.</span></p><a class="anatomy_final-cta" href="#estimate">See what yours costs ${icon('arrow', 'icon is-small')}</a></div>
      </div>
      <div class="anatomy_visual">
        ${roofSVG()}
        <div class="anatomy_meter" aria-hidden="true"><span class="anatomy_meter-fill"></span></div>
      </div>
    </div></div>
  </div>
</section>

<section class="section_why" id="why" aria-labelledby="why-h">
  <div class="padding-global"><div class="container-large">
    <div class="why_layout">
      <div class="why_lead">
        <h2 class="heading-style-h2" id="why-h">Four promises we put on paper.</h2>
        <p>Every quote comes with these written into the contract. If we break one, you can hold us to it.</p>
        <figure class="why_cert" aria-label="Sample warranty certificate">
          <div class="why_cert-inner">
            <p class="why_cert-kicker">Northpeak Roofing &amp; Exteriors</p>
            <p class="why_cert-title">Certificate of Workmanship Warranty</p>
            <p class="why_cert-body">We warrant the installation of the roof system at the address below against defects in workmanship for <strong>twenty-five (25) years</strong> from the date of completion.</p>
            <dl class="why_cert-fields"><div><dt>Address</dt><dd>4400 block, Morningside, Edina</dd></div><div><dt>Completed</dt><dd data-live="cert-date">October 2026</dd></div></dl>
            <div class="why_cert-foot"><p class="why_cert-sign">Dave Lindqvist</p><p class="why_cert-role">Dave Lindqvist, Owner</p></div>
            <div class="why_cert-seal">${BADGE_WARRANTY.replaceAll('bw-arc', 'bw-arc2')}</div>
          </div>
        </figure>
      </div>
      <ol class="why_list" role="list">
        ${PROMISES.map(([h, t]) => `<li class="why_item"><h3 class="why_item-h">${h}</h3><p>${t}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </div></div>
</section>

<section class="section_financing" id="financing" aria-labelledby="fin-h">
  <div class="padding-global"><div class="container-large financing_layout">
    <div class="financing_copy">
      <h2 class="heading-style-h2" id="fin-h">0% for 18 months on approved credit.</h2>
      <p>Or fixed terms up to 12 years for a lower monthly payment.</p>
      <ul class="financing_checks" role="list">
        <li>${icon('check', 'icon is-small')}<span>Checking your rate takes five minutes</span></li>
        <li>${icon('check', 'icon is-small')}<span>A soft pull: it doesn't touch your credit score</span></li>
        <li>${icon('check', 'icon is-small')}<span>No prepayment penalty, pay it off any time</span></li>
      </ul>
      <a class="button is-amber" href="#quote" data-issue="replace">Check my rate ${icon('arrow', 'icon is-small')}</a>
      <p class="financing_lender"><span>Financing through a third-party lender.<sup><a href="#fn-fin" aria-label="Financing footnote">*</a></sup></span></p>
    </div>
    <div class="financing_example" aria-labelledby="fin-ex-h">
      <p class="financing_example-k" id="fin-ex-h">Worked example</p>
      <p class="financing_example-total"><span>$14,000</span> roof</p>
      <dl class="financing_options">
        <div class="financing_opt"><dt>0% for 18 months</dt><dd><strong>$778/mo</strong><span>$0 down, $0 interest if paid in 18 months</span></dd></div>
        <div class="financing_opt"><dt>12-year fixed</dt><dd><strong>about $167/mo</strong><span>$0 down, 9.99% APR example</span></dd></div>
      </dl>
      <p class="financing_example-note">Your rate depends on credit. Figures are illustrative.</p>
    </div>
  </div></div>
</section>

<section class="section_area" id="area" aria-labelledby="area-h">
  <div class="padding-global"><div class="container-large area_layout">
    <div class="area_map">${mapSVG('')}<p class="map_source">City limits, county lines, rivers and interstates from US Census Bureau TIGER data.</p></div>
    <div class="area_copy">
      <p class="eyebrow">Service area</p>
      <h2 class="heading-style-h2" id="area-h">Eight cities, one crew yard in Roseville.</h2>
      <p>We stay inside the 494/694 loop and just past it, so a crew is never more than 35 minutes from your driveway.</p>
      <ul class="area_list" role="list">
        ${CITIES.map((c) => `<li><a class="area_link" href="areas/${c.slug}.html" data-city="${c.slug}"><span>${c.name}</span>${icon('arrow', 'icon is-small')}</a></li>`).join('')}
      </ul>
    </div>
  </div></div>
</section>

<section class="section_crew" id="crew" aria-labelledby="crew-h">
  <div class="padding-global"><div class="container-large crew_layout">
    <div class="crew_video" data-photo-slot="dave">
      <button class="crew_poster" type="button" data-dialog="intro" aria-haspopup="dialog">
        ${pic({ name: 'dave', widths: [480, 960], w: 960, h: 1200, sizes: '(min-width: 992px) 34vw, 92vw', alt: 'Dave Lindqvist, owner, inside a house on a walkthrough before a quote' })}
        <span class="crew_play">${icon('text')}<span>Read Dave's 60-second story</span></span>
      </button>
      <p class="crew_caption">On a walkthrough before a quote. Dave starts inside, at the ceiling stains and the attic hatch, then climbs the roof.</p>
    </div>
    <div class="crew_copy">
      <h2 class="heading-style-h2" id="crew-h">“Hi, I'm Dave Lindqvist. I still climb every roof we quote.”</h2>
      <p>Dave started Northpeak in 2004 with one truck and a ladder rack. Twenty-two years later it's still a family business: his daughter Hannah runs the office, and our crews have been with us an average of nine years.</p>
      <ul class="crew_list" role="list">
        ${CREW.map((c) => `<li class="crew_person">${c.photo ? pic({ name: c.photo, widths: c.pw || [120, 240], w: 120, h: 120, sizes: '56px', alt: '', cls: 'crew_face' }) : `<span class="crew_mono" aria-hidden="true">${c.name.split(' ').map((w) => w[0]).join('')}</span>`}<div><p class="crew_name">${c.name}</p><p class="crew_role">${c.role} · ${c.years} yrs</p></div></li>`).join('')}
      </ul>
    </div>
  </div></div>
  <dialog class="dialog" id="dialog-intro" aria-labelledby="dialog-intro-h">
    <div class="dialog_inner">
      <button class="icon-button dialog_close" type="button" data-close aria-label="Close">${icon('close')}</button>
      <p class="eyebrow">In his words · a 60-second read</p>
      <h2 class="heading-style-h4" id="dialog-intro-h">Dave's story</h2>
      <p>“Hi, I'm Dave Lindqvist. I started Northpeak in 2004 because I was tired of seeing roofs go on in a day and come off in ten years.</p>
      <p>Here's how we work. I come out, I go in the attic, I go on the roof, and I write you a quote that doesn't change unless you change it. If your deck is rotten, you'll know before you sign.</p>
      <p>The crew that starts your roof finishes it. We sweep your yard with a magnet, twice. And it's all under a 25-year warranty, in writing, with my name on it.</p>
      <p>If that sounds like the kind of roofer you want, give us a call. My daughter Hannah will probably pick up.”</p>
    </div>
  </dialog>
</section>

<section class="section_blog-teaser" aria-labelledby="notes-h">
  <div class="padding-global"><div class="container-large blog-teaser">
    <div class="blog-teaser_head"><h2 class="heading-style-h3" id="notes-h">Read up before anyone climbs a ladder.</h2><a class="text-link" href="blog/">All articles ${icon('arrow', 'icon is-small')}</a></div>
    <ul class="blog-teaser_list" role="list">${['ice-dams-minnesota', 'hail-damage-roof-insurance-claim-minnesota', 'roof-replacement-cost-twin-cities'].map((slug) => { const p = POSTS.find((x) => x.slug === slug); return `<li><a href="blog/${p.slug}.html"><span class="blog-teaser_cat">${p.cat}</span><span class="blog-teaser_title">${p.title}</span>${icon('arrow', 'icon is-small')}</a></li>`; }).join('')}</ul>
  </div></div>
</section>

<section class="section_faq" id="faq" aria-labelledby="faq-h">
  <div class="padding-global"><div class="container-large faq_layout">
    <div><h2 class="heading-style-h2" id="faq-h">Straight answers.</h2></div>
    <div class="faq_list">
      ${FAQS.map((f) => `<details class="faq_item"><summary class="faq_q"><span>${f.q}</span><span class="faq_icon" aria-hidden="true"></span></summary><div class="faq_a"><p>${f.a}</p></div></details>`).join('\n      ')}
    </div>
  </div></div>
</section>

<section class="section_cta" id="quote" aria-labelledby="cta-h">
  <div class="padding-global"><div class="container-large cta_layout">
    <div class="cta_copy">
      <h2 class="heading-style-h2" id="cta-h">Get a straight answer about your roof.</h2>
      <span class="chalk" aria-hidden="true"></span>
      <p>Tell us where the house is and what's going on. Dave looks at the roof on satellite before he calls, so the first conversation is a useful one.</p>
      <a class="cta_phone" href="tel:${BRAND.tel}">${icon('phone')}${BRAND.phone}</a>
      <p class="cta_meta">${BRAND.hours}<br>Licensed ${BRAND.license} · Insured · Family-owned since ${BRAND.founded}</p>
    </div>
    <div class="cta_form">${leadForm('Quote')}</div>
  </div></div>
  <div class="padding-global"><div class="container-large">
    <p class="footnote" id="fn-fin">* Financing on approved credit through a third-party lender. 0% APR promotional term is 18 months. Monthly estimates assume a 12-year term at 9.99% APR; your rate depends on credit. Figures are illustrative.</p>
  </div></div>
</section>

</main>
${footer('')}
</div>
${ld(schemaBiz)}${ld(schemaFaq)}
<script type="module" src="./src/main.js"></script>
</body>
</html>
`;
out('index.html', home);

// ------------------------------------------------------------------ CITY PAGES (CMS template)
const CITY_READING = {
  minneapolis: ['roof-replacement-cost-twin-cities', 'attic-ventilation-minnesota', 'roofing-permits-minneapolis-st-paul'],
  'st-paul': ['roofing-permits-minneapolis-st-paul', 'attic-ventilation-minnesota', 'hail-damage-roof-insurance-claim-minnesota'],
  edina: ['ice-dams-minnesota', 'roofing-permits-minneapolis-st-paul', 'metal-roof-vs-asphalt-shingles-minnesota'],
  bloomington: ['roof-replacement-cost-twin-cities', 'signs-you-need-a-new-roof', 'roofing-permits-minneapolis-st-paul'],
  woodbury: ['hail-damage-roof-insurance-claim-minnesota', 'metal-roof-vs-asphalt-shingles-minnesota', 'roofing-permits-minneapolis-st-paul'],
  'maple-grove': ['signs-you-need-a-new-roof', 'best-time-to-replace-a-roof-in-minnesota', 'roofing-permits-minneapolis-st-paul'],
  eagan: ['hail-damage-roof-insurance-claim-minnesota', 'roof-replacement-cost-twin-cities', 'best-time-to-replace-a-roof-in-minnesota'],
  plymouth: ['best-time-to-replace-a-roof-in-minnesota', 'ice-dams-minnesota', 'signs-you-need-a-new-roof'],
};
for (const c of CITIES) {
  const pre = '../';
  const others = CITIES.filter((x) => x.slug !== c.slug);
  const page = `${head({ title: `Roof Replacement in ${c.name}, MN | Northpeak Roofing`, desc: `Roof replacement, storm damage and repairs in ${c.name}, MN. ${c.hoods.slice(0, 3).join(', ')} and nearby. Free inspection within 48 hours, 25-year written warranty. (612) 555-0187.`, path: `areas/${c.slug}.html`, pre })}
<body data-wf-page="service-area" data-wf-item-slug="${c.slug}" data-city="${c.slug}">
${nav(pre, false)}
<div class="page-wrapper">
<main class="main-wrapper" id="main">
<section class="section_hero is-area" aria-labelledby="hero-h1">
  <div class="padding-global"><div class="container-large">
    <nav class="breadcrumb" aria-label="Breadcrumb"><ol role="list"><li><a href="${pre}">Home</a></li><li><a href="${pre}#area">Service area</a></li><li aria-current="page">${c.name}</li></ol></nav>
    <div class="hero_layout">
      <div class="hero_content">
        <p class="eyebrow">${c.county} County · ${c.hoods.join(' · ')}</p>
        <h1 class="heading-style-h1 hero_h1" id="hero-h1">Roof replacement in ${c.name}, MN.</h1>
        <p class="hero_lede">We roof a lot of ${c.stock}. ${c.note}</p>
        ${trustRow}
      </div>
      <div class="hero_side">
        ${leadForm('City-Estimate', { city: c.name, title: `<p class="lead-form_title heading-style-h5">Free estimate in ${c.name}</p>` })}
      </div>
    </div>
  </div></div>
</section>
<div class="city_band"><div class="padding-global"><div class="container-large">${pic({ name: `city-${c.slug}`, widths: [800, 1600], w: 1600, h: 610, sizes: '(min-width: 1360px) 1280px, 92vw', alt: CITY_ALT[c.slug] })}</div></div></div>
<section class="section_city-detail" aria-labelledby="proj-h">
  <div class="padding-global"><div class="container-large city_layout">
    <div>
      <p class="eyebrow">Recent ${c.name} projects</p>
      <h2 class="heading-style-h3" id="proj-h">Jobs near you</h2>
      <ul class="city_projects" role="list">
        ${cityProjects(c).sort((a, b) => (b.photo ? 1 : 0) - (a.photo ? 1 : 0)).map((p) => `<li class="city_project${p.photo ? ' has-photo' : ''}">${p.photo ? `<figure class="city_project-photo">${pic({ name: p.photo, widths: [600, 1000], w: 1000, h: 750, sizes: '(min-width: 992px) 30vw, 92vw', alt: p.alt })}</figure>` : icon('pin', 'icon')}<div><p class="city_project-where">${p.where}, ${c.name} · ${p.year}</p><p>${p.what}</p><p class="city_project-days">${p.days} ${p.days === 1 ? "day" : "days"} on site</p></div></li>`).join('')}
      </ul>
      <dl class="city_facts">
        <div><dt>Permit</dt><dd>${c.permit}</dd></div>
        <div><dt>Inspection</dt><dd>Free, within 48 hours of your call</dd></div>
        <div><dt>Next install week</dt><dd data-live="install-week-cap">About two weeks out</dd></div>
        <div><dt>Drive from our yard</dt><dd>About ${c.minutes} minutes</dd></div>
      </dl>
    </div>
    <div class="city_map">${mapSVG(pre)}<p class="city_map-note">Also serving ${others.map((o) => `<a href="${o.slug}.html">${o.name}</a>`).join(', ')}.</p></div>
  </div></div>
</section>
${cityHousesSection(c)}
${cityLocalSection(c)}
<section class="section_city-reading" aria-labelledby="read-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="blog-list_h" id="read-h">Reading for ${c.name} homeowners</h2>
    <ul class="blog-teaser_list" role="list">${CITY_READING[c.slug].map((slug) => { const p = POSTS.find((x) => x.slug === slug); return `<li><a href="../blog/${p.slug}.html"><span class="blog-teaser_cat">${p.cat}</span><span class="blog-teaser_title">${p.title}</span>${icon('arrow', 'icon is-small')}</a></li>`; }).join('')}</ul>
  </div></div>
</section>
<section class="section_cta is-slim" id="quote" aria-labelledby="cta-h">
  <div class="padding-global"><div class="container-large cta_slim">
    <h2 class="heading-style-h3" id="cta-h">Price your ${c.name} roof in 30 seconds.</h2>
    <a class="button is-amber" href="${pre}#estimate">Open the instant estimate ${icon('arrow', 'icon is-small')}</a>
    <a class="button is-outline-light" href="tel:${BRAND.tel}">Call ${BRAND.phone}</a>
  </div></div>
</section>
</main>
${footer(pre)}
</div>
${ld({ ...schemaBiz, aggregateRating: undefined, areaServed: { '@type': 'City', name: `${c.name}, MN` } })}${ld(crumbLd([['Home', SITE], ['Service area', `${SITE}#area`], [c.name, `${SITE}areas/${c.slug}.html`]]))}${ld(cityFaqLd(c))}
<script type="module" src="../src/area.js"></script>
</body>
</html>
`;
  out(`areas/${c.slug}.html`, page);
}


// ------------------------------------------------------------------ BLOG (CMS collection: Posts)
const fmtDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const readMin = (p) => Math.max(3, Math.round((words(p.body) + p.faqs.reduce((n, f) => n + words(f.a) + words(f.q), 0)) / 230));
const bySlug = Object.fromEntries(POSTS.map((p) => [p.slug, p]));
const hasDave = existsSync(join(ROOT, 'public', 'photos', 'dave-face-160.avif'));
const AUTH_SHORT = { dave: 'Owner, 22 yrs', hannah: 'Office and claims, 9 yrs' };
const avatar = (key, a, px) => (key === 'dave' && hasDave ? pic({ name: 'dave-face', widths: [160, 320], w: 160, h: 160, sizes: `${px}px`, alt: '', cls: 'post_avatar-img', eager: px < 60 }) : `<span class="post_avatar-mono" aria-hidden="true">${a.name.split(' ').map((w) => w[0]).join('')}</span>`);
const blogPic = (p, { sizes, eager = false, high = false, cls = '' }) => pic({ name: `blog-${p.img}`, widths: p.img === 'signs' ? [720, 1200] : [720, 1200], w: 1200, h: 675, alt: p.alt, sizes, eager, high, cls });
// Label each table cell with its column header so tables can stack on phones.
const labelTables = (html) => html.replace(/<table[\s\S]*?<\/table>/g, (t) => {
  const heads = [...(t.match(/<thead>[\s\S]*?<\/thead>/) || [''])[0].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
  return t.replace(/<tbody>([\s\S]*?)<\/tbody>/, (_, body) => `<tbody>${body.replace(/<tr>([\s\S]*?)<\/tr>/g, (__, row) => { let i = 0; return `<tr>${row.replace(/<(th|td)([ >])/g, (m, tag, rest) => { const h = heads[i++]; return tag === 'td' && h ? `<td data-label="${h}"${rest}` : m; })}</tr>`; })}</tbody>`);
});
const tocOf = (html) => [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => [m[1], m[2]]);
const postRow = (p, pre = '') => `<li class="blog-row" data-cat="${p.cat}"><a class="blog-row_link" href="${pre}${p.slug}.html">
  <span class="blog-row_meta"><span>${p.cat}</span><span class="blog-row_date">Updated <time datetime="${p.updated}">${fmtDate(p.updated)}</time></span></span>
  <span class="blog-row_text"><span class="blog-row_title">${p.title}</span><span class="blog-row_dek">${p.dek}</span><span class="blog-row_read">${readMin(p)} min read ${icon('arrow', 'icon is-small')}</span></span>
  <span class="blog-row_img">${blogPic(p, { sizes: '(min-width: 992px) 280px, 92vw' })}</span>
</a></li>`;

const sorted = [...POSTS].sort((a, b) => b.updated.localeCompare(a.updated));
const featured = bySlug['ice-dams-minnesota'];   // pinned for the season
const rest = sorted.filter((p) => p !== featured);

const BLOG_CSS = '<link rel="stylesheet" href="../src/blog.css">\n</head>';
const blogIndex = `${head({ title: 'Roofing Blog: Twin Cities Roof Guides | Northpeak Roofing', desc: 'Plain-English roofing guides for Minneapolis, St. Paul and the suburbs: ice dams, hail claims, roof costs, metal vs shingles, permits and attic ventilation.', path: 'blog/', pre: '../' }).replace('</head>', BLOG_CSS)}
<body data-wf-page="blog">
${nav('../', false)}
<div class="page-wrapper">
<main class="main-wrapper" id="main">
<section class="section_blog-hero" aria-labelledby="blog-h1">
  <div class="padding-global"><div class="container-large">
    <nav class="breadcrumb" aria-label="Breadcrumb"><ol role="list"><li><a href="../">Home</a></li><li aria-current="page">Blog</li></ol></nav>
    <div class="blog-hero_layout">
      <h1 class="heading-style-h1" id="blog-h1">Roof notes from a Twin Cities crew.</h1>
      <p class="blog-hero_lede">What we tell homeowners at the kitchen table, written down: ice dams, hail claims, what a roof really costs here, and the paperwork nobody warns you about. Written by Dave and Hannah, who still answer the phone.</p>
    </div>
    <div class="blog-topics" role="group" aria-label="Filter articles by topic" data-blog-filter><button type="button" aria-pressed="true" data-cat="">All<span>${POSTS.length}</span></button>${CATEGORIES.map((c) => `<button type="button" aria-pressed="false" data-cat="${c}">${c}<span>${POSTS.filter((p) => p.cat === c).length}</span></button>`).join('')}</div>
  </div></div>
</section>
<section class="section_blog-featured" aria-labelledby="feat-h">
  <div class="padding-global"><div class="container-large">
    <a class="blog-feature" href="${featured.slug}.html" data-cat="${featured.cat}">
      <span class="blog-feature_img">${blogPic(featured, { sizes: '(min-width: 992px) 58vw, 92vw', eager: true, high: true })}</span>
      <span class="blog-feature_text">
        <span class="blog-feature_k">Read this first this winter</span>
        <span class="heading-style-h2 blog-feature_title" id="feat-h">${featured.title}</span>
        <span class="blog-feature_dek">${featured.dek}</span>
        <span class="blog-feature_meta">${AUTHORS[featured.author].name} · ${readMin(featured)} min read ${icon('arrow', 'icon is-small')}</span>
      </span>
    </a>
  </div></div>
</section>
<section class="section_blog-list" aria-labelledby="all-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="blog-list_h" id="all-h">All articles</h2>
    <ul class="blog-rows" role="list" data-blog-list>${rest.map((p) => postRow(p)).join('')}</ul>
    <p class="blog-list_status" role="status" aria-live="polite"></p>
  </div></div>
</section>
<section class="section_cta is-slim" id="quote" aria-labelledby="cta-h">
  <div class="padding-global"><div class="container-large cta_slim">
    <h2 class="heading-style-h3" id="cta-h">Rather have someone look at it?</h2>
    <a class="button is-amber" href="../#quote">Book a free inspection ${icon('arrow', 'icon is-small')}</a>
    <a class="button is-outline-light" href="tel:${BRAND.tel}">Call ${BRAND.phone}</a>
  </div></div>
</section>
</main>
${footer('../')}
</div>
${ld({ '@context': 'https://schema.org', '@type': 'Blog', name: 'Northpeak Roofing blog', url: `${SITE}blog/`, publisher: ORG, blogPost: sorted.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}blog/${p.slug}.html`, datePublished: p.date, dateModified: p.updated, author: { '@type': 'Person', name: AUTHORS[p.author].name } })) })}${ld(crumbLd([['Home', SITE], ['Blog', `${SITE}blog/`]]))}
<script type="module" src="../src/area.js"></script>
</body>
</html>
`;
out('blog/index.html', blogIndex);

for (const p of POSTS) {
  const a = AUTHORS[p.author];
  const url = `${SITE}blog/${p.slug}.html`;
  const img = `${SITE}photos/blog-${p.img}-1200.webp`;
  const toc = tocOf(p.body);
  const related = p.related.map((s) => bySlug[s]);
  const page = `${head({ title: `${p.seo} | Northpeak`, desc: p.desc, path: `blog/${p.slug}.html`, pre: '../', type: 'article', image: img, extra: `
<meta property="article:published_time" content="${p.date}">
<meta property="article:modified_time" content="${p.updated}">
<meta property="article:section" content="${p.cat}">
<meta name="author" content="${a.name}">` }).replace('</head>', BLOG_CSS)}
<body data-wf-page="blog-post" data-wf-item-slug="${p.slug}">
${nav('../', false)}
<div class="page-wrapper">
<main class="main-wrapper" id="main">
<article class="post" aria-labelledby="post-h1">
  <header class="post_header">
    <div class="padding-global"><div class="container-large">
      <div class="post_head">
        <nav class="breadcrumb" aria-label="Breadcrumb"><ol role="list"><li><a href="../">Home</a></li><li><a href="./">Blog</a></li><li aria-current="page">${p.cat}</li></ol></nav>
        <p class="eyebrow">${p.cat}</p>
        <h1 class="heading-style-h1 post_h1" id="post-h1">${p.title}</h1>
        <p class="post_dek">${p.dek}</p>
        <p class="post_byline"><span class="post_by"><span class="post_avatar">${avatar(p.author, a, 40)}</span><span>By <strong>${a.name}</strong> · ${AUTH_SHORT[p.author] || a.role}</span></span><span>Updated <time datetime="${p.updated}">${fmtDate(p.updated)}</time></span><span>${readMin(p)} min read</span></p>
      </div>
      <figure class="post_cover">${blogPic(p, { sizes: '(min-width: 1360px) 1280px, 92vw', eager: true, high: true })}</figure>
    </div></div>
  </header>
  <div class="padding-global"><div class="container-large post_layout">
    <aside class="post_aside" aria-label="On this page">
      <div class="post_aside-inner">
        <p class="post_aside-h">On this page</p>
        <ol class="post_toc" role="list">${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}${p.faqs.length ? '<li><a href="#faq">Questions</a></li>' : ''}</ol>
        <div class="post_aside-cta">
          <p><strong>Free inspection within 48 hours.</strong> Photos of every slope, the same day.</p>
          <a class="button is-amber is-small" href="../#quote">Book an inspection</a>
          <a class="post_aside-tel" href="tel:${BRAND.tel}">${icon('phone', 'icon is-small')}${BRAND.phone}</a>
        </div>
      </div>
    </aside>
    <details class="post_toc-m"><summary>On this page</summary><ol role="list">${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}${p.faqs.length ? '<li><a href="#faq">Questions</a></li>' : ''}</ol></details>
    <div class="post_body">
      ${labelTables(injectFigs(p).trim())}
      ${p.faqs.length ? `<section class="post_faq" id="faq" aria-labelledby="faq-h"><h2 id="faq-h">Questions we get</h2>${p.faqs.map((f) => `<details class="faq_item"><summary class="faq_q"><span>${f.q}</span><span class="faq_icon" aria-hidden="true"></span></summary><div class="faq_a"><p>${f.a}</p></div></details>`).join('')}</section>` : ''}
      <footer class="post_author"><div class="post_author-img">${avatar(p.author, a, 96)}</div><div class="post_author-text">
        <p class="post_author-k">Written by</p>
        <p class="post_author-name">${a.name}, ${a.role}</p>
        <p>${a.bio}</p>
      </div></footer>
    </div>
  </div></div>
</article>
<section class="section_related" aria-labelledby="rel-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="blog-list_h" id="rel-h">Keep reading</h2>
    <ul class="blog-rows" role="list">${related.map((r) => postRow(r)).join('')}</ul>
  </div></div>
</section>
<section class="section_cta is-slim" id="quote" aria-labelledby="cta-h">
  <div class="padding-global"><div class="container-large cta_slim">
    <h2 class="heading-style-h3" id="cta-h">Price your roof in 30 seconds.</h2>
    <a class="button is-amber" href="../#estimate">Open the instant estimate ${icon('arrow', 'icon is-small')}</a>
    <a class="button is-outline-light" href="tel:${BRAND.tel}">Call ${BRAND.phone}</a>
  </div></div>
</section>
</main>
${footer('../')}
</div>
${ld({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, image: [img], datePublished: p.date, dateModified: p.updated, wordCount: words(p.body), articleSection: p.cat, inLanguage: 'en-US', mainEntityOfPage: { '@type': 'WebPage', '@id': url }, author: { '@type': 'Person', name: a.name, jobTitle: a.role, url: `${SITE}#crew`, worksFor: { '@id': `${SITE}#business` } }, publisher: ORG })}${ld(crumbLd([['Home', SITE], ['Blog', `${SITE}blog/`], [p.title, url]]))}${p.faqs.length ? ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) : ''}
<script type="module" src="../src/area.js"></script>
</body>
</html>
`;
  out(`blog/${p.slug}.html`, page);
}

// ------------------------------------------------------------------ sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const SERVICE_URLS = genServices({ head, nav, footer, leadForm, pic, ld, crumbLd, schemaBiz, out, SITE, trustRow, STORM });
const urls = [['', today, '1.0'], ...SERVICE_URLS.map((u) => [u, today, '0.8']), ...CITIES.map((c) => [`areas/${c.slug}.html`, today, '0.8']), ['blog/', sorted[0].updated, '0.7'], ...POSTS.map((p) => [`blog/${p.slug}.html`, p.updated, '0.6'])];
out('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
out('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);

// ------------------------------------------------------------------ 404
out('404.html', `${head({ title: 'Page not found | Northpeak Roofing & Exteriors', desc: 'This page is missing, like a few shingles after a hailstorm.', path: '404.html', pre: '/northpeak-roofing/', apre: './' }).replace('<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"')}
<body data-wf-page="404">
${nav('/northpeak-roofing/', false)}
<div class="page-wrapper"><main class="main-wrapper" id="main">
<section class="section_404" aria-labelledby="nf-h">
  <div class="padding-global"><div class="container-medium nf_layout">
    <p class="eyebrow">Error 404</p>
    <h1 class="heading-style-h1" id="nf-h">This page blew off in the wind.</h1>
    <p>The link might be old, or a shingle's loose on our end. Here's where people usually want to go:</p>
    <div class="nf_actions"><a class="button is-amber" href="/northpeak-roofing/#estimate">Price my roof</a><a class="button is-outline" href="/northpeak-roofing/">Back to home</a><a class="button is-outline" href="tel:${BRAND.tel}">Call ${BRAND.phone}</a></div>
  </div></div>
</section>
</main>
${footer('/northpeak-roofing/')}
</div>
<script type="module" src="./src/area.js"></script>
</body></html>
`);
console.log('generated', 3 + CITIES.length + POSTS.length, 'pages');
