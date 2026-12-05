# Credits

## Photos (Unsplash License: free to use, credit not required but given)

All photos were colour-graded with one shared grade (`tools/photos.py`) so the set reads like one shoot, then resized to AVIF/WebP (plus one small JPG fallback) in `public/photos/`.

| Used for | Unsplash photo | Photographer |
|---|---|---|
| "Last day" (finished eave and gutter) | https://unsplash.com/photos/IotpiEKbO60 | Nathan Franklin |
| Storm section (hailstone in the lawn, cropped so the whole stone is in frame) | https://unsplash.com/photos/obrHO1J128c | Champers Fu |
| Dave, owner (crew section, blog bylines) | https://unsplash.com/photos/ZHRt6KThVOw | GN Group |
| City page: Edina (brick rambler, hip roof; house-number plaque blanked) | https://unsplash.com/photos/Ny6ZtbducqU | Roger Starnes Sr |
| City page: Minneapolis | https://unsplash.com/photos/7bNemZ5dCWY | Roger Starnes Sr |
| City page: St. Paul (Victorian, chimney and valleys) | https://unsplash.com/photos/jDTQTylw3Bo | Roger Starnes Sr |
| City page: Woodbury | https://unsplash.com/photos/U6Q6zVDgmSs | Johnson |
| City page: Maple Grove | https://unsplash.com/photos/3Ignkeds3w8 | Dillon Kydd |
| City page: Bloomington (split-entry) | https://unsplash.com/photos/4IE-NmsIwsA | Roger Starnes Sr |
| City page: Eagan (brick ranch, hip roof) | https://unsplash.com/photos/ph6qQVK00n0 | Roger Starnes Sr |
| City page: Plymouth (large two-story, stacked gables) | https://unsplash.com/photos/1XRV7Z4lhGo | Roger Starnes Sr |
| Service page: roof repair (harnessed roofer) | https://unsplash.com/photos/IiHDQ75iu80 | Jon Tyson |
| Service page: chimney and flashing (harnessed worker) | https://unsplash.com/photos/j30Om-Gwmv0 | Andras Adam |
| Service page: winter / ice dams (house after snowfall) | https://unsplash.com/photos/lpb1uhmSluM | Sydney Moore |
| Service page: metal roofing | https://unsplash.com/photos/Mu9uo42SXEY | Ryunosuke Kikuno |
| Service page: siding (lap siding and chimney) | https://unsplash.com/photos/gvt-wjGk4S4 | Zachary Keimig |
| Blog: ice dams (cover) | https://unsplash.com/photos/BYiis3t1eMw | Izzy Park |
| Blog: hail claims (cover) | https://unsplash.com/photos/f6cVTolEhQE | Pavel Neznanov |
| Blog: metal vs shingles (cover) | https://unsplash.com/photos/YldJ2NIz1Yo | Meg |
| Blog: roof cost (cover) | https://unsplash.com/photos/rmIPODeK8WM | Will Haddock |
| Blog: signs you need a new roof (cover) | https://unsplash.com/photos/sGKPL8-gj6s | Michał Grabolus |
| Blog: permits (cover) | https://unsplash.com/photos/7fSkMxgQugA | Chelaxy Designs |
| Blog: best time to replace (cover) | https://unsplash.com/photos/IYfp2Ixe9nM | Phil Hearing |
| Blog: attic ventilation (cover) | https://unsplash.com/photos/TnhkSNZPXd8 | Yucel M |
| Before/after "Edina", after | https://unsplash.com/photos/Wzub0VR4OHU | Zachary Keimig |
| Before/after "Woodbury", after | https://unsplash.com/photos/mrSuM73pmsw | see Unsplash page |
| Before/after "St. Paul", after | https://unsplash.com/photos/VcWqA204WWY | see Unsplash page |

**One photo per slot.** No photo appears in two places on the site, except that the three jobs on the roof-replacement page are the same jobs (and photos) shown on their city pages.

## Branded crew, job, hail and team photos (Google Flow, round 4)

Made with Google Flow (Nano Banana 2.1, free daily images) in December 2026, then graded with the shared grade in `tools/photos.py`. The method: find a real photo of the exact kind of shot (a roofing crew on a roof, a tear-off day with the truck and dump trailer, a drone shot of a finished roof, chalk-circled hail hits, an outdoor team headshot) on real roofing-company sites and image search, attach it to Flow as a style and composition reference together with the Northpeak logo, and ask for that shot with Northpeak's crew shirts, truck door, yard sign and styling. The references were used for style only: the people are invented, and no other company's name, logo or branding appears. Prompts are in `photos-incoming/flow/LOG.md`.

| Used for | File (photos-incoming/flow/) |
|---|---|
| Hero, desktop (three roofers nailing a course) | crew-row.jpg |
| Hero, phones (snapping a chalk line) | crew-chalkline.jpg |
| "Day one" (tear-off to the deck) | crew-tearoff.jpg |
| Roof-replacement page band (crew close-up) | crew-close.jpg |
| City "Jobs near you" + replacement page jobs (8) | job-*.jpg |
| Storm page band (chalked test square) and hail grid (3) | hail-square.jpg, hail-bruise.jpg, hail-vent.jpg, hail-gutter.jpg |
| Team headshots (Marco, Hannah, Jalen) | head-*.jpg |

These are AI-generated images, not photos of real Northpeak jobs or staff.

**Before images are AI-edited illustrations of roof wear.** The site says so under the slider ("Before image is a reconstruction"). Each "before" in the slider is the matching after photo, edited with Google Flow (Nano Banana Pro) to add moss, curled and missing shingles. They are not photos of real damage, and the houses are not Northpeak jobs. `tools/photos.py` reads pairs that were registered with OpenCV (SIFT features + a RANSAC homography, median error under 1 px) and cropped to the same 4:3 frame, so the house lines up exactly when you drag the slider.

## Map data

- **US Census Bureau TIGERweb** (public domain, tigerweb.geo.census.gov): counties, incorporated places, areal hydrography and primary roads for the metro, saved in `tools/geo-raw/` and projected by `tools/geo.py`.

## Everything else

- **Original illustrations** (drawn in code in `src/svg/`): roof cross-section ("Anatomy of a Northpeak roof", 8 layers in IRC R905.2.8.5 order), map styling and labels, icon set, warranty badge, estimator shape glyphs, logo. The older illustrated hero, project houses and crew poster are retired from the pages; the generators stay in `src/svg/houses.mjs`.
- **No badges or seals.** The proof strip under the hero states the business's own figures in type. No manufacturer, BBB or Google marks are used.
- **Fonts:** Archivo (static Expanded 800 and SemiExpanded 600 instances cut from the variable font) and Public Sans, both SIL Open Font License, via the @fontsource npm packages. Inter (OFL) is used only on the cover images.
- **Libraries:** GSAP 3 + ScrollTrigger (free license), Lenis (MIT), Vite (MIT), Playwright (Apache-2.0, screenshots and video only).
- Northpeak Roofing & Exteriors, its staff, reviews, licence number and 555 phone number are fictional. The people in the photos are not Northpeak staff.
