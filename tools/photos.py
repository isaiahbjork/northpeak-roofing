"""Grade, crop and export the Unsplash photos (and AI-aged befores) into public/photos/.
One shared grade so the set reads like one shoot. Run: python3 tools/photos.py"""
import numpy as np
from PIL import Image, ImageEnhance
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / 'photos-incoming'
OUT = Path(__file__).resolve().parent.parent / 'public' / 'photos'
OUT.mkdir(parents=True, exist_ok=True)

def grade(im):
    im = ImageEnhance.Color(im.convert('RGB')).enhance(0.86)
    a = np.asarray(im, np.float32) / 255
    a = a * 0.94 + 0.03                         # soft contrast: lift blacks, roll off whites
    lum = a.mean(axis=2, keepdims=True)
    shadow = np.clip(1 - lum * 2.2, 0, 1) * 0.07  # spruce-tinted shadows
    a = a * (1 - shadow) + np.array([0.12, 0.23, 0.18]) * shadow
    hi = np.clip(lum * 1.6 - 0.8, 0, 1) * 0.05  # warm cream highlights
    a = a * (1 - hi) + np.array([0.98, 0.95, 0.88]) * hi
    a[..., 0] *= 1.015; a[..., 2] *= 0.975       # a touch warmer overall
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))

def crop_ar(im, ar, fx=0.5, fy=0.5):
    w, h = im.size
    if w / h > ar:
        nw = round(h * ar); x = round((w - nw) * fx); return im.crop((x, 0, x + nw, h))
    nh = round(w / ar); y = round((h - nh) * fy); return im.crop((0, y, w, y + nh))

def export(im, name, widths, q=(44, 68, 74)):
    for w in widths:
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w < im.width else im
        r.save(OUT / f'{name}-{w}.avif', quality=q[0], speed=4)
        r.save(OUT / f'{name}-{w}.webp', quality=q[1], method=6)
        if w == widths[0]: r.save(OUT / f'{name}-{w}.jpg', quality=q[2], optimize=True, progressive=True)  # legacy fallback only
    print(name, im.size, [(w, (OUT / f'{name}-{w}.avif').stat().st_size // 1024, (OUT / f'{name}-{w}.webp').stat().st_size // 1024) for w in widths])

op = lambda n: Image.open(SRC / f'{n}.jpg')

def sky(im, target=(203, 221, 233)):
    """Pull a blown-out cyan sky back to pale blue: bright, cyan-leaning pixels blend toward the target."""
    a = np.asarray(im, np.float32)
    lum = a.mean(axis=2) / 255
    cyan = np.clip(((a[..., 1] + a[..., 2]) / 2 - a[..., 0]) / 18, 0, 1)
    m = (np.clip((lum - 0.72) / 0.12, 0, 1) * cyan)[..., None]
    t = np.array(target, np.float32) + (a - a.mean(axis=2, keepdims=True)) * 0.25  # keep a little texture
    return Image.fromarray(np.clip(a * (1 - m) + t * m, 0, 255).astype(np.uint8))

# One photo per slot, site-wide (the build check in scripts/photo-audit.mjs enforces it).
# Hero (desktop 5:6 and phones 6:5): the harnessed Raze Solar crew. The only other slot they fill is "Every slope".
export(crop_ar(sky(grade(op('MyBBMM317A4'))), 5 / 6, 0.29), 'hero', [640, 960, 1280])
export(crop_ar(sky(grade(op('umJz4M-iCOw'))), 6 / 5, 0.4, 0.6), 'hero-wide', [480, 800])
export(crop_ar(grade(op('RGkNFjRPyO0')), 4 / 3, 0.4, 0.5), 'tearoff', [560, 900])     # "Every slope": both tied off
export(crop_ar(grade(op('IotpiEKbO60')), 4 / 3, 0.5, 0.42), 'process', [560, 900])    # "Last day": finished eave, clean gutter
export(crop_ar(grade(op('obrHO1J128c')), 4 / 5, 0.5, 0.5), 'storm', [560, 900])       # summer hail on the lawn
# Dave (owner): 4:5 portrait, on the ground. Also used as the round byline avatar (160).
D = grade(op('ZHRt6KThVOw'))
export(D.crop((939, 1330, 1989, 2642)), 'dave', [480, 960])        # 4:5, chest-up with room above
export(D.crop((1144, 1420, 1784, 2060)), 'dave-face', [160, 320])  # square head-and-shoulders for bylines

# City pages: one house per city, matched to the housing stock the copy describes (21:8 band).
CITIES = {'edina': ('eOE5suDzMaY', 0.5, 0.62), 'minneapolis': ('7bNemZ5dCWY', 0.5, 0.45), 'st-paul': ('QCcQHN0xNpE', 0.5, 0.5),
          'woodbury': ('U6Q6zVDgmSs', 0.5, 0.45), 'maple-grove': ('3Ignkeds3w8', 0.5, 0.5), 'bloomington': ('irTYaivRgoo', 0.5, 0.4),
          'eagan': ('178j8tJrNlc', 0.5, 0.45), 'plymouth': ('ITzfgP77DTg', 0.5, 0.42)}
ZOOM = {'edina': (360, 372, 1800, 921)}  # the rambler is small in its frame: crop in so the roof fills the band
for slug, (src, fx, fy) in CITIES.items():
    im = grade(op(src))
    im = im.crop(ZOOM[slug]) if slug in ZOOM else crop_ar(im, 21 / 8, fx, fy)
    export(im, f'city-{slug}', [800, 1600] if im.width >= 1600 else [800, im.width])

# Service pages (16:9): photos used nowhere else.
SVC = [('svc-repair', 'IiHDQ75iu80', 0.6, 0.45), ('svc-chimney', 'j30Om-Gwmv0', 0.62, 0.5), ('svc-winter', 'lpb1uhmSluM', 0.5, 0.45), ('svc-metal', 'Mu9uo42SXEY', 0.5, 0.5),
       ('svc-storm', 'ERMeJ51f-Ik', 0.5, 0.5), ('svc-siding', 'gvt-wjGk4S4', 0.5, 0.4)]
for name, src, fx, fy in SVC:
    export(crop_ar(grade(op(src)), 16 / 9, fx, fy), name, [720, 1200])

# Before/after pairs: the AI-aged "before" was registered onto its "after" (SIFT + RANSAC homography, tools/align.py)
# and both were cropped to the same 4:3 frame, so every line, window and chimney sits in the same place.
def pair(slug, name):
    export(grade(op(f'aligned-{slug}-after')), f'{name}-after', [600, 1200])
    export(grade(op(f'aligned-{slug}-before')), f'{name}-before', [600, 1200])

pair('Wzub0VR4OHU', 'ba-edina')
pair('mrSuM73pmsw', 'ba-woodbury')
pair('VcWqA204WWY', 'ba-stpaul')

# blog cover photos: 16:9, one per post (blog/<slug>.html), none used anywhere else
BLOG = [('ice-dams', 'BYiis3t1eMw', 0.5, 0.5), ('hail-claim', 'f6cVTolEhQE', 0.5, 0.55), ('metal-vs-shingles', 'YldJ2NIz1Yo', 0.5, 0.5),
        ('cost', 'rmIPODeK8WM', 0.5, 0.5), ('signs', 'sGKPL8-gj6s', 0.5, 0.5), ('permits', '7fSkMxgQugA', 0.5, 0.45),
        ('timing', 'IYfp2Ixe9nM', 0.5, 0.45), ('ventilation', 'TnhkSNZPXd8', 0.5, 0.5)]
for name, src, fx, fy in BLOG:
    im = crop_ar(grade(op(src)), 16 / 9, fx, fy)
    export(im, f'blog-{name}', [720, 1200] if im.width >= 1200 else [720, im.width])
