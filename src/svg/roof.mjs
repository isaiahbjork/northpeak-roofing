// Procedural isometric cross-section of a Northpeak roof: 8 layers over the rafters.
// Output is static SVG markup; main.js animates each <g class="roof_layer"> on scroll.
import { LAYERS } from '../content.mjs';

const U = 34;                 // px per scene unit
const L = 13, W = 6, H = 3.7; // ridge length, half span, ridge height
const WALL = 2.6;             // wall drop shown below the eave
const C = Math.cos(Math.PI / 6), S = 0.5;
export const GAP = 44;        // px each gap opens when exploded
const NL = Math.hypot(W, H);
const n = [0, W / NL, H / NL];

const r = (v) => Math.round(v * 10) / 10;
function P(x, y, z) { return [(x - z) * C * U, ((x + z) * S - y) * U]; }
function Sf(u, v, d) { return P(u + n[0] * d, v * H + n[1] * d, W * (1 - v) + n[2] * d); }
// a point on the roof surface at depth d, dropped dy straight down (for flanges that hang off an edge)
function Sd(u, v, d, dy) { const q = [u + n[0] * d, v * H + n[1] * d + dy, W * (1 - v) + n[2] * d]; return P(q[0], q[1], q[2]); }
const pts = (arr) => arr.map((p) => `${r(p[0])},${r(p[1])}`).join(' ');
const poly = (arr, attrs) => `<polygon points="${pts(arr)}" ${attrs}/>`;
const line = (a, b, attrs) => `<line x1="${r(a[0])}" y1="${r(a[1])}" x2="${r(b[0])}" y2="${r(b[1])}" ${attrs}/>`;

function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }

const OUT = 'stroke="rgba(250,248,244,.55)" stroke-width="1" stroke-linejoin="round"';
const EDGE = 'stroke="rgba(250,248,244,.3)" stroke-width="1" stroke-linejoin="round"';

// slab helper: top face + gable strip (u1) + eave strip (v0)
function slab({ u0, u1, v0, v1, d, t, top, side, front, cls = '' }) {
  const d1 = d + t;
  const topF = [Sf(u0, v0, d1), Sf(u1, v0, d1), Sf(u1, v1, d1), Sf(u0, v1, d1)];
  const gable = [Sf(u1, v0, d), Sf(u1, v1, d), Sf(u1, v1, d1), Sf(u1, v0, d1)];
  const eave = [Sf(u0, v0, d), Sf(u1, v0, d), Sf(u1, v0, d1), Sf(u0, v0, d1)];
  return poly(eave, `fill="${front}" ${EDGE}`) + poly(gable, `fill="${side}" ${EDGE}`) +
    poly(topF, `class="roof_face ${cls}" fill="${top}" ${OUT}`);
}

function base() {
  let s = '';
  // gable-end wall (faces +x), front wall (faces +z)
  const gw = [P(L, 0, W), P(L, H, 0), P(L, 0, -W), P(L, -WALL, -W), P(L, -WALL, W)];
  const fw = [P(0, 0, W), P(L, 0, W), P(L, -WALL, W), P(0, -WALL, W)];
  s += `<g mask="url(#roof-fade)">`;
  s += poly(fw, 'fill="#2A4C3E"') + poly(gw, 'fill="#D9D2C4"');
  for (let k = -10; k < 9; k++) {
    const y = -k * 0.32;
    if (y > 0) { const zz = W * (1 - y / H); if (zz > 0.05) s += line(P(L, y, zz), P(L, y, -zz), 'stroke="rgba(43,47,51,.28)" stroke-width="1"'); continue; }
    s += line(P(0, y, W), P(L, y, W), 'stroke="rgba(250,248,244,.10)" stroke-width="1"');
    s += line(P(L, y, W), P(L, y, -W), 'stroke="rgba(43,47,51,.28)" stroke-width="1"');
  }
  // gable vent
  s += poly([P(L, H * 0.55, -0.6), P(L, H * 0.55, 0.6), P(L, H * 0.3, 0.9), P(L, H * 0.3, -0.9)].map(p => p), 'fill="#2B2F33" stroke="#2B2F33"');
  s += `</g>`;
  // attic void under the front slope
  s += poly([Sf(0, 0, 0), Sf(L, 0, 0), Sf(L, 1, 0), Sf(0, 1, 0)], 'fill="#122519"');
  // back slope edge at the gable
  s += poly([P(L, H, 0), P(L, 0, -W), P(L, -0.25, -W), P(L, H - 0.32, 0)], 'fill="#3A3F44" stroke="rgba(250,248,244,.3)"');
  // rafters
  for (let u = 0.35; u < L; u += 1.55) {
    const u1 = Math.min(u + 0.28, L);
    s += slab({ u0: u, u1, v0: 0, v1: 1, d: -0.55, t: 0.55, top: '#C6B08A', side: '#9E8963', front: '#B39E78' });
  }
  // fascia board
  s += poly([P(0, 0, W), P(L, 0, W), P(L, -0.55, W + 0.02), P(0, -0.55, W + 0.02)], 'fill="#E9E4DA" stroke="rgba(31,59,45,.4)"');
  // vented soffit under the fascia: the intake half of the ventilation (ridge vent is the exhaust)
  s += poly([P(0, -0.55, W + 0.02), P(L, -0.55, W + 0.02), P(L, -0.55, W - 0.55), P(0, -0.55, W - 0.55)], 'fill="#CFC8BA" stroke="rgba(31,59,45,.35)"');
  for (let u = 0.5; u < L - 0.3; u += 0.42) s += line(P(u, -0.55, W - 0.1), P(u, -0.55, W - 0.45), 'stroke="#6E7368" stroke-width="1.4" stroke-linecap="round"');
  return s;
}

const STEP = 0.95;
export const LAYER_COUNT = LAYERS.length;

function layer(i) {
  const u0 = 0.3 + i * STEP;
  let s = '';
  let d = 0;
  switch (i) {
    case 0: { // decking
      s += slab({ u0, u1: L, v0: 0, v1: 1, d: 0, t: 0.22, top: '#D9C7A3', side: '#B39E77', front: '#C4AF88', cls: 'is-deck' });
      for (const v of [1 / 3, 2 / 3]) s += line(Sf(u0, v, 0.22), Sf(L, v, 0.22), 'stroke="#A58F68" stroke-width="1.2"');
      [[0, 1 / 3, 3.2], [1 / 3, 2 / 3, 5.6], [2 / 3, 1, 1.8]].forEach(([a, b, o]) => {
        for (let u = o; u < L; u += 4.8) if (u > u0 + 0.2) s += line(Sf(u, a, 0.22), Sf(u, b, 0.22), 'stroke="#A58F68" stroke-width="1"');
      });
      // ridge slot: the deck stops short of the peak so the ridge vent can breathe
      s += poly([Sf(u0, 0.955, 0.22), Sf(L, 0.955, 0.22), Sf(L, 1, 0.22), Sf(u0, 1, 0.22)], 'fill="#0E1C14"');
      // nail lines along the rafters
      for (let u = 0.49; u < L; u += 1.55) if (u > u0 + 0.1) {
        for (let v = 0.06; v < 1; v += 0.11) { const p = Sf(u, v, 0.22); s += `<circle cx="${r(p[0])}" cy="${r(p[1])}" r="1" fill="#8E7954"/>`; }
      }
      break;
    }
    case 1: { // drip edge along the eave, nailed to the deck FIRST: the ice & water shield laps over it (IRC R905.2.8.5)
      d = 0.22;
      s += poly([P(u0, 0, W + 0.02), P(L, 0, W + 0.02), P(L, -0.42, W + 0.12), P(u0, -0.42, W + 0.12)], 'class="roof_face is-drip-f" fill="#8E989E" stroke="rgba(250,248,244,.45)"');
      s += slab({ u0, u1: L, v0: 0, v1: 0.05, d, t: 0.03, top: '#B7C0C5', side: '#8E989E', front: '#A0AAB0', cls: 'is-drip' });
      break;
    }
    case 2: { // ice & water shield: eaves band, lapped over the drip edge
      d = 0.25;
      s += slab({ u0, u1: L, v0: 0, v1: 0.36, d, t: 0.06, top: '#2E3338', side: '#1B1E21', front: '#22262A', cls: 'is-iws' });
      const rand = rng(7);
      for (let k = 0; k < 130; k++) {
        const p = Sf(u0 + rand() * (L - u0), rand() * 0.35, d + 0.06);
        s += `<circle cx="${r(p[0])}" cy="${r(p[1])}" r="${r(0.5 + rand() * 0.6)}" fill="rgba(250,248,244,${r(0.08 + rand() * 0.12)})"/>`;
      }
      s += line(Sf(u0, 0.36, d + 0.06), Sf(L, 0.36, d + 0.06), 'stroke="#F2A63B" stroke-width="1" stroke-dasharray="4 4" opacity=".7"');
      break;
    }
    case 3: { // synthetic underlayment over the rest, lapped over the ice & water band
      d = 0.31;
      s += slab({ u0, u1: L, v0: 0.3, v1: 1, d, t: 0.04, top: '#ECE7DD', side: '#C9C1B1', front: '#D7D0C2', cls: 'is-und' });
      for (let v = 0.38; v < 0.98; v += 0.085) {
        for (let u = u0 + 0.3; u < L - 0.6; u += 1.4) s += line(Sf(u, v, d + 0.04), Sf(u + 0.7, v, d + 0.04), 'stroke="#7FA08E" stroke-width="1.6"');
      }
      s += line(Sf(u0, 0.63, d + 0.04), Sf(L, 0.63, d + 0.04), 'stroke="#B8B0A0" stroke-width="1"');
      break;
    }
    case 4: { // drip edge at the rakes: OVER the underlayment (IRC R905.2.8.5), with its flange turned down the gable
      d = 0.35;
      const ur = L - 0.22;
      s += poly([Sf(L, 0, d + 0.03), Sf(L, 0.95, d + 0.03), Sd(L + 0.04, 0.95, d, -0.25), Sd(L + 0.04, 0, d, -0.25)], 'class="roof_face is-drip-f" fill="#8E989E" stroke="rgba(250,248,244,.45)"');
      s += slab({ u0: ur, u1: L, v0: 0, v1: 0.95, d, t: 0.03, top: '#B7C0C5', side: '#8E989E', front: '#A0AAB0', cls: 'is-drip' });
      break;
    }
    case 5: { // starter strip: eaves AND rakes
      d = 0.38;
      s += slab({ u0, u1: L, v0: 0, v1: 0.1, d, t: 0.08, top: '#555B61', side: '#33373B', front: '#3E4348', cls: 'is-start' });
      s += slab({ u0: L - 0.3, u1: L, v0: 0.1, v1: 0.95, d, t: 0.08, top: '#555B61', side: '#33373B', front: '#3E4348', cls: 'is-start' });
      s += line(Sf(u0, 0.07, d + 0.08), Sf(L, 0.07, d + 0.08), 'stroke="#F2A63B" stroke-width="1.2" stroke-dasharray="2 5" opacity=".8"');
      break;
    }
    case 6: { // architectural shingles
      d = 0.46;
      const t = 0.16;
      s += slab({ u0, u1: L, v0: 0, v1: 0.95, d, t, top: '#3B4045', side: '#24282C', front: '#2D3135', cls: 'is-shingle' });
      const rand = rng(31);
      const dv = 0.079;
      for (let k = 0, v = 0; v < 0.95 - 0.01; k++, v += dv) {
        const v1 = Math.min(v + dv, 0.95);
        let u = u0 + (k % 2 ? 0.35 : 0);
        // laminated tabs of varying width and tone
        let first = true;
        let uu = u0;
        while (uu < L - 0.01) {
          const w = first ? (k % 2 ? 0.35 : 0.5) : 0.45 + rand() * 0.7;
          const ue = Math.min(uu + w, L);
          const tone = ['#3E444A', '#353A3F', '#454B51', '#31363B', '#3A4045'][Math.floor(rand() * 5)];
          const vt = v + dv * (0.55 + rand() * 0.25);
          s += poly([Sf(uu, v, d + t), Sf(ue, v, d + t), Sf(ue, vt, d + t), Sf(uu, vt, d + t)], `fill="${tone}"`);
          uu = ue; first = false;
        }
        s += line(Sf(u0, v, d + t), Sf(L, v, d + t), 'stroke="#1D2023" stroke-width="1.6"');
        void u; void v1;
      }
      // edge outline on top
      s += poly([Sf(u0, 0, d + t), Sf(L, 0, d + t), Sf(L, 0.95, d + t), Sf(u0, 0.95, d + t)], `fill="none" class="roof_face is-shingle-o" ${OUT}`);
      break;
    }
    case 7: { // ridge vent
      d = 0.62;
      const ua = u0 + 0.1, ub = L - 0.35;
      const lipF = (u) => Sf(u, 0.9, d);
      const crest = (u) => P(u, H + 0.62, 0);
      const lipB = (u) => P(u, H + 0.62 - 0.55, -W * 0.13);
      s += poly([lipF(ua), lipF(ub), crest(ub), crest(ua)], `class="roof_face is-ridge" fill="#2F3438" ${OUT}`);
      s += poly([lipF(ub), crest(ub), lipB(ub)], 'fill="#22262A" stroke="rgba(250,248,244,.4)"');
      for (let u = ua + 0.25; u < ub - 0.2; u += 0.32) {
        const a = Sf(u, 0.915, d), b = P(u, H + 0.52, 0.12);
        s += line(a, [a[0] + (b[0] - a[0]) * 0.6, a[1] + (b[1] - a[1]) * 0.6], 'stroke="#1A1D20" stroke-width="1.5"');
      }
      // cap shingles
      for (let u = ua; u < ub; u += 0.62) s += line(crest(u), lipF(u), 'stroke="rgba(250,248,244,.18)" stroke-width="1"');
      break;
    }
  }
  return { svg: s };
}

// Callout anchor on each layer's top face, near its right (gable) edge, inside the band that opens
// when the layers above it lift (so the dot always sits on its own, visible layer). [u from gable, v, top depth]
const ANCH = [[0.35, 0.5, 0.22], [0.9, 0.025, 0.25], [0.4, 0.17, 0.31], [0.4, 0.62, 0.35], [0.1, 0.55, 0.38], [0.9, 0.05, 0.46], [0.9, 0.45, 0.62], null];
function anchor(i) {
  if (!ANCH[i]) return P(L - 0.5, H + 0.35, 0.1);
  const [du, v, d] = ANCH[i];
  return Sf(L - du, v, d);
}
export function roofSVG() {
  const parts = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const grow = (x, y) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); };
  // bounds from the scene corners
  [P(0, 0, W), P(L, -WALL, W), P(L, -WALL, -W), P(0, H + 0.7, 0), P(L, H + 0.7, 0), P(L, 0, -W)].forEach(([x, y]) => grow(x, y));
  const totalLift = GAP * (LAYERS.length - 1);
  grow(minX, minY - totalLift);
  // resolve callout heights in the exploded state so tags never collide
  const anchors = LAYERS.map((_, i) => anchor(i));
  const colX = P(L, H, 0)[0] + 70;
  const order = anchors.map((a, i) => ({ i, y: a[1] - GAP * i })).sort((a, b) => b.y - a.y);
  for (let k = 1; k < order.length; k++) if (order[k - 1].y - order[k].y < 34) order[k].y = order[k - 1].y - 34;
  const tagY = []; order.forEach((o) => { tagY[o.i] = o.y + GAP * o.i; });
  grow(colX + 30, 0);
  for (let i = 0; i < LAYERS.length; i++) {
    const { svg } = layer(i);
    const lift = -GAP * i; // static default = exploded (decking stays on the rafters)
    const a = anchors[i], ty = tagY[i];
    const tagSvg = `<g class="roof_callout"><polyline points="${r(a[0])},${r(a[1])} ${r(colX - 34)},${r(ty)} ${r(colX - 13)},${r(ty)}" fill="none"/><circle class="roof_dot" cx="${r(a[0])}" cy="${r(a[1])}" r="3"/><g class="roof_tag" transform="translate(${r(colX)} ${r(ty)})"><circle r="13"/><text y="5" text-anchor="middle">${i + 1}</text></g></g>`;
    parts.push({ lift, inner: `<g class="roof_layer-g">${svg}${tagSvg}</g>` });
  }
  const pad = 24;
  const vb = [r(minX - pad), r(minY - pad), r(maxX - minX + pad * 2), r(maxY - minY + pad * 2)];
  const defs = `<defs><linearGradient id="roof-fade-g" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="roof-fade" maskContentUnits="userSpaceOnUse"><rect x="${vb[0]}" y="${r(P(0, 0, W)[1] - 260)}" width="${vb[2]}" height="${r(P(L, -WALL, W)[1] - P(0, 0, W)[1] + 280)}" fill="url(#roof-fade-g)"/></mask></defs>`;
  // Each layer is its own <svg> in an HTML stack: scroll-driven transforms stay on the compositor.
  const VH = vb[3];
  const pct = (px) => `${((px / VH) * 100).toFixed(3)}%`;
  const svgOpen = (cls, extra = '') => `<svg class="${cls}" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}" ${extra}>`;
  const shadow = `<ellipse cx="${r(P(L / 2, 0, W)[0] + 60)}" cy="${r(P(L / 2, -WALL, 0)[1] + 40)}" rx="330" ry="70" fill="#000" opacity=".12"/>`;
  return `<div class="roof_stage" style="--ar:${(vb[2] / vb[3]).toFixed(4)}" data-gap="${GAP}" data-h="${VH}" data-lift="${totalLift}">
<div class="roof_model">
${svgOpen('roof_svg roof_base', 'role="img" aria-labelledby="roof-title roof-desc"')}<title id="roof-title">Cross-section of a Northpeak roof</title>
<desc id="roof-desc">An exploded diagram of the eight layers we install over your rafters, from the bottom: ${LAYERS.map((l, i) => `${i + 1}, ${l.name}`).join('; ')}.</desc>
${defs}${shadow}${base()}</svg>
${parts.map((p, i) => `${svgOpen('roof_svg roof_layer', `aria-hidden="true" focusable="false" data-layer="${i}" style="transform:translateY(${pct(p.lift)})"`)}${p.inner}</svg>`).join('\n')}
</div></div>`;
}
