// Northpeak instant-estimate model (shared by the page generator and the browser).
// Installed price per roofing square (100 sq ft), Twin Cities 2026, tear-off + disposal + permit included.
export const RATES = { asphalt: [560, 700], metal: [1150, 1420] };
const SHAPE = { gable: 1, hip: 1.07, complex: 1.2 };
const SHAPE_LABEL = { gable: 'Gable', hip: 'Hip', complex: 'Complex' };
const MAT_LABEL = { asphalt: 'Architectural asphalt', metal: 'Standing-seam metal' };
const r100 = (n) => Math.round(n / 100) * 100;
// Where an installed price goes on a typical Northpeak job: materials, crew, tear-off, the paperwork line
// (permit, inspection, insurance, warranty registration) and what keeps the company running: office, trucks,
// the 25-year warranty reserve and a profit. Shares of the total, by material; each row sums to 1.
export const SPLIT = {
  asphalt: [['Shingles, underlayment, flashing', 0.36], ['Crew labor', 0.30], ['Tear-off and disposal', 0.10], ['Permit, insurance, warranty', 0.06], ['Overhead and profit', 0.18]],
  metal: [['Panels, underlayment, trim', 0.47], ['Crew labor', 0.27], ['Tear-off and disposal', 0.06], ['Permit, insurance, warranty', 0.05], ['Overhead and profit', 0.15]],
};
const money = (n) => '$' + n.toLocaleString('en-US');

export function estimate({ size = 2000, stories = 2, shape = 'gable', material = 'asphalt', garage = true }) {
  const footprint = size / stories + (garage ? 440 : 0);  // + typical attached 2-car garage (about 5.5 squares of roof)
  const roofSqft = footprint * 1.18 * 1.22 * SHAPE[shape]; // overhangs, ~7/12 pitch, shape
  const squares = roofSqft / 100;
  const access = stories === 3 ? 1.08 : stories === 2 ? 1.03 : 1;
  const cx = shape === 'complex' ? 1.06 : 1;
  const [lo, hi] = RATES[material];
  const low = r100(squares * lo * access * cx);
  const high = r100(squares * hi * access * cx);
  const mid = (low + high) / 2;
  const rate = 0.0999 / 12, n = 144;                       // 12-year term at 9.99% APR
  const monthly = Math.round((mid * rate) / (1 - Math.pow(1 + rate, -n)));
  const days = Math.max(1, Math.ceil(squares / 14)) + (material === 'metal' ? 1 : 0);
  return {
    low, high, monthly, squares: Math.round(squares), days,
    split: SPLIT[material].map(([label, share]) => ({ label, share, pct: Math.round(share * 100), text: `${money(r100(low * share))}–${money(r100(high * share))}` })),
    range: `${money(low)} – ${money(high)}`,
    monthlyText: `${money(monthly)}/mo`,
    summary: `${size.toLocaleString('en-US')} sq ft${garage ? '' : ', no attached garage'} · ${stories} ${stories === 1 ? 'story' : 'stories'} · ${SHAPE_LABEL[shape]} · ${MAT_LABEL[material]} · ${money(low)}–${money(high)}`,
  };
}
