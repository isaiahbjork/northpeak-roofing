// Flat elevation illustrations: hero dusk scene and before/after project pairs.
// Drawn in code so every house shares one style: crisp edges, textured roofs, palette tones.

function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }
const r = (v) => Math.round(v * 10) / 10;

export const PAL = {
  spruce: '#1F3B2D', spruceD: '#16291F', spruceL: '#2F5243', slate: '#2B2F33', snow: '#FAF8F4', lime: '#E9E4DA', amber: '#F2A63B',
};

function defs(id, extra = '') {
  return `<defs>
<pattern id="${id}-shn" width="72" height="18" patternUnits="userSpaceOnUse">
  <rect width="72" height="18" fill="#3A3F44"/>
  <rect y="0" width="15" height="7" fill="#454B51"/><rect x="15" width="22" height="7" fill="#33383D"/><rect x="37" width="12" height="7" fill="#41474D"/><rect x="49" width="23" height="7" fill="#363B40"/>
  <rect y="9" width="9" height="7" fill="#363B40"/><rect x="9" y="9" width="24" height="7" fill="#454B51"/><rect x="33" y="9" width="17" height="7" fill="#31363B"/><rect x="50" y="9" width="22" height="7" fill="#42484E"/>
  <rect y="7" width="72" height="2" fill="#24282C"/><rect y="16" width="72" height="2" fill="#24282C"/>
</pattern>
<pattern id="${id}-sho" width="64" height="18" patternUnits="userSpaceOnUse">
  <rect width="64" height="18" fill="#7A7166"/>
  <rect width="20" height="7" fill="#857C70"/><rect x="20" width="20" height="7" fill="#6E665B"/><rect x="40" width="24" height="7" fill="#8A8175"/>
  <rect y="9" width="10" height="7" fill="#6E665B"/><rect x="10" y="9" width="20" height="7" fill="#8A8175"/><rect x="30" y="9" width="20" height="7" fill="#776E63"/><rect x="50" y="9" width="14" height="7" fill="#837A6E"/>
  <rect y="7" width="64" height="2" fill="#5A5248"/><rect y="16" width="64" height="2" fill="#5A5248"/>
</pattern>
<pattern id="${id}-met" width="26" height="40" patternUnits="userSpaceOnUse">
  <rect width="26" height="40" fill="#363B40"/><rect width="3" height="40" fill="#4C5359"/><rect x="3" width="1.5" height="40" fill="#24282C"/><rect x="14" width="10" height="40" fill="#3B4146"/>
</pattern>
<pattern id="${id}-sid" width="20" height="11" patternUnits="userSpaceOnUse"><rect width="20" height="11" fill="var(--sid, #E9E4DA)"/><rect y="9.5" width="20" height="1.5" fill="rgba(43,47,51,.13)"/></pattern>
<pattern id="${id}-sidg" width="20" height="11" patternUnits="userSpaceOnUse"><rect width="20" height="11" fill="#5B6E66"/><rect y="9.5" width="20" height="1.5" fill="rgba(0,0,0,.16)"/></pattern>
<pattern id="${id}-brk" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#9C6B55"/><path d="M0 5.5h24M0 11.5h24M6 0v5.5M18 6v5.5" stroke="#7E5241" stroke-width="1"/></pattern>
${extra}
</defs>`;
}

// window with mullions; lit = warm interior
function win(x, y, w, h, { lit = false, cols = 2, rows = 2, trim = '#FAF8F4' } = {}) {
  let s = `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="${trim}"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? '#F4C57E' : '#33393E'}"/>`;
  if (!lit) s += `<path d="M${x + w * 0.15} ${y + h} L${x + w * 0.55} ${y}" stroke="rgba(255,255,255,.08)" stroke-width="${w * 0.18}"/>`;
  else s += `<rect x="${x}" y="${y + h * 0.55}" width="${w}" height="${h * 0.45}" fill="#E9A75A" opacity=".55"/>`;
  for (let c = 1; c < cols; c++) s += `<rect x="${r(x + (w * c) / cols - 1.5)}" y="${y}" width="3" height="${h}" fill="${trim}"/>`;
  for (let k = 1; k < rows; k++) s += `<rect x="${x}" y="${r(y + (h * k) / rows - 1.5)}" width="${w}" height="3" fill="${trim}"/>`;
  s += `<rect x="${x - 7}" y="${y + h + 4}" width="${w + 14}" height="4" fill="${trim}"/>`;
  return s;
}

function spruceTree(x, base, h, { snow = true, fill = '#1F3B2D', dark = '#16291F' } = {}) {
  const w = h * 0.42;
  let s = `<rect x="${r(x - 3)}" y="${r(base - h * 0.12)}" width="6" height="${r(h * 0.12)}" fill="#3B2F26"/>`;
  const tiers = 5;
  for (let t = 0; t < tiers; t++) {
    const ty = base - h * 0.1 - t * (h * 0.85 / tiers);
    const tw = w * (1 - t / (tiers + 0.6));
    const tip = ty - h * 0.3;
    s += `<path d="M${r(x - tw)} ${r(ty)} L${r(x)} ${r(tip)} L${r(x + tw)} ${r(ty)} Z" fill="${t % 2 ? fill : dark}"/>`;
    if (snow) s += `<path d="M${r(x - tw * 0.82)} ${r(ty - 1)} q${r(tw * 0.3)} -4 ${r(tw * 0.55)} -1 q${r(tw * 0.35)} -5 ${r(tw * 0.62)} -2 q${r(tw * 0.35)} -3 ${r(tw * 0.47)} 1" fill="none" stroke="#FAF8F4" stroke-width="3" stroke-linecap="round" opacity=".92"/>`;
  }
  return s;
}

function shrub(x, y, w, c = '#2F5243') {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.55}" fill="${c}"/><ellipse cx="${x - w * 0.2}" cy="${y - w * 0.3}" rx="${w * 0.55}" ry="${w * 0.3}" fill="#FAF8F4" opacity=".85"/>`;
}

function gutter(x0, x1, y, state, downX) {
  if (state === 'before') {
    const mid = (x0 + x1) / 2;
    return `<path d="M${x0} ${y} Q${mid} ${y + 14} ${x1} ${y + 2}" fill="none" stroke="#8D8478" stroke-width="7" stroke-linecap="round"/>` +
      `<path d="M${downX} ${y + 6} v40 l-10 22" fill="none" stroke="#8D8478" stroke-width="6"/>` +
      `<path d="M${mid - 40} ${y + 12} q4 18 -2 30 M${mid + 10} ${y + 14} q-3 12 2 22" stroke="#A9C0C7" stroke-width="2" fill="none" opacity=".8"/>`;
  }
  return `<rect x="${x0}" y="${y - 2}" width="${x1 - x0}" height="9" rx="2" fill="#2B2F33"/><rect x="${x0}" y="${y - 2}" width="${x1 - x0}" height="2.5" fill="#4A5056"/>` +
    `<rect x="${downX - 4}" y="${y + 6}" width="8" height="${420 - y - 18}" fill="#2B2F33"/><path d="M${downX - 4} ${414} h16 v6 h-16z" fill="#2B2F33"/>`;
}

// weathering overlay for "before" roofs: lichen streaks, lifted tabs, missing shingles
function weather(id, clip, box, seed, { tarp = false, hail = false } = {}) {
  const rand = rng(seed);
  const [x, y, w, h] = box;
  let s = `<g clip-path="url(#${clip})">`;
  for (let k = 0; k < 14; k++) {
    const sx = x + rand() * w, sy = y + rand() * h * 0.5;
    s += `<rect x="${r(sx)}" y="${r(sy)}" width="${r(6 + rand() * 14)}" height="${r(h * (0.3 + rand() * 0.5))}" fill="#4F5A3E" opacity="${r(0.18 + rand() * 0.2)}"/>`;
  }
  for (let k = 0; k < 11; k++) {
    const sx = x + rand() * w, sy = y + rand() * h;
    s += `<rect x="${r(sx)}" y="${r(sy - (sy - y) % 9)}" width="${r(14 + rand() * 12)}" height="7" fill="#3E3730"/>`;
  }
  for (let k = 0; k < 18; k++) {
    const sx = x + rand() * w, sy = y + rand() * h;
    s += `<rect x="${r(sx)}" y="${r(sy)}" width="${r(10 + rand() * 18)}" height="${r(5 + rand() * 6)}" fill="#A49A8C" opacity=".55"/>`;
  }
  if (hail) for (let k = 0; k < 70; k++) s += `<circle cx="${r(x + rand() * w)}" cy="${r(y + rand() * h)}" r="${r(1.4 + rand() * 1.6)}" fill="#5A5248" opacity=".9"/>`;
  if (tarp) {
    const tx = x + w * 0.52, ty = y + h * 0.18;
    s += `<path d="M${r(tx)} ${r(ty)} l150 -6 l8 ${r(h * 0.62)} l-162 8z" fill="#2F6DB5"/><path d="M${r(tx + 8)} ${r(ty + 14)} l140 -5 M${r(tx + 10)} ${r(ty + h * 0.32)} l142 -6" stroke="#245892" stroke-width="3"/>`;
    for (const [ox, oy] of [[0, 0], [150, -6], [158, h * 0.62], [-4, h * 0.62 + 8]]) s += `<circle cx="${r(tx + ox)}" cy="${r(ty + oy)}" r="3" fill="#C8B79C"/>`;
  }
  s += '</g>';
  return s;
}

function sky(id, state, w, h) {
  const g = state === 'before'
    ? `<linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9BDBC"/><stop offset="1" stop-color="#D9D6CF"/></linearGradient>`
    : `<linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D6D8"/><stop offset="1" stop-color="#F3EEE4"/></linearGradient>`;
  return { g, rect: `<rect width="${w}" height="${h}" fill="url(#${id}-sky)"/>` };
}

function ground(state) {
  return `<path d="M0 420 H800 V500 H0z" fill="${state === 'before' ? '#E4E1DA' : '#F7F5F0'}"/>` +
    `<path d="M0 420 H800" stroke="${state === 'before' ? '#CBC6BC' : '#E3DED3'}" stroke-width="3"/>` +
    `<path d="M0 470 q200 -14 400 -4 t400 -6 V500 H0z" fill="${state === 'before' ? '#D8D4CC' : '#ECE8E0'}"/>`;
}

const roofFill = (id, state, mat) => state === 'before' ? `url(#${id}-sho)` : mat === 'metal' ? `url(#${id}-met)` : `url(#${id}-shn)`;

// ---------- Project 1: Edina rambler, hip roof, architectural asphalt ----------
function rambler(id, state) {
  const { g, rect } = sky(id, state, 800, 500);
  const hip = 'M108 292 L262 176 L548 176 L702 292 Z';
  let s = defs(id, g + `<clipPath id="${id}-rc"><path d="${hip}"/></clipPath>`) + rect;
  s += spruceTree(60, 430, 210, { snow: true }) + spruceTree(745, 430, 250);
  s += ground(state);
  s += `<rect x="140" y="290" width="520" height="132" fill="url(#${id}-sid)"/>`;
  s += `<rect x="140" y="380" width="330" height="42" fill="url(#${id}-brk)"/>`;
  s += `<path d="${hip}" fill="${roofFill(id, state)}"/>`;
  if (state === 'before') s += weather(id, `${id}-rc`, [108, 176, 594, 116], 11);
  s += `<path d="M262 176 L548 176" stroke="${state === 'before' ? '#5A5248' : '#2B2F33'}" stroke-width="5"/>`;
  s += `<path d="M108 292 L262 176 M702 292 L548 176" stroke="${state === 'before' ? '#5A5248' : '#24282C'}" stroke-width="4"/>`;
  s += `<rect x="102" y="290" width="606" height="6" fill="#FAF8F4"/>`;
  s += `<rect x="470" y="196" width="26" height="60" fill="${state === 'before' ? '#7E5241' : '#8C5B47'}"/><rect x="466" y="192" width="34" height="7" fill="#5C4034"/>`;
  s += win(176, 318, 120, 58, { cols: 3, rows: 1 }) + win(330, 318, 46, 58, { cols: 1, rows: 2 });
  s += `<rect x="398" y="318" width="44" height="102" fill="${state === 'before' ? '#6E5848' : '#1F3B2D'}"/><rect x="398" y="314" width="44" height="5" fill="#FAF8F4"/><circle cx="434" cy="372" r="2.5" fill="#F2A63B"/>`;
  s += `<rect x="488" y="330" width="150" height="92" fill="#F1EEE7"/>`;
  for (let k = 0; k < 4; k++) s += `<rect x="488" y="${330 + k * 23}" width="150" height="1.5" fill="rgba(43,47,51,.18)"/>`;
  s += gutter(104, 704, 296, state, 668);
  s += shrub(170, 418, 26) + shrub(372, 420, 20) + shrub(700, 420, 30);
  s += `<path d="M488 422 L462 500 H660 L638 422z" fill="${state === 'before' ? '#CFCAC1' : '#E3DFD6'}"/>`;
  return s;
}

// ---------- Project 2: Woodbury two-storey, standing-seam metal ----------
function twostorey(id, state) {
  const { g, rect } = sky(id, state, 800, 500);
  const main = 'M232 188 L568 188 L606 112 L270 112 Z';
  const gar = 'M60 300 L170 214 L280 300 Z';
  let s = defs(id, g + `<clipPath id="${id}-rc"><path d="${main}"/><path d="${gar}"/></clipPath>`) + rect;
  s += spruceTree(700, 430, 280) + spruceTree(770, 430, 200);
  s += ground(state);
  s += `<rect x="250" y="186" width="350" height="236" fill="url(#${id}-sidg)"/>`;
  s += `<rect x="76" y="298" width="190" height="124" fill="url(#${id}-sidg)"/>`;
  s += `<path d="M76 300 L170 226 L264 300z" fill="url(#${id}-sidg)"/>`;
  s += `<path d="${main}" fill="${roofFill(id, state, 'metal')}"/>`;
  s += `<path d="${gar}" fill="${roofFill(id, state, 'metal')}"/>`;
  if (state === 'before') s += weather(id, `${id}-rc`, [60, 112, 546, 188], 23);
  s += `<path d="M270 112 L606 112" stroke="#24282C" stroke-width="5"/><path d="M232 188 L270 112 M568 188 L606 112" stroke="#24282C" stroke-width="3"/>`;
  s += `<path d="M58 302 L170 214 L282 302" fill="none" stroke="#FAF8F4" stroke-width="6"/>`;
  s += `<rect x="228" y="186" width="380" height="6" fill="#FAF8F4"/>`;
  s += win(290, 214, 52, 66) + win(394, 214, 52, 66) + win(500, 214, 52, 66);
  s += win(290, 326, 70, 66, { cols: 2, rows: 1 }) + win(502, 326, 52, 66);
  s += `<rect x="404" y="320" width="50" height="102" fill="#FAF8F4"/><rect x="410" y="326" width="38" height="96" fill="${state === 'before' ? '#6E5848' : '#2B2F33'}"/>`;
  s += `<rect x="98" y="330" width="146" height="92" fill="#F1EEE7"/>`;
  for (let k = 0; k < 4; k++) s += `<rect x="98" y="${330 + k * 23}" width="146" height="1.5" fill="rgba(43,47,51,.18)"/>`;
  s += win(156, 258, 28, 24, { cols: 1, rows: 1 });
  s += gutter(230, 610, 192, state, 594);
  s += shrub(300, 420, 22) + shrub(560, 420, 24) + shrub(640, 420, 18);
  s += `<path d="M98 422 L70 500 H262 L244 422z" fill="${state === 'before' ? '#CFCAC1' : '#E3DFD6'}"/>`;
  return s;
}

// ---------- Project 3: St. Paul story-and-a-half, storm damage ----------
function bungalow(id, state, { dusk = false } = {}) {
  const roof = 'M150 302 L650 302 L612 150 L188 150 Z';
  const dormerRoof = 'M300 188 L500 188 L500 168 L300 168 Z';
  let s = '';
  s += `<rect x="176" y="300" width="448" height="122" fill="url(#${id}-sid)"/>`;
  s += `<path d="${roof}" fill="${roofFill(id, state)}"/>`;
  if (state === 'before') s += weather(id, `${id}-rc`, [150, 150, 500, 152], 41, { tarp: true, hail: true });
  // dormer
  s += `<rect x="306" y="194" width="188" height="76" fill="url(#${id}-sid)"/>`;
  s += `<path d="${dormerRoof}" fill="${roofFill(id, state)}"/><rect x="294" y="186" width="212" height="9" fill="#FAF8F4"/>`;
  s += win(326, 214, 40, 40, { lit: dusk, cols: 2, rows: 1 }) + win(380, 214, 40, 40, { lit: dusk, cols: 2, rows: 1 }) + win(434, 214, 40, 40, { lit: dusk, cols: 2, rows: 1 });
  s += `<path d="M188 150 L612 150" stroke="#24282C" stroke-width="5"/><path d="M150 302 L188 150 M650 302 L612 150" stroke="#24282C" stroke-width="3"/>`;
  s += `<rect x="146" y="300" width="508" height="6" fill="#FAF8F4"/>`;
  s += `<rect x="540" y="104" width="34" height="80" fill="#8C5B47"/><rect x="536" y="100" width="42" height="8" fill="#5C4034"/>`;
  for (let k = 0; k < 6; k++) s += `<rect x="540" y="${114 + k * 12}" width="34" height="1.2" fill="#6E4636"/>`;
  // porch
  s += `<rect x="200" y="330" width="150" height="92" fill="${dusk ? '#2A3A33' : '#DCD5C8'}"/><rect x="190" y="322" width="170" height="10" fill="#FAF8F4"/>`;
  s += `<rect x="204" y="332" width="10" height="90" fill="#FAF8F4"/><rect x="336" y="332" width="10" height="90" fill="#FAF8F4"/>`;
  s += `<rect x="258" y="346" width="40" height="76" fill="${dusk ? '#F4C57E' : '#1F3B2D'}"/>`;
  s += win(398, 336, 64, 58, { lit: dusk, cols: 3, rows: 1 }) + win(510, 336, 64, 58, { lit: dusk, cols: 3, rows: 1 });
  s += gutter(148, 652, 306, state, 636);
  s += shrub(390, 420, 22) + shrub(600, 420, 26);
  return s;
}

function bungalowScene(id, state) {
  const { g, rect } = sky(id, state, 800, 500);
  let s = defs(id, g + `<clipPath id="${id}-rc"><path d="M150 302 L650 302 L612 150 L188 150 Z"/></clipPath>`) + rect;
  s += spruceTree(70, 430, 230) + spruceTree(735, 430, 260);
  s += ground(state);
  s += bungalow(id, state);
  s += `<path d="M258 422 L250 500 H300 L298 422z" fill="${state === 'before' ? '#CFCAC1' : '#E3DFD6'}"/>`;
  return s;
}

export function projectSVG(kind, state) {
  const id = `${kind}-${state}`;
  const body = kind === 'edina' ? rambler(id, state) : kind === 'woodbury' ? twostorey(id, state) : bungalowScene(id, state);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">${body}</svg>`;
}

// ---------- Hero: winter dusk, re-roof half done, crew on the roof ----------
function worker(x, y, { flip = false, skin = '#C79572', hat = '#F2A63B', pose = 'kneel', tool = 'gun', harness = false } = {}) {
  const t = `translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`;
  let s = `<g transform="${t}">`;
  if (pose === 'kneel') {
    s += `<path d="M-2 -6 L10 -6 L12 6" fill="none" stroke="#2B2F33" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="M-4 -6 L-6 6" stroke="#2B2F33" stroke-width="7" stroke-linecap="round"/>`;
    s += `<path d="M-10 -30 q4 -6 12 -5 l3 24 h-17z" fill="#3E4A44"/>`;
    s += `<path d="M-9 -21 h15 M-9 -14 h14" stroke="#F2A63B" stroke-width="2.4"/>`;
    if (harness) s += `<path d="M-8 -30 L3 -9 M2 -31 L-9 -9 M-10 -9 h15" stroke="#B8572E" stroke-width="2.2" fill="none"/><circle cx="-6" cy="-27" r="2.2" fill="none" stroke="#9AA3A8" stroke-width="1.4"/>`;
    s += `<circle cx="-2" cy="-40" r="6.5" fill="${skin}"/>`;
    s += `<path d="M-9 -41 a7 7 0 0 1 14 0 z" fill="${hat}"/><rect x="-10" y="-42" width="17" height="2.4" rx="1" fill="${hat}"/>`;
    s += `<path d="M2 -27 L14 -18 L20 -20" fill="none" stroke="#3E4A44" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (tool === 'gun') s += `<path d="M18 -24 h10 v5 h-4 v7 h-4 v-7 h-2z" fill="#C8412B"/>`;
  } else {
    s += `<path d="M-4 -24 L-7 4 M4 -24 L7 4" stroke="#2B2F33" stroke-width="7" stroke-linecap="round"/>`;
    s += `<path d="M-9 -52 q9 -6 18 0 l1 30 h-20z" fill="#3E4A44"/>`;
    s += `<path d="M-9 -42 h19 M-9 -34 h19" stroke="#F2A63B" stroke-width="2.4"/>`;
    s += `<circle cx="0" cy="-60" r="6.8" fill="${skin}"/>`;
    s += `<path d="M-7 -61 a7 7 0 0 1 14 0 z" fill="${hat}"/><rect x="-8" y="-62" width="17" height="2.4" rx="1" fill="${hat}"/>`;
    s += `<path d="M8 -48 L18 -36 L12 -26" fill="none" stroke="#3E4A44" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<rect x="6" y="-32" width="30" height="9" rx="1.5" fill="#2E3338"/><rect x="6" y="-32" width="30" height="3" fill="#454B51"/>`;
  }
  s += '</g>';
  return s;
}

export function heroSVG() {
  const id = 'hero';
  const extra = `<linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7CBD2"/><stop offset=".6" stop-color="#DCE4E2"/><stop offset="1" stop-color="#F1EEE6"/></linearGradient>
<radialGradient id="hero-sun" cx=".82" cy=".12" r=".55"><stop offset="0" stop-color="#FFF6E2" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6E2" stop-opacity="0"/></radialGradient>
<clipPath id="hero-rc"><path d="M150 302 L650 302 L612 150 L188 150 Z"/></clipPath>
<pattern id="hero-und" width="40" height="18" patternUnits="userSpaceOnUse"><rect width="40" height="18" fill="#ECE7DD"/><rect x="4" y="8" width="18" height="2" fill="#7FA08E"/><rect y="17" width="40" height="1" fill="#CFC8BA"/></pattern>`;
  let s = defs(id, extra);
  s += `<rect y="-220" width="800" height="720" fill="url(#hero-sky)"/><rect y="-220" width="800" height="720" fill="url(#hero-sun)"/>`;
  const cloud = (x, y, k, o) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#FFFFFF" opacity="${o}"><ellipse cx="0" cy="0" rx="62" ry="16"/><ellipse cx="-22" cy="-10" rx="30" ry="18"/><ellipse cx="18" cy="-16" rx="34" ry="24"/><ellipse cx="46" cy="-4" rx="24" ry="14"/></g>`;
  s += cloud(250, -120, 1.25, .75) + cloud(560, -30, .9, .6) + cloud(150, 40, .7, .5) + cloud(660, -150, .8, .55);
  // a pair of geese heading south
  s += `<path d="M420 -70 q8 -7 16 0 q8 -7 16 0 M452 -52 q6 -5 12 0 q6 -5 12 0" fill="none" stroke="#5E6E68" stroke-width="2" stroke-linecap="round"/>`;
  // distant treeline, hazy in daylight
  let tl = 'M0 330';
  const rand = rng(5);
  for (let x = 0; x <= 800; x += 16) tl += ` L${x} ${r(300 + rand() * 26)} L${x + 8} ${r(322 + rand() * 8)}`;
  s += `<path d="${tl} L800 430 L0 430z" fill="#7F978A" opacity=".55"/>`;
  s += spruceTree(58, 432, 250, { snow: false }) + spruceTree(118, 432, 170, { snow: false });
  s += spruceTree(742, 432, 290, { snow: false });
  // late-autumn lawn and driveway
  s += `<path d="M0 420 H800 V500 H0z" fill="#CDC9B2"/><path d="M0 456 q240 -16 480 -4 t320 -2 V500 H0z" fill="#BFBBA3"/><path d="M258 422 L250 500 H300 L298 422z" fill="#E3DFD6"/>`;
  s += `<g>${bungalow(id, 'after', { dusk: false })}</g>`;
  // right half of the main roof is still underlayment
  s += `<g clip-path="url(#hero-rc)"><rect x="402" y="140" width="260" height="170" fill="url(#hero-und)"/></g>`;
  s += `<rect x="306" y="194" width="188" height="76" fill="url(#hero-sid)"/>`;
  s += `<path d="M300 188 L500 188 L500 168 L300 168 Z" fill="url(#hero-shn)"/><rect x="294" y="186" width="212" height="9" fill="#FAF8F4"/>`;
  s += win(326, 214, 40, 40, { cols: 2, rows: 1 }) + win(380, 214, 40, 40, { cols: 2, rows: 1 }) + win(434, 214, 40, 40, { cols: 2, rows: 1 });
  s += `<rect x="540" y="104" width="34" height="80" fill="#8C5B47"/><rect x="536" y="100" width="42" height="8" fill="#5C4034"/>`;
  s += `<path d="M188 150 L612 150" stroke="#24282C" stroke-width="5"/>`;
  s += `<path d="M402 302 L402 150" stroke="#24282C" stroke-width="2"/>`;
  // roof jacks with toe boards
  for (const [x0, x1, y] of [[418, 640, 274], [470, 600, 232]]) {
    s += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="6" rx="1" fill="#C6B08A"/><rect x="${x0}" y="${y + 5}" width="${x1 - x0}" height="1.5" fill="#9E8963"/>`;
    for (let x = x0 + 14; x < x1; x += 70) s += `<path d="M${x} ${y + 6} l6 6 h4 v-6z" fill="#6E767C"/>`;
  }
  // bundles on the toe board
  s += `<g><rect x="568" y="258" width="44" height="14" rx="2" fill="#3A3F44"/><rect x="572" y="248" width="44" height="12" rx="2" fill="#454B51"/></g>`;
  // ridge anchors and lifelines (fall protection)
  const anchors = [[436, 150], [566, 150]];
  for (const [ax, ay] of anchors) s += `<rect x="${ax - 6}" y="${ay - 7}" width="12" height="6" rx="1.5" fill="#6E767C" stroke="#24282C" stroke-width="1"/><circle cx="${ax}" cy="${ay - 9}" r="3" fill="none" stroke="#9AA3A8" stroke-width="1.6"/>`;
  s += `<path d="M436 141 C430 180 446 205 446 235" fill="none" stroke="#B8572E" stroke-width="1.8"/>`;
  s += `<path d="M566 141 C560 165 528 175 526 193" fill="none" stroke="#B8572E" stroke-width="1.8"/>`;
  // crew, harnessed and tied off
  s += worker(452, 262, { skin: '#C79572', hat: '#F2A63B', harness: true });
  s += worker(520, 220, { skin: '#8A5A3C', hat: '#FAF8F4', flip: true, harness: true });
  // ladder, tied at the eave
  s += `<g><path d="M676 422 L640 280 M700 422 L664 280" stroke="#9AA3A8" stroke-width="4"/>`;
  for (let k = 0; k < 7; k++) { const t = k / 7; s += `<path d="M${r(676 - 36 * t - 2)} ${r(410 - 130 * t)} H${r(700 - 36 * t + 2)}" stroke="#9AA3A8" stroke-width="3"/>`; }
  s += '</g>';
  s += worker(732, 430, { pose: 'stand', skin: '#E0B08E', hat: '#F2A63B', flip: true });
  return `<svg class="hero_art-svg" viewBox="40 -200 720 700" width="720" height="700" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustration: a Northpeak crew, harnessed and tied off to ridge anchors, re-roofing a St. Paul story-and-a-half on a clear day. Half the new shingles are on, half is still underlayment.">${s}</svg>`;
}

// ---------- Crew video poster: Dave by the truck ----------
export function crewSVG() {
  const id = 'crew';
  let s = defs(id, `<linearGradient id="crew-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D6D8"/><stop offset="1" stop-color="#F3EEE4"/></linearGradient>`);
  s += `<rect width="800" height="500" fill="url(#crew-sky)"/>`;
  s += spruceTree(90, 420, 260) + spruceTree(170, 420, 180) + spruceTree(720, 420, 240);
  s += `<path d="M0 410 H800 V500 H0z" fill="#ECE8E0"/>`;
  // truck
  s += `<g><rect x="300" y="250" width="330" height="130" rx="10" fill="#1F3B2D"/><path d="M300 290 h-70 l-34 50 v40 h104z" fill="#1F3B2D"/><path d="M236 296 h58 v36 h-82z" fill="#9FB3B8"/>`;
  s += `<circle cx="262" cy="384" r="30" fill="#2B2F33"/><circle cx="262" cy="384" r="12" fill="#9AA3A8"/><circle cx="560" cy="384" r="30" fill="#2B2F33"/><circle cx="560" cy="384" r="12" fill="#9AA3A8"/>`;
  s += `<path d="M352 318 l22 -22 7 7 10 -17 13 32" fill="none" stroke="#FAF8F4" stroke-width="5"/><text x="420" y="320" font-family="Archivo Expanded, Archivo, sans-serif" font-weight="800" font-size="22" fill="#FAF8F4">NORTHPEAK</text><text x="420" y="340" font-family="Archivo, sans-serif" font-weight="600" font-size="11" letter-spacing="2" fill="#F2A63B">(612) 555-0187</text>`;
  s += `<rect x="300" y="236" width="330" height="14" fill="#B7C0C5"/><path d="M320 236 L600 236" stroke="#2B2F33" stroke-width="2"/></g>`;
  // Dave
  s += `<g transform="translate(690 410)"><path d="M-10 -78 L-14 0 M10 -78 L14 0" stroke="#3B4B5C" stroke-width="14" stroke-linecap="round"/>`;
  s += `<path d="M-24 -150 q24 -14 48 0 l4 76 h-56z" fill="#9C6B3E"/><path d="M-2 -146 v70" stroke="#7E5532" stroke-width="2"/>`;
  s += `<path d="M-22 -144 L-36 -96 L-26 -74 M22 -144 L34 -100 L20 -84" fill="none" stroke="#9C6B3E" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<rect x="12" y="-100" width="26" height="34" rx="2" fill="#FAF8F4"/><path d="M16 -92 h18 M16 -84 h14 M16 -76 h16" stroke="#2B2F33" stroke-width="1.5"/>`;
  s += `<circle cx="0" cy="-168" r="15" fill="#D9A684"/><path d="M-14 -164 q14 26 28 0 v8 q-14 18 -28 0z" fill="#8A7A6A"/>`;
  s += `<path d="M-17 -172 a17 15 0 0 1 34 0 z" fill="#1F3B2D"/><path d="M-4 -174 h24 v4 h-24z" fill="#1F3B2D"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">${s}</svg>`;
}

// Seamless snowfall: two identical tiles stacked; CSS slides the layer by 50% on the compositor.
export function snowSVG() {
  const sn = rng(17);
  let f = '';
  for (let k = 0; k < 80; k++) {
    const x = r(40 + sn() * 720), y = r(-80 + sn() * 580), rad = r(0.8 + sn() * 1.6);
    f += `<circle cx="${x}" cy="${y}" r="${rad}"/><circle cx="${x}" cy="${r(y + 580)}" r="${rad}"/>`;
  }
  return `<svg class="hero_snow" viewBox="40 -80 720 1160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="#FAF8F4" opacity=".55">${f}</g></svg>`;
}
