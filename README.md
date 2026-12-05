# Northpeak Roofing & Exteriors: roofing website, Twin Cities (Webflow-ready build)

Live: https://isaiahbjork.github.io/northpeak-roofing/
Repo: https://github.com/isaiahbjork/northpeak-roofing (source on `main`, build on `gh-pages`)

A home page, 6 service pages, 8 CMS-style city pages, a blog with 8 articles and a designed 404 for a family-owned roofer in the Twin Cities. The goal was a roofing site that looks like a studio made it but is built to make the phone ring.

## What's on it

- **Converting basics:** phone in the utility bar and nav; a fixed Call / Free estimate / Text us bar on phones; the service area in the H1; rating, family-owned, 25-year warranty and 0% financing in the first screen; a 3-field quote form (address, phone, "what's going on?" chips) above the fold on desktop; on city pages the address placeholder names that city ("1234 Elm St, St. Paul"). On phones the bar stays tucked away while the hero form is on screen, so it never covers the form's own button. After submit the card shows a confirmation with the visitor's number and a callback time worked out from the posted office hours on the office's own clock (America/Chicago; Mon–Fri 7a–6p, Sat 8a–1p): "by 9:00 am" inside hours (now + 60 minutes, rounded up to 5, never past closing), otherwise the next opening ("first thing Monday, 7–8 am"); visitors outside Central time see "Central" after the time (`callbackWhen()` in `src/common.js`), the next three steps, optional "help us prep" chips and the storm line. The form isn't wired to an inbox in this build, and the confirmation says so in one line of fine print; in production it posts to the client's CRM or form service.
- **Signature moment:** "Anatomy of a Northpeak roof", a pinned scroll story where an isometric roof cross-section comes apart into its 8 layers in code order (IRC R905.2.8.5: eave drip edge on the bare deck under the ice & water shield, rake drip edge over the underlayment, starter on eaves and rakes, ridge vent over a cut ridge slot with soffit intake below). Each step lifts everything above the active layer, so its highlight and callout sit on a visible surface; the lifted layers fade back. It closes with "Every layer, every roof. In writing." On desktop the pinned screen is exactly one viewport tall and its type, spacing and roof scale with the viewport height (the intro and kicker drop out on short screens), so the full list, the active layer's text and the whole roof stay visible from a 650 px laptop viewport to a tall monitor; `motion.js` reserves the list's tallest state so nothing re-centres between steps. Phones and tablets show one layer's text at a time above the roof.
- **Instant estimate:** finished living area (with the 7/12-pitch assumption stated), attached garage or not, stories, roof shape (SVG glyph buttons) and material give a price range and a monthly figure; The price card also shows "Where the money goes": a five-part bar and rows (materials, crew labor, tear-off and disposal, permit/insurance/warranty, and overhead and profit at 18% for shingles, 15% for metal) that follow the material and the range (`SPLIT` in `src/estimate-calc.mjs`). Under Stories, one line explains why a rambler can cost more than a two-story: ramblers have more roof per square foot of house. The replacement page's cost table and the cost guide say the same under their tables. "Get your exact quote" carries the answers into the quote form and focuses the address field.
- **Trust:** a typographic proof strip under the hero (4.9★ from 612 reviews, 1,900 roofs since 2019, 25-yr written warranty, 9-yr average crew tenure, $2M insurance, 48-hr free storm inspection), with the license number in small type underneath and no seals, badges or certification claims; a 4-step storm/insurance-claim section (free inspection, every slope photographed, we meet your adjuster, you pay only your deductible).
- **Honest "live" details:** "Booking installs for the week of …" is computed from today's date in `src/common.js` (`initLive`) and skips the Christmas–New Year weeks (a Monday from Dec 20 to Jan 1 rolls to the first Monday after New Year's Day), with plain no-JS fallbacks ("this week", "about two weeks out"); review dates are relative; © year from JS.
- Before/after slider (3 photo pairs registered with OpenCV so they line up to the pixel, keyboard accessible, with a scope line per job), Google-style reviews with owner replies and rating bars, four written promises next to a drawn warranty certificate, financing band with a worked example, a service-area map linked to the city pages, crew card that opens Dave's 60-second story, FAQ with FAQPage schema, RoofingContractor schema. City pages add a local review and two local FAQs.
- **Service-area map from real data:** city limits, county lines, the Mississippi, Minnesota and St. Croix rivers, lakes and the interstates come from US Census Bureau TIGERweb (saved in `tools/geo-raw/`), projected and simplified by `tools/geo.py` into `src/svg/metro.json`. The eight service cities are inline, clickable SVG; the heavy layers ship as two cached SVG files (`public/map/`, written by `writeMapLayers()` in `src/svg/map.mjs`) so the HTML stays light. Motion: the water and road network wipes down the map, the cities fill in nearest-first from the Roseville yard, then the map tours each city's drive from the yard (route line + minutes) until you hover or focus a city. Reduced motion and no-JS get the finished map.
- **Service pages (`/services/`):** roof replacement, storm and hail damage, roof repair (with emergency tarping), gutters, siding and commercial flat roofs, plus an index. Each has the hero form with its intent preset, the proof strip, its own core block (the replacement page has the 10-line "What's in every quote", the exploded roof, a Day 0–3 timeline and a cost table from the estimator's model; repair has a typical-price table), 3 reviews, 5 FAQs with FAQPage schema, Service schema with the 8 cities, city links and related posts. The nav's Services menu opens a panel on desktop and an accordion on phones. Below 1,200 px the links fold into the menu button and the phone number and "Free estimate" stay in the bar. Generated by `scripts/gen-services.mjs` from `src/services.mjs`.
- **Blog (`/blog/`):** an index with a featured post and a topic filter, and 8 articles written for Twin Cities search intent: ice dams, hail claims under Minnesota law, metal vs shingles, 2026 roof costs (tables computed from the same model as the instant estimate), signs you need a new roof, permits by city, timing, attic ventilation. Each post has a title under 60 characters, a meta description under 160, canonical and og:article tags, BlogPosting + BreadcrumbList + FAQPage JSON-LD, a sticky "On this page" list, an author box, related posts, and internal links to the city pages and home sections. City pages and the home page link back to the posts. Content lives in `src/blog.mjs`; `scripts/gen.mjs` writes `blog/*.html`, `public/sitemap.xml` and `public/robots.txt`.
- **Photos:** 28 free Unsplash photos with one shared colour grade (`tools/photos.py`), one photo per slot site-wide (checked at build by `scripts/photo-audit.mjs`): harnessed crew only in the hero and "Every slope", a 22-year owner for Dave (captioned as a walkthrough before a quote, since he is indoors), summer hail for the storm section (cropped so the whole stone is in frame), and one house per city page matched to its housing stock: a Victorian with a chimney and valleys for St. Paul, a brick hip-roof rambler for Edina, a split-entry for Bloomington, a brick ranch for Eagan and a big stacked-gable two-story for Plymouth (December 2026 swap; no signs, plates or foreign landmarks, and one house-number plaque blanked in `tools/photos.py`). The before images are AI-edited versions of the after photos (labelled in `CREDITS.md`), aligned by `tools/align.py`. The anatomy cross-section, map, seals and icons are original SVG.
- **One brand mark, used sparingly:** the amber snapped chalk line appears twice, above the hero headline and under the closing quote form's heading, not under every section title.

## Photo slots

Every photo is a `<picture>` (AVIF, WebP, small JPG fallback) written by `pic()` in `scripts/gen.mjs`; swap a client's photos by dropping new sources in `photos-incoming/` and re-running `python3 tools/photos.py`.

| Slot | Files | Size / crop |
|---|---|---|
| Hero (`data-photo-slot="hero"`) | `hero-*.{avif,webp}` desktop 5:6, `hero-wide-*` phones 6:5 | 640/960/1280 and 480/800 wide, `fetchpriority="high"` |
| Before/after ×3 (`data-photo-slot="ba-edina"` …) | `ba-<city>-before-*`, `ba-<city>-after-*` | 4:3, both images exactly the same size and framing |
| Owner portrait (`data-photo-slot="dave"`) | `dave-*`, `dave-face-*` (bylines) | 4:5, 1:1 |
| Process pair, storm section, city bands, service pages | `tearoff-*`, `process-*`, `storm-*`, `city-<slug>-*`, `svc-*` | 4:3, 4:5, 21:8, 16:9 |

## Numbers (Lighthouse 13.7, mobile unless noted, live URL, 2026-12-05, after round 3)

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| Home, 3 runs | 100 / 99 / 100 | 100 | 100 | 100 | 1.1 s | 70–110 ms |
| Roof replacement service page | 100 | 100 | 100 | 100 | 0.9 s | 90 ms |
| Blog post (ice dams) | 100 | 100 | 100 | 100 | 1.2 s | 0 ms |
| Edina city page | 100 | 100 | 100 | 100 | 1.0 s | 0 ms |
| Home, desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms |

After the December 5 fix pass (city photos, callback hours, estimator split, proof strip), Lighthouse 12.8 mobile on the live site: home, 2 runs: performance 100 and 100, accessibility, best practices and SEO 100, LCP 1.5 s and 1.4 s, TBT 80 and 60 ms, CLS 0.001; St. Paul city page: 100 / 100 / 100 / 100, LCP 1.0 s, TBT 60 ms, CLS 0.013 (`lighthouse/fix1-*.json`, machine load average about 10).

All runs were taken while other jobs were loading the test machine (load average 30–55). Two more home runs after the final deploy with Lighthouse 12 (mobile, live): performance 99 and 100, accessibility, best practices and SEO 100, LCP 1.6 s and 1.4 s, TBT 10 and 60 ms, CLS 0.001 (`lighthouse/r3-final-home-mobile-*.json`). Eight earlier home runs the same morning, before the reviews-track fix below, scored 99 ×5, 100 ×2, 98 ×1 with LCP at 1.2–1.6 s.

Round-2 reports are in `lighthouse/` (`r2-*`). The home document is about 45 KB compressed; the map's geometry ships as two cached SVG files, not inline. CSS for the blog is a separate stylesheet that only blog pages inline.

Speed work: the reviews track has scroll snap but no CSS `scroll-behavior: smooth` (with mandatory snap that animated the track's first snap during load, which held LCP back by about half a second and can stop Chrome reporting LCP at all; the arrow buttons ask for smooth scrolling in JS instead). CSS is inlined into every page at build (`scripts/inline-css.mjs`), only the heading font is preloaded (`font-display: swap` with a width-matched Arial Black fallback at `size-adjust: 111%`), GSAP + ScrollTrigger + Lenis (51 KB gzip) load on the first scroll/tap/key or after 4 s idle, never for reduced-motion users. Hero photo: AVIF 16 KB (phone) / 32 KB (desktop) with `fetchpriority="high"`; on phones it sits below the form, so it is not the LCP. Reports are in `lighthouse/`.

## Build

```bash
npm install
npm run dev       # generates the HTML pages, then starts Vite
npm run build     # -> dist/ (base path /northpeak-roofing/)
python3 tools/geo.py  # only if the map data changes
./tools/deploy.sh # source -> main, dist -> gh-pages
```

`scripts/gen.mjs` writes `index.html`, `areas/*.html` and `404.html` from `src/content.mjs` (copy, cities, reviews, FAQs) and the SVG generators, so the markup reads like a Webflow export. Edit content there, not in the HTML.

Tools: `tools/shots.mjs` (review screenshots at 1440 and 390), `tools/verify-live.mjs` (console errors, failed requests, estimate hand-off and form checks), `tools/media.mjs` (cover, shots, og image), `tools/demo.mjs` (demo.mp4 via CDP screencast + ffmpeg). Playwright uses the cached Chrome for Testing build.

Porting to Webflow (classes, CMS collections, native vs custom interactions): see `WEBFLOW_PORT.md`.

## Files

- `cover.png`, `shot-1.png` … `shot-6.png` (shot-4 is the map, shot-5 the blog), `demo.mp4`, `upwork.md`, `JUDGE_R2.md` (round-2 judge pass and what was fixed), `JUDGE_R3.md` (round-3 category judge, 7.1), `JUDGE_R3_FINAL.md` and `JUDGE_R3_FINAL2.md` (independent judges after the round-3 build and the fix pass: 7.6, then 7.8)
- `src/` styles, JS, content and SVG generators; `scripts/gen.mjs`; `public/` fonts, favicon, og image
