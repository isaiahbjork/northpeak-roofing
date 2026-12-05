# Credits

## Photos (Unsplash License: free to use, credit not required but given)

All photos were colour-graded with one shared grade (`tools/photos.py`) so the set reads like one shoot, then resized to AVIF/WebP (plus one small JPG fallback) in `public/photos/`.

| Used for | Unsplash photo | Photographer |
|---|---|---|
| Hero, desktop (two roofers tied off, chalk line) | https://unsplash.com/photos/MyBBMM317A4 | Raze Solar |
| Hero, phones (two roofers nailing shingles) | https://unsplash.com/photos/umJz4M-iCOw | Raze Solar |
| "Every slope" (both roofers tied off) | https://unsplash.com/photos/RGkNFjRPyO0 | Raze Solar |
| "Last day" (finished eave and gutter) | https://unsplash.com/photos/IotpiEKbO60 | Nathan Franklin |
| Storm section (hailstone in the lawn) | https://unsplash.com/photos/obrHO1J128c | Champers Fu |
| Dave, owner (crew section, blog bylines) | https://unsplash.com/photos/ZHRt6KThVOw | GN Group |
| City page: Edina | https://unsplash.com/photos/eOE5suDzMaY | Roger Starnes Sr |
| City page: Minneapolis | https://unsplash.com/photos/7bNemZ5dCWY | Roger Starnes Sr |
| City page: St. Paul | https://unsplash.com/photos/QCcQHN0xNpE | T (tanyabarrow) |
| City page: Woodbury | https://unsplash.com/photos/U6Q6zVDgmSs | Johnson |
| City page: Maple Grove | https://unsplash.com/photos/3Ignkeds3w8 | Dillon Kydd |
| City page: Bloomington | https://unsplash.com/photos/irTYaivRgoo | Chelaxy Designs |
| City page: Eagan | https://unsplash.com/photos/178j8tJrNlc | todd kent |
| City page: Plymouth | https://unsplash.com/photos/ITzfgP77DTg | Aubrey Odom |
| Service page: roof repair (harnessed roofer) | https://unsplash.com/photos/IiHDQ75iu80 | Jon Tyson |
| Service page: chimney and flashing (harnessed worker) | https://unsplash.com/photos/j30Om-Gwmv0 | Andras Adam |
| Service page: winter / ice dams (house after snowfall) | https://unsplash.com/photos/lpb1uhmSluM | Sydney Moore |
| Service page: metal roofing | https://unsplash.com/photos/Mu9uo42SXEY | Ryunosuke Kikuno |
| Service page: storm and hail (hailstones) | https://unsplash.com/photos/ERMeJ51f-Ik | Cody A |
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

**One photo per slot.** No photo appears in two places on the site; the Raze Solar crew series is used only for the hero and "Every slope".

**Before images are AI-edited illustrations of roof wear.** Each "before" in the slider is the matching after photo, edited with Google Flow (Nano Banana Pro) to add moss, curled and missing shingles. They are not photos of real damage, and the houses are not Northpeak jobs. `tools/photos.py` reads pairs that were registered with OpenCV (SIFT features + a RANSAC homography, median error under 1 px) and cropped to the same 4:3 frame, so the house lines up exactly when you drag the slider.

## Map data

- **US Census Bureau TIGERweb** (public domain, tigerweb.geo.census.gov): counties, incorporated places, areal hydrography and primary roads for the metro, saved in `tools/geo-raw/` and projected by `tools/geo.py`.

## Everything else

- **Original illustrations** (drawn in code in `src/svg/`): roof cross-section ("Anatomy of a Northpeak roof", 8 layers in IRC R905.2.8.5 order), map styling and labels, icon set, warranty badge, estimator shape glyphs, logo. The older illustrated hero, project houses and crew poster are retired from the pages; the generators stay in `src/svg/houses.mjs`.
- **No badges or seals.** The proof strip under the hero states the business's own figures in type. No manufacturer, BBB or Google marks are used.
- **Fonts:** Archivo (static Expanded 800 and SemiExpanded 600 instances cut from the variable font) and Public Sans, both SIL Open Font License, via the @fontsource npm packages. Inter (OFL) is used only on the cover images.
- **Libraries:** GSAP 3 + ScrollTrigger (free license), Lenis (MIT), Vite (MIT), Playwright (Apache-2.0, screenshots and video only).
- Northpeak Roofing & Exteriors, its staff, reviews, licence number and 555 phone number are fictional. The people in the photos are not Northpeak staff.
