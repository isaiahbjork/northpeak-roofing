# Port to Webflow

The static build is written the way a Webflow export looks, so each part maps one-to-one onto a Webflow project.

## Structure and classes (Client-First)

- Page shell: `page-wrapper` > `main-wrapper` > `section_*` > `padding-global` > `container-large` / `container-medium`.
- Type: `heading-style-h1` … `h5`, `eyebrow`, `text-color-muted`, `text-link`.
- Buttons: `button` with combo classes `is-amber`, `is-small`, `is-full`, `is-outline`, `is-outline-light`.
- Webflow native components already marked: navbar (`w-nav`, `w-nav-brand`, `w-nav-menu`, `w-nav-link`, `w-nav-button`), forms (`w-form`, `w-input`, `w-form-done`). Form names (`wf-form-Hero-Estimate`, `wf-form-Quote`, `wf-form-City-Estimate`) become Webflow form names, so submissions arrive separately in Site settings > Forms.
- Tokens: copy the `:root` variables in `src/styles.css` into Webflow Variables (colors: spruce, slate, snow, limestone, amber, red; spacing 4–128).
- Fonts: upload `public/fonts/*.woff2` as custom fonts (Archivo Expanded 800, Archivo SemiExp 600, Public Sans variable).

## CMS collections

**Service Areas** (template page `/areas/{slug}`; 8 items now)

| Field | Type | Notes |
|---|---|---|
| Name | Plain text | "Edina". The H1 is "Roof replacement in {Name}, MN." |
| Slug | Slug | `edina` |
| County | Plain text | |
| Neighborhoods | Plain text | Comma-separated, shown in the eyebrow |
| Housing stock | Plain text | First sentence of the intro |
| Local note | Plain text (long) | What we do differently in this city |
| Permit | Plain text | |
| Map shape key | Option | Matches `data-city` in the SVG map, so the current city is highlighted |
| Nearby projects | Multi-reference → Projects | Filtered list on the city page |
| SEO title / description | Plain text | |

**Projects** (Our work gallery and city pages)

| Field | Type |
|---|---|
| Title, Slug | Plain text, Slug |
| City | Reference → Service Areas |
| Neighborhood | Plain text |
| Material | Option (Architectural asphalt, Standing-seam metal, Flat/TPO, Siding, Gutters) |
| Days on site | Number |
| Year | Number |
| Note | Plain text |
| Before image, After image | Image (same size, 8:5) |
| Featured on home | Switch |

**Reviews**: Name, Neighborhood, City (ref), Date, Stars (number 1–5), Review (long text), Owner reply (long text), Featured (switch).

**FAQs**: Question, Answer (rich text), Order. The FAQPage JSON-LD is generated in an Embed from the same list.

**Services**: Name, Slug, Icon (image/SVG), One-liner, Starting price (text).

**Crew**: Name, Role, Years (number), Photo (image, optional; monogram is the fallback).

## Interactions: native vs custom code

| Piece | How |
|---|---|
| Nav scrolled state, mobile menu | Native Webflow Navbar + an interaction on page scroll (add shadow class) |
| FAQ accordion | Native `<details>` in an Embed, or Webflow Dropdown; either keeps keyboard support |
| Section fade-ups | Native Interactions (scroll into view, 22 px rise, 0.7 s). Skip anything already in the first viewport |
| Path cards / buttons hover | Native hover states |
| Live dates (install week, last job, © year) | Custom code, 20 lines (`initLive` in `src/common.js`); targets `[data-live]` spans so the CMS text is the no-JS fallback |
| **Roof cross-section explode** | GSAP custom code: `src/motion.js` (`initAnatomy`). ScrollTrigger pins `.anatomy_pin` for 300% of the viewport and scrubs a 0–1 value; each layer is its own SVG and is moved with `translate3d`, so it stays on the compositor. Paste the generated markup (`roofSVG()` output) into an Embed |
| Lenis smooth scroll | GSAP custom code (Lenis lerp 0.1, anchors offset -72) in the footer |
| Instant estimate + hand-off to the quote form | Custom code: `src/estimate-calc.mjs` + the estimator block in `src/main.js`. Prices per square live at the top of `estimate-calc.mjs` for the owner to change |
| Before/after slider | Custom code (range input over two images, keyboard accessible); images come from the Projects collection |
| Reviews carousel | Custom code (scroll-snap + prev/next buttons) over a Reviews collection list; Webflow Slider would also work |
| Map ↔ city list hover | Custom code (10 lines); the map SVG goes in an Embed and links to the CMS city pages |
| Crew intro dialog | Native `<dialog>` in an Embed; swap the transcript for the real video when it's shot |

GSAP ships free inside Webflow now, so `gsap` and `ScrollTrigger` load from Webflow's own GSAP setting; only Lenis needs a script tag.

## Reduced motion

Everything motion-related is gated by `prefers-reduced-motion`. In that mode Lenis, the pin and the reveals never load, the roof diagram shows fully exploded with numbered callouts, and the layer list shows every description.

## Images

Use Webflow's native Image element for every photo (it generates the responsive srcset and AVIF/WebP itself). Set the hero image to load Eager with high priority; everything else Lazy. Before/after pairs must be uploaded at the same size and framing (4:3); the comparison slider is custom code that clips the before image with `clip-path`. Add a **Projects** CMS field pair (Before image, After image) for it.
