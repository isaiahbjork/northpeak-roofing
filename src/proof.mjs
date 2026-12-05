// Typographic proof strip: six facts the business controls. No seals, no badges, no third-party marks.
import { BRAND } from './content.mjs';
export const PROOF = [
  [`${BRAND.rating}★`, `${BRAND.reviews} Google reviews`, '#reviews'],
  ['1,900', 'roofs since 2019'],
  ['25 yr', 'written workmanship warranty', '#why'],
  ['9 yr', 'average crew tenure, W-2, no subs'],
  ['$2M', "liability + workers' comp, certificate with every quote"],
  [BRAND.license.replace(/^MN #/, ''), 'Minnesota residential building contractor license'],
];
export function proofStrip(pre = '') {
  return `<section class="section_proof" aria-label="Northpeak in numbers">
  <div class="padding-global"><div class="container-large">
    <ul class="proof-strip" role="list">
      ${PROOF.map(([n, l, href]) => `<li class="proof-strip_item"><span class="proof-strip_num">${n}</span>${href ? `<a class="proof-strip_label" href="${pre}${href}">${l}</a>` : `<span class="proof-strip_label">${l}</span>`}</li>`).join('\n      ')}
    </ul>
  </div></div>
</section>`;
}
