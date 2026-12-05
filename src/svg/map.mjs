// Twin Cities service-area map drawn from US Census TIGER data (counties, city limits, rivers,
// lakes, interstates), projected by tools/geo.py into src/svg/metro.json. True geography: every
// city outline, county line and river bank is where it is on the ground.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { CITIES } from '../content.mjs';

const M = JSON.parse(readFileSync(new URL('./metro.json', import.meta.url), 'utf8'));

// Hand-placed cartography (viewBox units, 1200 wide): label nudges, road shields, water names.
const LABEL_NUDGE = { minneapolis: [6, -6], 'st-paul': [-10, 4], edina: [-6, 6], bloomington: [10, -8], 'maple-grove': [10, 0], plymouth: [8, 6], eagan: [0, 0], woodbury: [-6, 0] };
const SHIELDS = [['I-694', 895, 290], ['I-494', 272, 788], ['I-494', 994, 440], ['I-94', 947, 502], ['I-35W', 502, 831], ['I-35E', 734, 734], ['I-394', 290, 437]];
const WATER = [
  ['Mississippi River', 446, 122, 68], ['Mississippi River', 883, 618, 52, 'is-2'],
  ['Minnesota River', 319, 874, -22],
];

const CTX_NUDGE = { Maplewood: [34, -26] };
const r = (n) => Math.round(n);

function routeD(a, b) {
  const [x1, y1] = a, [x2, y2] = b;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const bend = Math.min(90, len * 0.22);
  return `M${x1} ${y1}Q${r(mx - (dy / len) * bend)} ${r(my + (dx / len) * bend)} ${x2} ${y2}`;
}

export function mapSVG(base = '') {
  const lp = (slug) => {
    const [x, y] = M.cities[slug].l, [nx, ny] = LABEL_NUDGE[slug] || [0, 0];
    return [x + nx, y + ny];
  };
  const order = [...CITIES].sort((a, b) => a.minutes - b.minutes);
  const shapes = CITIES.map((c) => `<a class="map_city" href="${base}areas/${c.slug}.html" data-city="${c.slug}" aria-label="Roofing in ${c.name}, about ${c.minutes} minutes from our yard" style="--i:${order.indexOf(c)}"><path class="map_shape" d="${M.cities[c.slug].d}"/></a>`).join('');
  const routes = CITIES.map((c) => `<path class="map_route" data-city="${c.slug}" pathLength="1" d="${routeD(M.hq, lp(c.slug))}"/>`).join('');
  const labels = CITIES.map((c) => {
    const [x, y] = lp(c.slug);
    return `<g class="map_tag" data-city="${c.slug}"><text class="map_label" x="${x}" y="${y}" text-anchor="middle">${c.name}</text><text class="map_eta" x="${x}" y="${y + 30}" text-anchor="middle">${c.minutes} min</text></g>`;
  }).join('');
  const ctx = M.contextLabels.filter((c) => c.l[1] > 20 && c.l[1] < M.h - 10 && c.l[0] > 30 && c.l[0] < M.w - 30)
    .map((c) => { const [nx, ny] = CTX_NUDGE[c.n] || [0, 0]; return `<text x="${c.l[0] + nx}" y="${c.l[1] + ny}">${c.n}</text>`; }).join('');
  const cLabels = Object.entries(M.countyLabels).filter(([n]) => M.counties.some((c) => c.name === n)).map(([n, [x, y, a = 0]]) => (a ? `<text transform="translate(${x} ${y}) rotate(${a})">${n} Co.</text>` : `<text x="${x}" y="${y}">${n} Co.</text>`)).join('');
  const shields = SHIELDS.map(([n, x, y]) => `<g transform="translate(${x} ${y})"><g class="map_shield"><rect x="-${n.length * 7 + 10}" y="-15" width="${n.length * 14 + 20}" height="30" rx="7"/><text y="6" text-anchor="middle">${n}</text></g></g>`).join('');
  const water = WATER.map(([n, x, y, a, cls = '']) => `<text${cls ? ` class="${cls}"` : ''} transform="translate(${x} ${y}) rotate(${a})" text-anchor="middle">${n}</text>`).join('');
  const [hx, hy] = M.hq;

  return `<svg class="map_svg" viewBox="0 0 ${M.w} ${M.h}" width="${M.w / 2}" height="${r(M.h / 2)}" role="group" aria-labelledby="map-title map-desc">
<title id="map-title">Northpeak service area: eight Twin Cities communities</title>
<desc id="map-desc">Map of the Twin Cities metro from US Census data, with county lines, city limits, the Mississippi, Minnesota and St. Croix rivers, and the 494/694 loop. Our yard is in Roseville.</desc>
<defs><clipPath id="map-frame"><rect width="${M.w}" height="${M.h}"/></clipPath></defs>
<g clip-path="url(#map-frame)">
<image class="map_base" href="/map/metro-base.svg" width="${M.w}" height="${M.h}"/>
<g class="map_cities">${shapes}</g>
<image class="map_net" href="/map/metro-water-roads.svg" width="${M.w}" height="${M.h}"/>
<g class="map_ctx" aria-hidden="true">${ctx}</g>
<g class="map_county-names" aria-hidden="true">${cLabels}</g>
<g class="map_water" aria-hidden="true">${water}</g>
<g class="map_shields" aria-hidden="true">${shields}</g>
<g class="map_routes" aria-hidden="true">${routes}</g>
<g class="map_tags" aria-hidden="true">${labels}</g>
<g class="map_hq" aria-hidden="true"><circle class="map_hq-ring" cx="${hx}" cy="${hy}" r="22"/><circle cx="${hx}" cy="${hy}" r="11"/><text x="${hx + 24}" y="${hy - 16}">Our yard, Roseville</text></g>
</g>
</svg>`;
}

export const MAP_SOURCE = M.source;

// The geometry-heavy layers ship as two cached SVG files (drawn as <image> inside the map), so every
// page's HTML stays light: land + every other city's limits under the service cities, and the
// lakes, rivers, county lines and interstates over them.
export function writeMapLayers(dir) {
  mkdirSync(dir, { recursive: true });
  const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${M.w} ${M.h}" width="${M.w}" height="${M.h}">${body}</svg>\n`;
  writeFileSync(`${dir}/metro-base.svg`, svg(`<rect width="${M.w}" height="${M.h}" fill="#F7F4EE"/><path d="${M.others}" fill="none" stroke="#DDD5C6" stroke-width="1.6" stroke-linejoin="round"/>`));
  const belt = ['I-494', 'I-694'];
  const roads = Object.entries(M.roads).map(([n, d]) => belt.includes(n) ? `<path d="${d}" stroke="#BFAE8C" stroke-width="5"/>` : `<path d="${d}" stroke="#CFC5B3" stroke-width="3"/>`).join('');
  writeFileSync(`${dir}/metro-water-roads.svg`, svg(`<path d="${M.lakes}" fill="#C9DCDF"/><path d="${M.rivers}" fill="#A9C6CC" stroke="#A9C6CC" stroke-width="2" stroke-linejoin="round"/><g fill="none" stroke="#8E8572" stroke-width="2.2" stroke-dasharray="14 8 2 8" stroke-linecap="round">${M.counties.map((c) => `<path d="${c.d}"/>`).join('')}</g><g fill="none" stroke-linecap="round" stroke-linejoin="round">${roads}</g>`));
}
