# Northpeak Roofing & Exteriors

The website for a family-owned roofer in the Twin Cities: a home page, six service pages, eight city pages, an eight-article blog and a 404, all built to make the phone ring.

![The hero with the quote form, dragging the before/after slider, then the roof coming apart layer by layer as you scroll](docs/scroll.gif)

**Case study (71 s)** · click the frame to play

[![Northpeak Roofing case study video, 71 seconds](docs/case-study-poster.jpg)](https://isaiahbjork.github.io/northpeak-roofing/case-study.mp4)

**Live site:** https://isaiahbjork.github.io/northpeak-roofing/

## What's inside

- **Before and after.** The slider has three photo pairs, each registered with OpenCV so the two images line up to the pixel. It is keyboard accessible and carries a scope line per job.
- **The instant estimate.** It takes finished living area (with the pitch assumption stated), garage, stories, roof shape and material, and returns a price range and a monthly figure. "Where the money goes" splits that price into materials, crew labour, tear-off, permit and overhead. The estimate hands its answers to the quote form, so nobody types them twice.
- **Anatomy of a Northpeak roof.** In a pinned scroll story, an isometric roof cross-section comes apart into its eight layers in building-code order (IRC R905.2.8.5): the roof decking, drip edge, ice and water shield, underlayment, rake edge, starter strip, shingles and ridge vent.
- **Four promises on paper.** Each sits next to a drawn warranty certificate, with a financing band and a worked example.
- **A service-area map from real data.** City limits, county lines, rivers, lakes and interstates come from US Census Bureau TIGERweb, projected and simplified by `tools/geo.py`. The eight service cities are clickable inline SVG that tours each drive from the crew yard.
- **Meet Dave.** The owner's portrait opens a dialog with his 60-second story ("I still climb every roof we quote"), beside the crew list.
- **Conversion basics.** The phone number is in the utility bar and nav, phones get a fixed Call / Free estimate / Text us bar, the service area is in the H1, and a three-field quote form sits above the fold. City pages preset the address placeholder to their own streets.

## Screens

| Desktop | |
|---|---|
| ![Hero and quote form](docs/screens/desktop-1.jpg) | ![Instant estimate](docs/screens/desktop-2.jpg) |
| ![Roof anatomy](docs/screens/desktop-3.jpg) | ![Service-area map](docs/screens/desktop-4.jpg) |

| Mobile | | | |
|---|---|---|---|
| ![Hero](docs/screens/mobile-1.jpg) | ![Before and after](docs/screens/mobile-2.jpg) | ![Estimate](docs/screens/mobile-3.jpg) | ![City page](docs/screens/mobile-4.jpg) |

## Stack

Vite 8, vanilla JavaScript, GSAP 3 with ScrollTrigger, and Lenis. Every illustration is SVG generated in code. Photos are processed with Python (NumPy, Pillow, OpenCV).

## How it's built

- **Pages from content.** `scripts/gen.mjs` writes the home page, the city pages and the 404 from `src/content.mjs` (copy, cities, reviews, FAQs) and the SVG generators. `scripts/gen-services.mjs` writes the service pages. Edit content there, not in the HTML. The markup follows Client-First, and [docs/webflow-port.md](docs/webflow-port.md) maps it to Webflow classes, CMS collections and interactions.
- **One pricing model.** `src/estimate-calc.mjs` drives the instant estimate and the cost tables in the 2026 roof-cost article, so the two can never disagree.
- **Photos as `<picture>`.** Every photo is AVIF, WebP and a small JPEG, written by `pic()` in `scripts/gen.mjs` with real dimensions. The hero is `fetchpriority="high"`. `scripts/photo-audit.mjs` fails the build if one photo fills two slots.
- **Pixel-registered befores.** `tools/align.py` registers each before photo onto its after with SIFT features and a RANSAC homography (median reprojection error under 1 px), then crops both to the same frame.
- **Light map.** The map geometry ships as two cached SVG files rather than inline markup. The home document is about 45 KB compressed.
- **CSS inlined at build** (`scripts/inline-css.mjs`). Blog CSS is a separate stylesheet that only blog pages inline.
- **A speed fix that matters.** The reviews track uses scroll snap without CSS `scroll-behavior: smooth`. With mandatory snap, smooth scrolling animated the first snap during load and held LCP back by about half a second, so the arrow buttons request smooth scrolling in JS instead.
- **Live dates.** "Booking installs for the week of …" is computed from today's date and skips the Christmas to New Year weeks, with plain no-JS fallbacks.

## Performance

Lighthouse 12.8, mobile, on the live home page (measured 2026-12-05, median of three runs):

| Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| 99 | 100 | 100 | 100 | 1.4 s | 100 ms | 0 |

## Run locally

```bash
npm ci
npm run dev           # generates the HTML pages, then starts Vite
npm run build         # dist/ with base /northpeak-roofing/
python3 tools/geo.py  # only when the map data changes
```

`tools/deploy.sh` publishes the build to `gh-pages`. `node tools/verify-live.mjs` checks the live pages for console errors and failed requests, and tests the estimate hand-off and the forms.

## Credits

The landscape and house photos are from Unsplash (Unsplash License). The branded crew, job, hail and team photos were made with Google Flow from written prompts and the brand kit; they are AI-generated, and the before images are AI-edited reconstructions, which the site states under the slider. The map data is from the US Census Bureau (public domain). Archivo and Public Sans are SIL OFL. See [CREDITS.md](CREDITS.md).

Designed and built by [Isaiah Bjorklund](https://isaiahbjork.com).
