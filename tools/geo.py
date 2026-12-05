#!/usr/bin/env python3
"""Builds src/svg/metro.json (SVG paths for the service-area map) from US Census TIGERweb data.

Source: TIGERweb REST services (tigerweb.geo.census.gov), current vintage, saved in tools/geo-raw/:
  counties.json  State_County layer 1 (Counties), STATE=27
  places.json    Places_CouSub_ConCity_SubMCD layer 4 (Incorporated Places), STATE=27
  water.json     Hydro layer 1 (Areal Hydrography): Mississippi, Minnesota, St. Croix rivers
  lakes.json     Hydro layer 1, lakes (H2030) over 1.5 km2
  roads.json     Transportation layer 2 (Primary Roads), interstates
All requested in EPSG:4326 for the envelope -93.65,44.72,-92.78,45.22.

Projection: a local equirectangular projection centred on the metro (x scaled by cos of the centre
latitude), which is true to within a fraction of a pixel at this size. Run: python3 tools/geo.py
"""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, 'geo-raw')
OUT = os.path.join(HERE, '..', 'src', 'svg', 'metro.json')

LON0, LON1, LAT0, LAT1 = -93.575, -92.84, 44.752, 45.162   # visible frame
W = 1200
K = W / ((LON1 - LON0) * math.cos(math.radians((LAT0 + LAT1) / 2)))
H = round((LAT1 - LAT0) * K)
COS = math.cos(math.radians((LAT0 + LAT1) / 2))
PAD = 24  # clip rectangle sits outside the frame so clipping seams never show

SERVICE = {  # Census place name -> site slug
    'Minneapolis city': 'minneapolis', 'St. Paul city': 'st-paul', 'Edina city': 'edina',
    'Bloomington city': 'bloomington', 'Woodbury city': 'woodbury', 'Maple Grove city': 'maple-grove',
    'Eagan city': 'eagan', 'Plymouth city': 'plymouth',
}
CONTEXT_LABELS = ['Brooklyn Park', 'Minnetonka', 'Eden Prairie', 'Burnsville', 'Richfield', 'St. Louis Park',
                  'Maplewood', 'Cottage Grove', 'Shoreview', 'Fridley', 'Golden Valley', 'White Bear Lake', 'Lake Elmo']
HQ = (-93.1668, 45.0121)  # 2418 Snelling Ave N, Roseville


def proj(lon, lat):
    return ((lon - LON0) * COS * K, (LAT1 - lat) * K)


def load(name):
    with open(os.path.join(RAW, name + '.json')) as f:
        return json.load(f)['features']


def rings(geom):
    if geom['type'] == 'Polygon':
        return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon':
        return geom['coordinates']
    return []


def lines(geom):
    if geom['type'] == 'LineString':
        return [geom['coordinates']]
    if geom['type'] == 'MultiLineString':
        return geom['coordinates']
    return []


def dp(pts, tol):
    """Douglas-Peucker simplification."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]; bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy) or 1e-9
        best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L
            if d > best:
                best, bi = d, i
        if best > tol:
            keep[bi] = True
            stack += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def clip_poly(pts):
    """Sutherland-Hodgman against the padded frame."""
    x0, y0, x1, y1 = -PAD, -PAD, W + PAD, H + PAD
    def clip(ps, inside, inter):
        out = []
        for i in range(len(ps)):
            cur, prev = ps[i], ps[i - 1]
            if inside(cur):
                if not inside(prev):
                    out.append(inter(prev, cur))
                out.append(cur)
            elif inside(prev):
                out.append(inter(prev, cur))
        return out
    def ix(x):
        return lambda p, q: (x, p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0]))
    def iy(y):
        return lambda p, q: (p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]), y)
    for inside, inter in [(lambda p: p[0] >= x0, ix(x0)), (lambda p: p[0] <= x1, ix(x1)),
                          (lambda p: p[1] >= y0, iy(y0)), (lambda p: p[1] <= y1, iy(y1))]:
        pts = clip(pts, inside, inter)
        if not pts:
            return []
    return pts


def inframe(p, pad=PAD):
    return -pad <= p[0] <= W + pad and -pad <= p[1] <= H + pad


def fmt(pts, close):
    # relative integer coordinates keep the inline SVG small
    pts = [(round(x), round(y)) for x, y in pts]
    s = f'M{pts[0][0]} {pts[0][1]}'
    rel = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if (x1, y1) != (x0, y0):
            rel.append(f'{x1 - x0} {y1 - y0}'.replace(' -', '-'))
    if rel:
        s += 'l' + ' '.join(rel).replace(' -', '-')
    return s + ('z' if close else '')


def poly_d(geom, tol):
    out = []
    for poly in rings(geom):
        for ring in poly:
            pts = clip_poly([proj(*c[:2]) for c in ring])
            if len(pts) > 3:  # closed ring: simplify the two halves so the endpoints differ
                m = len(pts) // 2
                pts = dp(pts[:m + 1], tol)[:-1] + dp(pts[m:] + [pts[0]], tol)[:-1]
            else:
                pts = []
            # drop rounding-duplicates
            dd = []
            for p in pts:
                q = (round(p[0]), round(p[1]))
                if not dd or dd[-1] != q:
                    dd.append(q)
            if len(dd) >= 3:
                out.append(fmt(dd, True))
    return ''.join(out)


def area_centroid(ring):
    a = cx = cy = 0
    for i in range(len(ring) - 1):
        x0, y0 = ring[i]; x1, y1 = ring[i + 1]
        c = x0 * y1 - x1 * y0
        a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    if abs(a) < 1e-9:
        return ring[0], 0
    return (cx / (3 * a), cy / (3 * a)), abs(a) / 2


def label_point(geom):
    best = None
    for poly in rings(geom):
        pts = [proj(*c[:2]) for c in poly[0]]
        c, a = area_centroid(pts)
        if best is None or a > best[1]:
            best = (c, a)
    return [round(best[0][0]), round(best[0][1])]


def line_d(geom, tol):
    out = []
    for ln in lines(geom):
        seg = []
        for c in ln:
            p = proj(*c[:2])
            if inframe(p, PAD * 3):
                seg.append(p)
            elif seg:
                if len(seg) > 1:
                    out.append(fmt(dp(seg, tol), False))
                seg = []
        if len(seg) > 1:
            out.append(fmt(dp(seg, tol), False))
    return ''.join(out)


def bbox_hit(geom):
    for poly in rings(geom):
        for c in poly[0]:
            if inframe(proj(*c[:2])):
                return True
    return False


res = {'w': W, 'h': H, 'source': 'US Census Bureau TIGERweb (counties, incorporated places, hydrography, primary roads)'}

# counties: outlines (for the dashed county lines) + label points
counties = []
for f in load('counties'):
    if not bbox_hit(f['geometry']):
        continue
    counties.append({'name': f['properties']['NAME'].replace(' County', ''), 'd': poly_d(f['geometry'], 1.4)})
res['counties'] = counties
res['countyLabels'] = {  # placed by hand inside each county's visible part, clear of city labels
    'Hennepin': [8, 598], 'Ramsey': [676, 145], 'Anoka': [454, 39], 'Dakota': [763, 922],
    'Washington': [966, 744], 'Carver': [52, 790, -90], 'Scott': [14, 925],
}

others, cities, ctx = [], {}, []
for f in load('places'):
    name = f['properties']['NAME']
    g = f['geometry']
    if not bbox_hit(g):
        continue
    if name in SERVICE:
        cities[SERVICE[name]] = {'d': poly_d(g, 1.0), 'l': label_point(g)}
    else:
        others.append(poly_d(g, 1.6))
        short = name.replace(' city', '')
        if short in CONTEXT_LABELS:
            ctx.append({'n': short, 'l': label_point(g)})
res['cities'] = cities
res['others'] = ''.join(others)
res['contextLabels'] = ctx

res['rivers'] = ''.join(poly_d(f['geometry'], 1.4) for f in load('water') if (f['properties'].get('NAME') or '').startswith(('Mississippi', 'Minnesota', 'St Croix')))
res['lakes'] = ''.join(poly_d(f['geometry'], 1.4) for f in load('lakes') if f['properties'].get('NAME') not in ('Mississippi Riv', 'St Croix Riv') and bbox_hit(f['geometry']))

roads = {}
for f in load('roads'):
    n = f['properties']['NAME'].replace('I- ', 'I-').replace(' W', 'W')
    roads.setdefault(n, []).append(line_d(f['geometry'], 1.5))
res['roads'] = {k: ''.join(v) for k, v in roads.items()}
res['hq'] = [round(v) for v in proj(*HQ)]

with open(OUT, 'w') as f:
    json.dump(res, f, separators=(',', ':'))
print('wrote', OUT, os.path.getsize(OUT), 'bytes', 'frame', W, H, 'cities', sorted(cities), 'roads', sorted(roads))
