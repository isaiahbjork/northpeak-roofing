// Inline diagrams for blog posts, drawn in code in the anatomy palette (forest, cream, amber).
// injectFigs(post) returns the post body with its figure placed before the given anchor.
import { estimate } from './estimate-calc.mjs';

const C = { forest: '#1F3B2D', line: '#2F5243', cream: '#E9E4DA', paper: '#F2EEE6', snow: '#FFFFFF', amber: '#F2A63B', slate: '#2B2F33', muted: '#565C62', ice: '#D7E7EF', iceS: '#8DB0C2', water: '#6F9FB8', red: '#C8412B', shingle: '#3B4045' };
const fig = (id, title, desc, w, h, body, cap) => `<figure class="post_fig"><div class="post_fig-scroll"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="${id}-t ${id}-d"><title id="${id}-t">${title}</title><desc id="${id}-d">${desc}</desc>${body}</svg></div><figcaption>${cap}</figcaption></figure>`;
const arrowDefs = `<defs><marker id="fa-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9Z" fill="${C.line}"/></marker><marker id="fa-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9Z" fill="${C.amber}"/></marker><marker id="fa-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9Z" fill="${C.red}"/></marker><pattern id="fa-ins" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${C.cream}"/><line x1="0" y1="0" x2="0" y2="8" stroke="#CFC6B4" stroke-width="3"/></pattern></defs>`;
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}"${o}>${s}</text>`;

// One half-house section: eave on the left, ridge on the right. ox = panel x offset.
function halfHouse(ox, fixed) {
  const X = (x) => x + ox;
  const roofY = (x) => 190 - (x - 20) * 0.42; // deck line
  let s = '';
  // wall + ceiling
  s += `<path d="M${X(70)} 262 V200 H${X(340)}" fill="none" stroke="${C.slate}" stroke-width="3"/>`;
  s += `<path d="M${X(20)} 190 V202 H${X(70)}" fill="none" stroke="${C.slate}" stroke-width="2"/>`;
  if (fixed) {
    // insulation, air-sealed ceiling, baffle channel
    s += `<rect x="${X(74)}" y="160" width="${266}" height="40" fill="url(#fa-ins)"/>`;
    s += `<line x1="${X(70)}" y1="201" x2="${X(340)}" y2="201" stroke="${C.forest}" stroke-width="4"/>`;
    s += `<path d="M${X(60)} ${roofY(60) + 12} L${X(200)} ${roofY(200) + 12}" fill="none" stroke="${C.forest}" stroke-width="2"/>`;
    // cold air path: soffit -> under deck -> ridge vent
    s += `<path d="M${X(40)} 214 C${X(44)} 196 ${X(52)} ${roofY(60) + 8} ${X(70)} ${roofY(70) + 7} L${X(318)} ${roofY(318) + 7}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#fa-g)"/>`;
    s += `<path d="M${X(328)} ${roofY(330) - 4} l0 -26" stroke="${C.line}" stroke-width="2.5" marker-end="url(#fa-g)"/>`;
  } else {
    // thin insulation, warm air rising
    s += `<rect x="${X(74)}" y="188" width="266" height="12" fill="url(#fa-ins)"/>`;
    for (const [x, y] of [[150, 176], [210, 166], [270, 150]]) s += `<path d="M${X(x)} ${y} c-6 -8 6 -14 0 -22 c-6 -8 6 -14 0 -22" fill="none" stroke="${C.amber}" stroke-width="2.5" marker-end="url(#fa-a)"/>`;
  }
  // deck + shingles
  s += `<line x1="${X(20)}" y1="${roofY(20)}" x2="${X(330)}" y2="${roofY(330)}" stroke="${C.shingle}" stroke-width="7" stroke-linecap="round"/>`;
  // snow
  if (fixed) {
    s += `<path d="M${X(20)} ${roofY(20) - 4} L${X(330)} ${roofY(330) - 4} L${X(330)} ${roofY(330) - 22} L${X(20)} ${roofY(20) - 22} Z" fill="${C.snow}" stroke="#C9C3B5"/>`;
  } else {
    s += `<path d="M${X(110)} ${roofY(110) - 4} L${X(330)} ${roofY(330) - 4} L${X(330)} ${roofY(330) - 22} C${X(260)} ${roofY(260) - 20} ${X(180)} ${roofY(180) - 10} ${X(110)} ${roofY(110) - 6} Z" fill="${C.snow}" stroke="#C9C3B5"/>`;
    // meltwater running down, pooling behind the dam
    s += `<path d="M${X(200)} ${roofY(200) - 6} L${X(96)} ${roofY(96) - 6}" stroke="${C.water}" stroke-width="3" stroke-linecap="round"/>`;
    s += `<path d="M${X(74)} ${roofY(74) - 3} Q${X(90)} ${roofY(90) - 12} ${X(104)} ${roofY(104) - 5} L${X(74)} ${roofY(74) - 3}" fill="${C.water}"/>`;
    // ice dam over the cold eave, icicles
    s += `<path d="M${X(20)} ${roofY(20) - 3} C${X(26)} ${roofY(26) - 26} ${X(60)} ${roofY(60) - 30} ${X(78)} ${roofY(78) - 4} Z" fill="${C.ice}" stroke="${C.iceS}" stroke-width="1.5"/>`;
    for (const x of [22, 30, 38, 46, 54, 62]) s += `<path d="M${X(x)} 203 l3 ${10 + (x % 3) * 6} l3 ${-10 - (x % 3) * 6}Z" fill="${C.ice}" stroke="${C.iceS}"/>`;
    // backup under shingles into the wall
    s += `<path d="M${X(88)} ${roofY(88) + 6} q-4 18 -14 30" fill="none" stroke="${C.red}" stroke-width="2.5" marker-end="url(#fa-r)"/>`;
  }
  return s;
}

const mk = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" fill="${C.amber}"/>${t(x, y + 4.5, n, ' class="post_fig-n" text-anchor="middle"')}`;
const legend = (ox, rows) => rows.map((r, i) => `<circle cx="${ox + 32}" cy="${292 + i * 22}" r="9" fill="${C.amber}"/>${t(ox + 32, 296 + i * 22, i + 1, ' class="post_fig-n is-small" text-anchor="middle"')}${t(ox + 50, 296 + i * 22, r, ' class="post_fig-l"')}`).join('');
const iceDams = () => {
  const body = `${arrowDefs}
<rect x="0" y="0" width="720" height="390" fill="${C.paper}" rx="14"/>
<line x1="360" y1="24" x2="360" y2="366" stroke="#D8D1C4"/>
${halfHouse(0, false)}${halfHouse(360, true)}
${t(24, 36, 'Warm attic: ice dam', ' class="post_fig-h"')}${t(384, 36, 'Cold roof: no dam', ' class="post_fig-h"')}
${mk(126, 150, 1)}${mk(252, 60, 2)}${mk(34, 140, 3)}${mk(106, 226, 4)}
${mk(662, 140, 1)}${mk(414, 236, 2)}${mk(660, 28, 3)}${mk(512, 96, 4)}
<line x1="18" y1="268" x2="342" y2="268" stroke="#D8D1C4"/><line x1="378" y1="268" x2="702" y2="268" stroke="#D8D1C4"/>
${legend(0, ['Heat escapes through the ceiling', 'Snow melts high on the roof', 'It refreezes over the cold eave', 'Water backs up under the shingles'])}
${legend(360, ['Air-sealed ceiling, R-49 insulation', 'Baffles keep the soffits open', 'The ridge vent lets attic air out', 'Snow sits evenly on a cold deck'])}`;
  return fig('fig-ice', 'Why ice dams form, and the fix', 'Left: heat from a poorly insulated ceiling warms the roof deck, snow melts high on the roof, refreezes over the cold eave as an ice dam, and meltwater backs up under the shingles into the wall. Right: an air-sealed ceiling with R-49 insulation, baffles at the soffits and a ridge vent keep the whole deck cold, so snow sits evenly and no dam forms.', 720, 390, body, 'Same house, two attics. The fix is mostly below the roof deck: air sealing, insulation and a clear path from soffit to ridge.');
};

const ventilation = () => {
  const roofL = (x) => 228 - (x - 60) * 0.593, roofR = (x) => 50 + (x - 360) * 0.593;
  const body = `${arrowDefs}
<rect x="0" y="0" width="720" height="340" fill="${C.paper}" rx="14"/>
<path d="M120 320 V245 H600 V320" fill="none" stroke="${C.slate}" stroke-width="3"/>
<path d="M60 228 V238 H120 M660 228 V238 H600" fill="none" stroke="${C.slate}" stroke-width="2"/>
<rect x="124" y="205" width="472" height="40" fill="url(#fa-ins)"/>
<path d="M110 ${roofL(110) + 12} L230 ${roofL(230) + 12} M610 ${roofR(610) + 12} L490 ${roofR(490) + 12}" stroke="${C.forest}" stroke-width="2"/>
<path d="M60 228 L360 50 L660 228" fill="none" stroke="${C.shingle}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="340" y="34" width="40" height="12" rx="3" fill="${C.slate}"/>
<path d="M84 254 C86 238 92 ${roofL(100) + 10} 112 ${roofL(112) + 8} L342 ${roofL(342) + 8}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#fa-g)"/>
<path d="M636 254 C634 238 628 ${roofR(620) + 10} 608 ${roofR(608) + 8} L378 ${roofR(378) + 8}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#fa-g)"/>
<path d="M350 30 v-22 M370 30 v-22" stroke="${C.amber}" stroke-width="2.5" marker-end="url(#fa-a)"/>
${t(392, 22, 'Exhaust: continuous ridge vent', ' class="post_fig-l"')}
${t(112, 282, 'Intake:', ' class="post_fig-l" text-anchor="end"')}${t(112, 298, 'soffit vents', ' class="post_fig-l" text-anchor="end"')}
<line x1="206" y1="${roofL(206) + 14}" x2="236" y2="168" stroke="${C.muted}"/>${t(240, 172, 'Baffles hold the channel open', ' class="post_fig-l"')}${t(240, 188, 'over the insulation', ' class="post_fig-l"')}
${t(250, 232, 'Insulation stays on the attic floor', ' class="post_fig-l"')}
<rect x="210" y="262" width="300" height="56" rx="8" fill="${C.forest}"/>
${t(226, 285, '1 sq ft of net free vent area per 150 sq ft', ' class="post_fig-l is-light"')}${t(226, 303, 'of attic floor (1 per 300 when balanced)', ' class="post_fig-l is-light"')}`;
  return fig('fig-vent', 'How attic ventilation moves air', 'Cross-section of a gable roof. Outside air enters through soffit vents at both eaves, flows up through baffles that keep a channel open above the insulation, and leaves through a continuous ridge vent at the peak. The rule of thumb is 1 square foot of net free vent area per 150 square feet of attic floor, or 1 per 300 when vents are balanced.', 720, 340, body, 'Air in low at the soffits, out high at the ridge. Without the intake half, a ridge vent can pull warm air out of the house instead.');
};

const hail = () => {
  let rows = '';
  for (let y = 24, k = 0; y < 320; y += 20, k++) {
    rows += `<line x1="20" y1="${y}" x2="460" y2="${y}" stroke="#25292D" stroke-width="2"/>`;
    for (let x = 20 + (k % 2 ? 34 : 0); x < 460; x += 68) rows += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 20}" stroke="#2C3135" stroke-width="1.2"/>`;
  }
  const hits = [[168, 96], [214, 132], [286, 84], [252, 184], [330, 152], [190, 226], [312, 246], [362, 206], [228, 270]];
  const outside = [[70, 60], [420, 290], [96, 250]];
  const body = `<rect x="0" y="0" width="720" height="340" fill="${C.paper}" rx="14"/>
<clipPath id="fh-c"><rect x="20" y="20" width="440" height="300" rx="10"/></clipPath>
<g clip-path="url(#fh-c)"><rect x="20" y="20" width="440" height="300" fill="${C.shingle}"/>${rows}</g>
<rect x="125" y="55" width="270" height="250" fill="none" stroke="#F4F1EA" stroke-width="2.5" stroke-dasharray="10 6"/>
${hits.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#F4F1EA" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.5" fill="#6B7177"/>`).join('')}
${outside.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#6B7177"/>`).join('')}
${t(134, 48, '10 ft × 10 ft', ' class="post_fig-l is-chalk"')}
${t(488, 70, 'The test square', ' class="post_fig-h"')}
${t(488, 98, 'The adjuster chalks a 10 × 10 ft', ' class="post_fig-l"')}${t(488, 116, 'square on each slope and circles', ' class="post_fig-l"')}${t(488, 134, 'every hit inside it.', ' class="post_fig-l"')}
${t(488, 172, '9 hits inside this square.', ' class="post_fig-l is-strong"')}${t(488, 190, 'Hits outside it don\'t count.', ' class="post_fig-l"')}
${t(488, 228, 'Each insurer sets its own threshold,', ' class="post_fig-l"')}${t(488, 246, 'so be on the roof with your photos', ' class="post_fig-l"')}${t(488, 264, 'when the count happens.', ' class="post_fig-l"')}`;
  return fig('fig-hail', 'How an adjuster counts hail hits', 'A shingled slope with a dashed chalk square marked 10 feet by 10 feet. Nine hail hits inside the square are circled in chalk; three hits outside it are not counted.', 720, 340, body, 'The count inside the square, slope by slope, is what decides most hail claims.');
};

const cost = () => {
  const rows = [['1,100 sq ft rambler', { size: 1100, stories: 1, shape: 'gable' }], ['1,400 sq ft rambler, hip', { size: 1400, stories: 1, shape: 'hip' }], ['1,800 sq ft story-and-a-half', { size: 1800, stories: 2, shape: 'complex' }], ['2,000 sq ft two-story', { size: 2000, stories: 2, shape: 'gable' }], ['2,800 sq ft two-story, hip', { size: 2800, stories: 2, shape: 'hip' }]];
  const max = 50000, x0 = 230, W = 450, sx = (v) => x0 + (v / max) * W, k = (v) => `$${Math.round(v / 1000)}k`;
  let s = `<rect x="0" y="0" width="720" height="330" fill="${C.paper}" rx="14"/>`;
  for (let v = 0; v <= max; v += 10000) s += `<line x1="${sx(v)}" y1="44" x2="${sx(v)}" y2="292" stroke="#D8D1C4"/>${t(sx(v), 312, k(v), ' class="post_fig-l is-axis" text-anchor="middle"')}`;
  rows.forEach(([label, o], i) => {
    const a = estimate({ ...o, material: 'asphalt' }), m = estimate({ ...o, material: 'metal' });
    const y = 62 + i * 48;
    s += t(20, y + 12, label, ' class="post_fig-l is-strong"');
    s += `<rect x="${sx(a.low)}" y="${y}" width="${sx(a.high) - sx(a.low)}" height="12" rx="6" fill="${C.forest}"/>`;
    s += `<rect x="${sx(m.low)}" y="${y + 16}" width="${sx(m.high) - sx(m.low)}" height="12" rx="6" fill="${C.amber}"/>`;
    s += t(sx(a.high) + 6, y + 10, `${k(a.low)}–${k(a.high)}`, ' class="post_fig-l is-axis"');
    s += t(sx(m.high) + 6, y + 26, `${k(m.low)}–${k(m.high)}`, ' class="post_fig-l is-axis"');
  });
  s += `<rect x="230" y="18" width="12" height="12" rx="6" fill="${C.forest}"/>${t(248, 29, 'Architectural asphalt', ' class="post_fig-l"')}<rect x="420" y="18" width="12" height="12" rx="6" fill="${C.amber}"/>${t(438, 29, 'Standing-seam metal', ' class="post_fig-l"')}`;
  return fig('fig-cost', 'Installed price ranges by house, 2026', `Range bars for five common Twin Cities houses. ${rows.map(([l, o]) => { const a = estimate({ ...o, material: 'asphalt' }), m = estimate({ ...o, material: 'metal' }); return `${l}: asphalt ${a.range}, metal ${m.range}`; }).join('. ')}.`, 720, 330, s, 'Same model as the instant estimate: tear-off, disposal, permit and clean-up included; attached two-car garage and a 7/12 pitch assumed.');
};

const timing = () => {
  const M = [['Jan', 23, 'c'], ['Feb', 28, 'c'], ['Mar', 41, 'o'], ['Apr', 57, 'g'], ['May', 69, 'g'], ['Jun', 79, 'h'], ['Jul', 83, 'h'], ['Aug', 80, 'h'], ['Sep', 72, 'b'], ['Oct', 58, 'b'], ['Nov', 41, 'o'], ['Dec', 27, 'c']];
  const fill = { c: C.cream, o: '#C9D3CC', g: '#7FA08E', h: '#7FA08E', b: C.forest };
  const w = 54, x0 = 36;
  let s = `<rect x="0" y="0" width="720" height="250" fill="${C.paper}" rx="14"/>`;
  M.forEach(([m, temp, k], i) => {
    const x = x0 + i * w;
    s += `<rect x="${x + 2}" y="40" width="${w - 4}" height="96" rx="6" fill="${fill[k]}"/>`;
    if (k === 'h') for (const [dx, dy, r] of [[12, 54, 2.5], [27, 62, 3.5], [40, 51, 2], [18, 76, 2], [36, 80, 3]]) s += `<circle cx="${x + dx}" cy="${dy}" r="${r}" fill="${C.snow}" opacity=".85"/>`;
    s += t(x + w / 2, 160, m, ` class="post_fig-l is-strong" text-anchor="middle"`);
    s += t(x + w / 2, 178, `${temp}°`, ` class="post_fig-l is-axis" text-anchor="middle"`);
  });
  const leg = [[C.forest, 'Best: dry, cool, roof done before snow'], ['#7FA08E', 'Good: dots mark hail season backlog'], ['#C9D3CC', 'Fine, hand-sealed'], [C.cream, 'Clear days only, above ~20°F']];
  leg.forEach(([c, l], i) => { const x = 36 + (i % 2) * 330, y = 204 + Math.floor(i / 2) * 22; s += `<rect x="${x}" y="${y - 11}" width="14" height="14" rx="3" fill="${c}" stroke="#CFC6B4"/>${t(x + 22, y, l, ' class="post_fig-l"')}`; });
  s += t(36, 28, 'Average daily high, Minneapolis–St. Paul', ' class="post_fig-l is-axis"');
  return fig('fig-time', 'A year of roofing weather in the Twin Cities', 'Twelve months with average daily highs from 23°F in January to 83°F in July. September and October are best; April through August are good, with hail-season backlog from June to August; March and November are fine with hand-sealed shingles; December to February work only on clear days above about 20°F.', 720, 250, s, 'Average highs are rounded 30-year normals for the Twin Cities. Any month works with the right crew; fall works best.');
};

const FIGS = {
  'ice-dams-minnesota': ['<h2 id="leaking-now">', iceDams],
  'attic-ventilation-minnesota': ['<h2 id="signs">', ventilation],
  'hail-damage-roof-insurance-claim-minnesota': ['<h2 id="deductible">', hail],
  'roof-replacement-cost-twin-cities': ['<h2 id="factors">', cost],
  'best-time-to-replace-a-roof-in-minnesota': ['<h3>Spring (April to early June)</h3>', timing],
};

export function injectFigs(p) {
  const f = FIGS[p.slug];
  if (!f || !p.body.includes(f[0])) return p.body;
  return p.body.replace(f[0], `${f[1]()}\n${f[0]}`);
}
