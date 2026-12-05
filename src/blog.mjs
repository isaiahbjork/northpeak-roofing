// Blog posts (CMS-shaped: one object per post). Body copy is HTML with internal links built by
// the helpers below, so every post links to the city pages, the home-page sections and other posts.
import { estimate } from './estimate-calc.mjs';

const P = '../';
const city = (slug, text) => `<a href="${P}areas/${slug}.html">${text}</a>`;
const home = (hash, text) => `<a href="${P}index.html#${hash}">${text}</a>`;
const post = (slug, text) => `<a href="${slug}.html">${text}</a>`;
const money = (n) => '$' + n.toLocaleString('en-US');

export const AUTHORS = {
  dave: { name: 'Dave Lindqvist', role: 'Owner, Northpeak Roofing', bio: 'Dave started Northpeak in 2004 and still climbs every roof the company quotes. Before that he spent eleven years on tear-off crews across the metro.' },
  hannah: { name: 'Hannah Lindqvist', role: 'Office and claims manager', bio: 'Hannah runs the Northpeak office, the schedule and every insurance file. She has run more than 900 insurance claims and sat in on most of the adjuster meetings.' },
};

const costRows = [
  ['1,100 sq ft rambler, gable', { size: 1100, stories: 1, shape: 'gable' }],
  ['1,400 sq ft rambler, hip', { size: 1400, stories: 1, shape: 'hip' }],
  ['1,800 sq ft story-and-a-half, complex', { size: 1800, stories: 2, shape: 'complex' }],
  ['2,000 sq ft two-story, gable', { size: 2000, stories: 2, shape: 'gable' }],
  ['2,800 sq ft two-story, hip', { size: 2800, stories: 2, shape: 'hip' }],
].map(([label, o]) => {
  const a = estimate({ ...o, material: 'asphalt' });
  const m = estimate({ ...o, material: 'metal' });
  return `<tr><th scope="row">${label}</th><td>${a.squares}</td><td>${money(a.low)}–${money(a.high)}</td><td>${money(m.low)}–${money(m.high)}</td></tr>`;
}).join('');

export const POSTS = [
  {
    slug: 'ice-dams-minnesota',
    title: 'Ice dams in Minnesota: why they form and how to stop them for good',
    seo: 'Ice Dams in Minnesota: Causes and Fixes',
    desc: "Why ice dams form on Twin Cities roofs, what to do when one is leaking today, and the attic and roofing fixes that stop them coming back.",
    cat: 'Winter', date: '2026-01-14', updated: '2026-11-20', author: 'dave', img: 'ice-dams',
    alt: 'Brick house with a snow-covered roof and bare winter trees',
    dek: 'An ice dam is not a roof problem that shows up in winter. It is an attic problem that shows up on the roof. Here is how to tell which one you have.',
    body: `
<p>If you live in the Twin Cities long enough, you will see one: a thick ridge of ice along the gutters, icicles down to the flower beds, and sometimes a brown stain spreading across a bedroom ceiling in February. <strong>An ice dam forms when heat from the house melts snow on the upper roof, the water runs down to the cold eaves and freezes again.</strong> The ice builds into a wall, the next melt pools behind it, and that water backs up under the shingles.</p>
<p>Shingles shed water running downhill. They were never meant to hold back a puddle. That is why a roof that has been dry for fifteen years can leak during one cold snap.</p>

<h2 id="why">Why some houses get ice dams and the neighbors don't</h2>
<p>Drive down any street in ${city('edina', 'Edina')} or ${city('minneapolis', 'south Minneapolis')} after a big snow and you will see it: two houses built the same year, one with clean eaves and one with a foot of ice. The difference is almost always in the attic.</p>
<ul>
<li><strong>Air leaks.</strong> Warm, moist air escapes through recessed lights, the attic hatch, plumbing stacks and the top plates of interior walls. This is the number one cause, and it is the cheapest to fix.</li>
<li><strong>Thin insulation.</strong> Many 1950s ramblers still have 4 to 6 inches of old insulation. Current Minnesota code for new homes calls for about R-49, which is 14 to 16 inches of blown cellulose.</li>
<li><strong>Blocked or missing ventilation.</strong> Soffit vents packed with insulation, or no ridge vent, keep the roof deck warm. We cover this in detail in ${post('attic-ventilation-minnesota', 'our guide to attic ventilation')}.</li>
<li><strong>Roof shape.</strong> Long, low eaves on hip roofs, valleys that collect snow and dormers that block sun all make dams more likely.</li>
</ul>

<h2 id="leaking-now">What to do if an ice dam is leaking right now</h2>
<ol>
<li><strong>Catch the water and protect the ceiling.</strong> If a ceiling is bulging, poke a small hole at the low point with a screwdriver over a bucket. It sounds wrong, but it stops the drywall from coming down.</li>
<li><strong>Rake the bottom three or four feet of snow</strong> off the roof from the ground with a roof rake. Less snow means less meltwater feeding the dam.</li>
<li><strong>Make a channel, don't chip.</strong> A nylon stocking filled with calcium chloride ice melt, laid across the dam, will melt a drain path. Never use rock salt (it kills plants and corrodes gutters), and never take a hammer or hatchet to the ice. That is how a $300 problem becomes a new roof.</li>
<li><strong>Call for steaming if it is still leaking.</strong> Professional ice dam removal uses low-pressure steam, not pressure washers. Expect to pay by the hour, and expect a wait after a big storm.</li>
</ol>
<p>If water got into the house, take photos before you clean up. Interior water damage from ice dams is often covered by homeowners insurance even when the roof itself is fine. ${post('hail-damage-roof-insurance-claim-minnesota', 'Our claims guide')} walks through what adjusters look for.</p>

<h2 id="prevent">How to stop ice dams for good</h2>
<p>Steaming and heat cable treat the symptom. To stop dams you keep the roof deck cold, so snow melts evenly from the sun instead of from the house.</p>
<h3>1. Air-seal the attic floor</h3>
<p>An energy auditor or insulation contractor seals the bypasses with foam and caulk before adding insulation. Done right, this often fixes the problem on its own.</p>
<h3>2. Bring insulation up to R-49 or better</h3>
<p>After air sealing, blown insulation is fast and inexpensive. Baffles at each rafter bay keep it from blocking the soffit vents.</p>
<h3>3. Balance the ventilation</h3>
<p>Cold outside air comes in at the soffits and leaves at the ridge. We add continuous ridge vent and open up soffits on most re-roofs where they are missing.</p>
<h3>4. Use ice and water shield where it counts</h3>
<p>Code requires an ice barrier from the eave to at least 24 inches inside the exterior wall. We run it 24 inches past the warm wall line, and in every valley and around every penetration. You can see where it sits in the ${home('anatomy', 'anatomy of a Northpeak roof')}.</p>

<div class="post_note"><p class="post_note-h">Our honest take</p><p>If you have had ice dams for years and your shingles are under 15 years old, fix the attic first. A new roof alone will not stop them. If the roof is near the end of its life anyway, do both in the same season: we coordinate the insulation contractor so the attic work is done the week before we tear off.</p></div>

<h2 id="heat-cable">Is heat cable worth it?</h2>
<p>Heat cable along the eaves and in the gutters can keep a drain path open on a problem spot, like a north-facing valley over an entry. It is a patch, not a fix, and it uses power all winter. We install it only where the attic can't be fixed, such as over a cathedral ceiling or a low-slope addition.</p>
`,
    faqs: [
      { q: 'Does homeowners insurance cover ice dam damage in Minnesota?', a: 'Most policies cover sudden water damage inside the house caused by an ice dam, such as a stained ceiling or wet insulation. They usually do not pay to remove the ice itself or to fix the attic conditions that caused it. Check your policy and photograph everything before cleanup.' },
      { q: 'Can a new roof stop ice dams?', a: 'A new roof with ice and water shield 24 inches past the warm wall and a balanced ridge vent stops the leaks and helps a lot, but if the attic is losing heat the ice will still form. Air sealing and insulation are what stop the dam itself.' },
      { q: 'How much does ice dam removal cost in the Twin Cities?', a: 'Steam removal is billed by the hour, usually several hundred dollars an hour with a one- or two-hour minimum, and rates climb after big storms. A one-story house with a single problem area is often a two-hour job.' },
    ],
    related: ['attic-ventilation-minnesota', 'signs-you-need-a-new-roof', 'best-time-to-replace-a-roof-in-minnesota'],
  },

  {
    slug: 'hail-damage-roof-insurance-claim-minnesota',
    title: 'Hail damage and your roof insurance claim: a step-by-step guide for Minnesota homeowners',
    seo: 'Hail Damage Roof Claims in Minnesota',
    desc: "After a Twin Cities hailstorm: how to check your roof, when to call your insurer, what the adjuster looks for and what Minnesota law says about deductibles.",
    cat: 'Storm & insurance', date: '2026-05-28', updated: '2026-09-02', author: 'hannah', img: 'hail-claim',
    alt: 'Roofer in a safety harness walking a dark shingle roof to inspect it',
    dek: 'Hail season in the metro runs from May through September. This is the order we walk homeowners through, from the morning after to the final invoice.',
    body: `
<p>After a big hailstorm, two things show up in Twin Cities neighborhoods: tarps, and out-of-state trucks with magnetic signs. <strong>The short version: document the damage, call your insurance company yourself, get a local contractor to inspect, and be there when the adjuster comes.</strong> Each step in more detail:</p>

<h2 id="check">Step 1: Check for damage from the ground</h2>
<p>Don't climb on the roof. Most hail damage is easier to spot from the ground than you'd think:</p>
<ul>
<li>Dents in gutters, downspouts, window wraps and the metal roof vents</li>
<li>Dings or splatter marks on the deck, the grill or the air conditioner fins</li>
<li>Piles of shingle granules at the bottom of the downspouts</li>
<li>Torn window screens and chipped siding on the side the storm came from</li>
</ul>
<p>Hail about one inch across (a quarter) and larger usually bruises asphalt shingles. Take dated photos of everything, including a coin next to the dents for scale.</p>

<h2 id="inspection">Step 2: Get a free inspection from a local roofer</h2>
<p>A good inspector climbs every slope, chalks each hit and photographs it, checks the soft metals, and goes into the attic. You should get the photos whether or not you hire them. Our ${home('storm', 'storm inspection')} comes with the full photo set the same day, usually within 48 hours of your call.</p>
<p>Sometimes the honest answer is that the damage isn't worth a claim. A claim for a few bruised shingles can cost you more in deductible and future premiums than it pays. A roofer who has never told a homeowner "don't file" is not looking out for you.</p>

<h2 id="file">Step 3: File the claim yourself</h2>
<p>Call your insurance company or agent directly, give them the date of the storm and ask for an adjuster visit. Most policies set a deadline for reporting storm damage, often one or two years from the storm. Check yours and don't wait for the next season.</p>

<h2 id="adjuster">Step 4: Be there when the adjuster comes</h2>
<p>The adjuster will walk the roof, count hits in a 10 by 10 foot test square on each slope and look at the soft metals. Ask your roofer to be on the roof at the same time with their photos and a line-item scope. That is how nothing gets missed: the drip edge, the ice and water shield, the permit, the second layer that has to come off.</p>
<p>One thing to know: <strong>Minnesota law (Minn. Stat. § 325E.66) does not allow a contractor to negotiate your claim on your behalf.</strong> A roofer can show the adjuster the damage and explain the scope. Only you, or a licensed public adjuster you hire, can negotiate. Be wary of anyone who asks you to sign a form handing your claim over to them.</p>

<h2 id="deductible">Step 5: Read the estimate and pay only your deductible</h2>
<p>The insurer's estimate lists every line item and a price. Many policies pay in two checks: the actual cash value first, and the depreciation once the work is done and invoiced. If your contractor's scope is higher, they send a supplement with photos for the items that were missed.</p>
<div class="post_note"><p class="post_note-h">Red flag</p><p>Minnesota law bars contractors from offering to pay, waive or rebate your deductible. If someone at the door offers a "free roof", that's the offer. It is illegal here, and it usually means corners get cut somewhere else to make up the money.</p></div>
<p>The same statute protects you if a claim is denied: you can cancel a roofing contract you signed before the claim was decided, within 72 hours of getting the insurer's written notice that the claim was denied in whole or in part. Ask any contractor to explain that clause before you sign.</p>

<h2 id="storm-chasers">How to spot a storm chaser</h2>
<ul>
<li>Out-of-state plates, a local hotel as the address and no Minnesota license number on the paperwork (look it up on the Department of Labor and Industry site)</li>
<li>Pressure to sign the same day, or a "contingency agreement" before anyone has inspected</li>
<li>No physical office you can visit and no local reviews older than the storm</li>
</ul>
<p>We have been in the same yard in Roseville since 2004 and our license is ${'MN #BC123456'}. Ask any roofer the same questions. After the 2025 storms we re-did more than a dozen roofs in ${city('woodbury', 'Woodbury')} and ${city('eagan', 'Eagan')} that had been installed a year earlier by crews who were gone by fall.</p>
`,
    faqs: [
      { q: 'How long do I have to file a hail claim in Minnesota?', a: 'It depends on your policy. Many set a deadline of one to two years from the date of the storm for reporting damage. Report it as soon as you know, and keep dated photos.' },
      { q: 'Will a hail claim raise my insurance rates?', a: 'Storm claims are usually treated as acts of nature, and many insurers do not raise an individual rate for one, though rates in a whole area can rise after a bad season. Ask your agent before you file if you are unsure.' },
      { q: 'Can a roofer waive my deductible in Minnesota?', a: 'No. Minnesota Statutes section 325E.66 prohibits contractors from offering to pay or rebate any part of an insurance deductible.' },
    ],
    related: ['signs-you-need-a-new-roof', 'roof-replacement-cost-twin-cities', 'metal-roof-vs-asphalt-shingles-minnesota'],
  },

  {
    slug: 'metal-roof-vs-asphalt-shingles-minnesota',
    title: 'Metal roof or asphalt shingles? An honest comparison for Minnesota homes',
    seo: 'Metal Roof vs Shingles in Minnesota',
    desc: "Standing-seam metal vs architectural asphalt shingles on a Twin Cities home: installed cost, real lifespan in Minnesota, snow, hail, noise and resale.",
    cat: 'Materials', date: '2026-03-09', updated: '2026-10-15', author: 'dave', img: 'metal-vs-shingles',
    alt: 'Grey cape house with a standing-seam metal roof behind a summer garden',
    dek: 'We install both, and we make about the same margin on each. This is the comparison we give homeowners at the kitchen table.',
    body: `
<p><strong>For most Twin Cities homes, architectural asphalt shingles are the better value. Standing-seam metal is worth it if you plan to stay 20 years or more, have a simple roof shape, or want the best protection against ice dams.</strong> Metal costs roughly twice as much installed and lasts roughly twice as long. The details below decide which way your house leans.</p>

<h2 id="compare">Side by side</h2>
<div class="post_table-wrap"><table class="post_table">
<thead><tr><th scope="col"></th><th scope="col">Architectural asphalt</th><th scope="col">Standing-seam metal</th></tr></thead>
<tbody>
<tr><th scope="row">Installed cost, per square (100 sq ft)</th><td>$560–$700</td><td>$1,150–$1,420</td></tr>
<tr><th scope="row">Realistic life in Minnesota</th><td>22–30 years</td><td>40–60 years</td></tr>
<tr><th scope="row">Install time, typical home</th><td>1–3 days</td><td>3–5 days</td></tr>
<tr><th scope="row">Snow</th><td>Holds snow, melts in place</td><td>Sheds snow; needs snow guards over doors and walks</td></tr>
<tr><th scope="row">Ice dams</th><td>Relies on ice and water shield</td><td>Far less likely to back up water</td></tr>
<tr><th scope="row">Hail</th><td>Class 4 impact-rated options available</td><td>Dents cosmetically from large hail; rarely leaks</td></tr>
<tr><th scope="row">Repairs</th><td>Easy and cheap</td><td>Panel replacement; fewer roofers can do it</td></tr>
</tbody></table></div>
<p class="post_small">Prices are what we charge in 2026 with tear-off, disposal, underlayment and permit included. Price your own house in the ${home('estimate', 'instant estimate')}.</p>

<h2 id="cost">What it costs on a real house</h2>
<p>On a 2,000 sq ft two-story home with a simple gable roof (about 21 squares), architectural shingles run about ${money(estimate({}).low)}–${money(estimate({}).high)}. The same roof in standing-seam metal is about ${money(estimate({ material: 'metal' }).low)}–${money(estimate({ material: 'metal' }).high)}. Over 40 years you would likely pay for one shingle roof and most of a second, so the lifetime cost is closer than the sticker price suggests. Whether that math works for you depends mostly on how long you will own the house. ${post('roof-replacement-cost-twin-cities', 'Our full cost guide')} breaks down what goes into each number.</p>

<h2 id="snow">Snow, ice and Minnesota winters</h2>
<p>This is where metal earns its price. A metal roof sheds snow in sheets once the sun warms it, so meltwater has nowhere to pool. On houses with chronic ${post('ice-dams-minnesota', 'ice dams')} and a cathedral ceiling that can't be insulated better, metal is often the only roof that ends the problem.</p>
<p>The flip side: a roof full of snow can let go all at once. We add snow guards above every entry, deck and walkway, and over the neighbor's driveway if the house sits close.</p>

<h2 id="hail">Hail</h2>
<p>Large hail can dent metal panels. The dents are cosmetic and the roof keeps working, but some insurers write policies that exclude cosmetic damage to metal. On the shingle side, Class 4 impact-resistant shingles cost a little more and some insurers offer a premium discount for them. Ask your agent about both before you decide.</p>

<h2 id="noise">Is a metal roof loud in the rain?</h2>
<p>Not on a house. Standing seam goes over a solid plywood deck and underlayment, with an insulated attic below. Rain on a metal roof sounds about the same as rain on shingles from inside. The loud ones are on barns and pole sheds, fastened to open purlins.</p>

<h2 id="choose">How we'd choose</h2>
<ul>
<li><strong>Choose shingles</strong> if you might move within 15 years, the roof has a lot of valleys and dormers (metal gets expensive fast on a complex roof), or the budget is tight.</li>
<li><strong>Choose metal</strong> for a simple roof you plan to keep, a low-slope section that keeps leaking, a cabin-style look, or ice dams you can't fix from the attic.</li>
</ul>
<p>We installed charcoal standing seam on a 1990s two-story in ${city('woodbury', 'Woodbury')} this summer, and architectural shingles on the house next door the same month. Both owners made the right call for their plans.</p>
`,
    faqs: [
      { q: 'How long does a metal roof last in Minnesota?', a: 'A properly installed standing-seam steel roof typically lasts 40 to 60 years in Minnesota. The paint finish usually carries its own 30 to 40 year warranty.' },
      { q: 'Can you put a metal roof over shingles?', a: 'Some products allow it, but we always tear off in Minnesota. A tear-off lets us inspect the deck, install ice and water shield at the eaves and keep the roof within code layer limits.' },
      { q: 'Does a metal roof increase home value?', a: 'It can help with buyers who plan to stay, and it is a strong selling point in listings. It rarely returns its full extra cost on resale within the first few years.' },
    ],
    related: ['roof-replacement-cost-twin-cities', 'ice-dams-minnesota', 'best-time-to-replace-a-roof-in-minnesota'],
  },

  {
    slug: 'roof-replacement-cost-twin-cities',
    title: 'How much does a roof replacement cost in the Twin Cities in 2026?',
    seo: 'Twin Cities Roof Replacement Cost (2026)',
    desc: "Real 2026 roof replacement prices for Minneapolis, St. Paul and the suburbs: cost per square, worked examples by home size and what changes the price.",
    cat: 'Costs', date: '2026-02-03', updated: '2026-11-28', author: 'dave', img: 'cost',
    alt: 'Roofer in a harness fastening a new asphalt shingle with a nail gun',
    dek: 'Prices from our own quotes this year, with the math shown. Every number below includes tear-off, disposal, underlayment and the permit.',
    body: `
<p><strong>Most asphalt shingle roof replacements in the Twin Cities cost between $11,000 and $22,000 in 2026. Standing-seam metal roofs run about twice that.</strong> Roofers price by the "square", which is 100 square feet of roof surface. Our installed price is $560 to $700 per square for architectural shingles and $1,150 to $1,420 for standing-seam metal.</p>

<h2 id="examples">Worked examples by house</h2>
<p>Roof area is not the same as floor area. A roof includes overhangs, pitch and usually an attached garage. Common metro houses come to these numbers, calculated the same way as our ${home('estimate', 'instant estimate')}:</p>
<div class="post_table-wrap"><table class="post_table is-num">
<thead><tr><th scope="col">House</th><th scope="col">Squares</th><th scope="col">Asphalt</th><th scope="col">Metal</th></tr></thead>
<tbody>${costRows}</tbody></table></div>
<p class="post_small">Each example includes a typical attached two-car garage and about a 7/12 pitch. Ramblers have more roof per square foot of house: the whole floor plan sits under one roof, which is why a 1,100 sq ft rambler can cost more than a 2,000 sq ft two-story.</p>

<h2 id="factors">What moves the price</h2>
<h3>Roof shape</h3>
<p>Every valley, dormer and hip adds cutting, flashing and waste. A complex roof on a 1920s story-and-a-half in ${city('st-paul', 'St. Paul')} can cost 25% more per square than a plain gable rambler in ${city('bloomington', 'Bloomington')}.</p>
<h3>Pitch and height</h3>
<p>Steep roofs (above about 8/12) need roof jacks and more safety setup. Three-story houses need more staging and slower material handling.</p>
<h3>What's under the shingles</h3>
<p>Older Minneapolis homes often have plank sheathing with gaps too wide to nail into. Re-decking with OSB adds roughly $90 to $120 per sheet installed. We check the attic before we quote so this is priced up front, not found on day two. More on that on our ${city('minneapolis', 'Minneapolis page')}.</p>
<h3>Layers</h3>
<p>A second layer of old shingles adds labor and disposal weight. We always tear down to the deck.</p>
<h3>Extras</h3>
<ul>
<li>Low-slope membrane over a porch or addition (common on ${city('bloomington', 'Bloomington split-levels')})</li>
<li>Chimney reflashing or a new cricket</li>
<li>New gutters, skylights or additional ventilation</li>
</ul>

<h2 id="cheap-bid">Why the cheapest bid usually isn't</h2>
<p>When two quotes are $4,000 apart, line them up and look for what's missing: ice and water shield only at the edge instead of past the warm wall, four nails per shingle instead of six, reused flashing, no ridge vent, or no permit. Each saves the contractor a few hundred dollars and costs you years. See what goes into every layer in the ${home('anatomy', 'roof anatomy')} on our home page.</p>

<h2 id="financing">Paying for it</h2>
<p>Insurance pays for storm damage minus your deductible (see ${post('hail-damage-roof-insurance-claim-minnesota', 'our claims guide')}). For age-related replacements, most homeowners pay cash or finance. Our ${home('financing', 'financing options')} include 0% for 18 months or fixed terms up to 12 years. On a $14,000 roof that works out to about $167 a month over 12 years, on approved credit.</p>

<h2 id="season">Does the time of year change the price?</h2>
<p>A little. Material prices usually rise once or twice a year, and late-fall slots fill fast. Booking a spring install in winter can get you a better date, but rarely a lower price. ${post('best-time-to-replace-a-roof-in-minnesota', 'How we think about timing.')}</p>
`,
    faqs: [
      { q: 'How much does a new roof cost per square foot in Minnesota?', a: 'In 2026 we charge about $5.60 to $7.00 per square foot of roof surface for architectural asphalt shingles, and $11.50 to $14.20 for standing-seam metal, with tear-off and permit included.' },
      { q: 'How long does a roof replacement take?', a: 'Most asphalt roofs take one to three days on site. Metal roofs and large complex roofs take three to five days.' },
      { q: 'Is a roof replacement tax deductible?', a: 'Not for a primary residence, and there is no federal tax credit for a new roof in 2026. It does add to your cost basis when you sell. Insulation and air sealing done at the same time can qualify for utility rebates from Xcel Energy or CenterPoint Energy, so ask before the work starts.' },
    ],
    related: ['metal-roof-vs-asphalt-shingles-minnesota', 'signs-you-need-a-new-roof', 'roofing-permits-minneapolis-st-paul'],
  },

  {
    slug: 'signs-you-need-a-new-roof',
    title: '7 signs your roof needs replacing (and 3 that only look scary)',
    seo: '7 Signs You Need a New Roof',
    desc: "The seven signs a Twin Cities roofer looks for before recommending a new roof, three that look bad but usually aren't, and when a repair is enough.",
    cat: 'Repairs', date: '2026-04-16', updated: '2026-08-11', author: 'dave', img: 'signs',
    alt: 'Tudor house with a worn roof showing moss and curled shingles (edited photo)',
    dek: 'Half the roofs we\'re called out to need a repair, not a replacement. This is how we tell the difference.',
    body: `
<p><strong>The clearest signs you need a new roof are age (over about 22 years for architectural shingles), curling or cupped shingles, bald patches where granules are gone, and leaks in more than one place.</strong> One missing shingle or a dark streak usually means a repair, or nothing at all.</p>

<h2 id="seven">The seven signs that mean replace</h2>
<h3>1. The roof is past its age</h3>
<p>Builder-grade 3-tab shingles from the 1990s and early 2000s, common across ${city('woodbury', 'Woodbury')} and ${city('maple-grove', 'Maple Grove')}, were rated for 20 to 25 years and are at the end now. Architectural shingles last 22 to 30 years in our climate.</p>
<h3>2. Curling, cupping or clawing</h3>
<p>Edges turning up (cupping) or corners lifting (clawing) mean the shingle has dried out. The next strong wind will start taking them.</p>
<h3>3. Granules in the gutters</h3>
<p>Some granule loss is normal on a new roof. Piles of it at the bottom of the downspouts on an older roof mean the asphalt underneath is exposed to the sun.</p>
<h3>4. Bald or shiny patches</h3>
<p>Seen from the yard, they look like darker smooth spots. That's mat showing through.</p>
<h3>5. Daylight or damp in the attic</h3>
<p>Go up on a sunny afternoon with the light off. Pinholes of daylight, dark stains on the underside of the deck, or frost on the nails in January all need a closer look.</p>
<h3>6. A sagging roof line</h3>
<p>A dip along the ridge or between rafters means the deck or framing has been wet for a long time. This one should not wait.</p>
<h3>7. Leaks in more than one spot</h3>
<p>One leak at a chimney is a flashing repair. Leaks in three rooms mean the roof is failing as a system.</p>

<h2 id="scary">Three things that look scary but usually aren't</h2>
<h3>Black streaks</h3>
<p>Those dark streaks running down north-facing slopes are algae. They're cosmetic. Zinc or copper strips near the ridge keep them from coming back, and newer shingles have algae-resistant granules.</p>
<h3>A few nail pops</h3>
<p>Nails can back out as the deck moves through freeze and thaw. We reseat and seal them in a short repair visit.</p>
<h3>One missing shingle after a windstorm</h3>
<p>If the rest of the roof is sound, it's a repair. We match the color as closely as we can and seal the course above it.</p>

<h2 id="repair-or-replace">Repair or replace?</h2>
<p>Our rule of thumb: if repairs would cost more than about a quarter of a new roof, or the roof is within five years of its life, replacing is the better spend. Our ${home('services', 'fixed-price repairs')} start at $395, and we tell you on the inspection which way we'd go if it were our house. See what replacements look like in our ${home('work', 'before and after projects')}.</p>
<div class="post_note"><p class="post_note-h">Before you call anyone</p><p>Check the date of the last big hailstorm in your area. If your roof is aging and there was a storm in the past year or two, the replacement may be an insurance claim, not an out-of-pocket cost. Our ${post('hail-damage-roof-insurance-claim-minnesota', 'hail claim guide')} explains how to check.</p></div>
`,
    faqs: [
      { q: 'How long does a roof last in Minnesota?', a: 'Three-tab asphalt shingles last about 18 to 25 years here, architectural shingles 22 to 30 years, and standing-seam metal 40 to 60 years. Attic ventilation and storms shorten or extend those numbers.' },
      { q: 'Can I replace just part of my roof?', a: 'You can replace one slope or section, for example after storm damage on one side, but matching color and age is hard. If the rest of the roof is near the end of its life, it is usually better value to do it all at once.' },
    ],
    related: ['roof-replacement-cost-twin-cities', 'hail-damage-roof-insurance-claim-minnesota', 'ice-dams-minnesota'],
  },

  {
    slug: 'roofing-permits-minneapolis-st-paul',
    title: 'Do you need a permit to replace a roof in Minneapolis, St. Paul or the suburbs?',
    seo: 'Roofing Permits: Minneapolis, St. Paul, Suburbs',
    desc: "Re-roof permit rules in Minneapolis, St. Paul, Edina, Bloomington, Woodbury, Eagan, Plymouth and Maple Grove, plus historic districts and HOA approvals.",
    cat: 'Permits', date: '2026-06-22', updated: '2026-11-05', author: 'hannah', img: 'permits',
    alt: 'Quiet residential street of one-story homes under autumn trees',
    dek: 'Yes, almost everywhere in the metro. What each city asks for, and the paperwork that catches people out: historic districts and HOAs.',
    body: `
<p><strong>Yes. Minneapolis, St. Paul and every suburb we work in require a building permit to replace a roof.</strong> Your contractor should pull it, put the fee in the quote and post it on site. If a roofer suggests skipping the permit to save money, that tells you how the rest of the job will go.</p>

<h2 id="why">Why the permit matters to you</h2>
<ul>
<li>An inspector checks the job, including the ice barrier at the eaves in many cities.</li>
<li>Unpermitted work can come up when you sell, and some insurers ask for proof of permit after a claim.</li>
<li>Permits are tied to the contractor's state license. No license, no permit, which is the easiest way to spot an unlicensed roofer.</li>
</ul>

<h2 id="cities">City by city</h2>
<div class="post_cities">
<div><h3>${city('minneapolis', 'Minneapolis')}</h3><p>Re-roof permit through the city. Many older homes have plank sheathing that needs re-decking, which we price before the permit is pulled.</p></div>
<div><h3>${city('st-paul', 'St. Paul')}</h3><p>Permit through the Department of Safety and Inspections. In a heritage preservation district, color and profile changes go to the Heritage Preservation Commission first, which can add a few weeks.</p></div>
<div><h3>${city('edina', 'Edina')}</h3><p>Building permit, posted on site. The Country Club District is a local heritage district, so exterior changes can need review by the Heritage Preservation Board. We check before we order.</p></div>
<div><h3>${city('bloomington', 'Bloomington')}</h3><p>Residential re-roof permit. Low-slope sections over porches need the right membrane, not shingles, to pass.</p></div>
<div><h3>${city('woodbury', 'Woodbury')}</h3><p>City permit, plus HOA approval in most neighborhoods. Send us the HOA name and we file the color and spec sheet.</p></div>
<div><h3>${city('eagan', 'Eagan')}</h3><p>Re-roof permit; many townhome associations also require board approval and set the shingle color.</p></div>
<div><h3>${city('plymouth', 'Plymouth')}</h3><p>Building permit; HOA approval in many 1980s and 1990s developments.</p></div>
<div><h3>${city('maple-grove', 'Maple Grove')}</h3><p>Building permit; HOA approval is common, and some associations keep an approved color list.</p></div>
</div>
<p class="post_small">Rules and fees change. We confirm the current requirements with each city when we schedule your job.</p>

<h2 id="hoa">HOA approvals: the slow part</h2>
<p>Most metro HOAs want a color sample and a manufacturer spec sheet, and many meet once a month. If your association is strict, start the approval before you're in a hurry. We send the paperwork the day you sign so the approval is back before the material is ordered.</p>

<h2 id="historic">Historic districts</h2>
<p>St. Paul and Minneapolis both have locally designated historic districts where the roof's look is reviewed. Matching an existing profile usually gets approved quickly. Switching from asphalt to metal, or a big color change, takes longer and sometimes a hearing.</p>

<h2 id="who-pulls">Who pulls the permit?</h2>
<p>Your roofer should. It's tied to their license and insurance, and they're the one the inspector calls. On every Northpeak job the permit is in the quote, we pull it, and the inspector signs off before the dumpster leaves. Get your quote started with our ${home('quote', 'free estimate form')}.</p>
`,
    faqs: [
      { q: 'Can a homeowner pull their own roofing permit in Minnesota?', a: 'In many cities a homeowner can pull a permit to do the work themselves on their own home. If you hire a contractor, the licensed contractor should pull it.' },
      { q: 'How long does a re-roof permit take?', a: 'Most metro cities issue residential re-roof permits within a few business days, often the same day online. Historic district and HOA approvals take longer.' },
    ],
    related: ['roof-replacement-cost-twin-cities', 'best-time-to-replace-a-roof-in-minnesota', 'metal-roof-vs-asphalt-shingles-minnesota'],
  },

  {
    slug: 'best-time-to-replace-a-roof-in-minnesota',
    title: 'When is the best time of year to replace a roof in Minnesota?',
    seo: 'Best Time of Year to Replace a Roof in Minnesota',
    desc: "When to replace a roof in the Twin Cities: how cold affects shingles, how far ahead to book, and whether a winter install is a good idea.",
    cat: 'Planning', date: '2026-08-18', updated: '2026-11-30', author: 'dave', img: 'timing',
    alt: 'Roofer tied off with a safety rope working along the ridge of a shingle roof',
    dek: 'Short answer: late spring and early fall. Longer answer: whenever your roof needs it, with a few things done differently in the cold.',
    body: `
<p><strong>The best time to replace a roof in Minnesota is late spring through early fall, when temperatures stay above about 40°F and the shingles' sealant strips bond in the sun.</strong> You can replace a roof in winter, and sometimes you should, but it takes extra steps.</p>

<h2 id="seasons">Season by season</h2>
<h3>Spring (April to early June)</h3>
<p>Mild days, no hail backlog yet, and roofs that leaked over the winter. It's a good time if you book in February or March. Wet weeks can push dates.</p>
<h3>Summer (mid-June to August)</h3>
<p>Great for shingles. The catch is hail season: after a big storm, every crew in the metro is booked weeks out with insurance work, so a planned replacement can wait. Very hot days make shingles soft and easier to scuff, so crews start early.</p>
<h3>Fall (September to early November)</h3>
<p>Our favorite. Dry, cool, and the roof is ready before snow. It's also the busiest season, because everyone has the same idea in August. Book by mid-summer for October.</p>
<h3>Winter (late November to March)</h3>
<p>Doable on clear days. Shingles get brittle in the cold and the sealant won't activate until spring, so we hand-seal each tab with roofing cement, store bundles warm and tear off only what we can cover the same day.</p>

<h2 id="cold">How cold is too cold?</h2>
<p>Most manufacturers ask for hand-sealing below about 40°F. Below about 20°F, shingles can crack when nailed, and ice and water shield won't stick well to a cold deck. We watch the forecast for a run of days above 25°F and do winter jobs one slope at a time.</p>

<h2 id="emergency">When you shouldn't wait for spring</h2>
<ul>
<li>Active leaks in more than one spot, or a sagging deck</li>
<li>Storm damage with shingles missing (we tarp the same day and replace on the first good stretch)</li>
<li>A home sale or refinance that needs it done</li>
</ul>
<p>If you're fighting ${post('ice-dams-minnesota', 'ice dams')} this winter, use the season to plan: get the attic air-sealed and insulated, then replace the roof in spring with the ventilation fixed. ${post('attic-ventilation-minnesota', 'What that ventilation work involves.')}</p>

<h2 id="book">How far ahead to book</h2>
<p>Most of the year we're about two weeks out for installs. In a heavy hail season that can stretch to six weeks or more. Our home page shows the week we're booking now. Get on the schedule with a ${home('quote', 'free inspection')}; there's no deposit to hold a date.</p>
<div class="post_note"><p class="post_note-h">Planning tip</p><p>Materials, the permit and any HOA approval all need lead time. Start the paperwork a month before you want the crew on the roof, especially in ${city('woodbury', 'Woodbury')}, ${city('plymouth', 'Plymouth')} and ${city('maple-grove', 'Maple Grove')}, where most homes are in an HOA. Our ${post('roofing-permits-minneapolis-st-paul', 'permit guide')} lists what each city needs.</p></div>
`,
    faqs: [
      { q: 'Can you replace a roof in the winter in Minnesota?', a: 'Yes, on clear days above roughly 20 to 25°F. Shingles are hand-sealed, bundles are kept warm and each section is torn off and covered the same day. Expect a little more labor time.' },
      { q: 'How long does it take to get on a roofer\'s schedule?', a: 'Typically two to four weeks for a planned replacement. After a big hailstorm it can be six weeks or more. Inspections are usually within 48 hours.' },
    ],
    related: ['roof-replacement-cost-twin-cities', 'ice-dams-minnesota', 'roofing-permits-minneapolis-st-paul'],
  },

  {
    slug: 'attic-ventilation-minnesota',
    title: 'Attic ventilation in Minnesota: intake, exhaust and why your roof sweats in January',
    seo: 'Attic Ventilation for Minnesota Roofs',
    desc: "How attic ventilation works on a Minnesota roof, the code rule of thumb, signs your attic is under-vented (frost, mold, ice dams) and common mistakes.",
    cat: 'Winter', date: '2026-10-07', updated: '2026-11-18', author: 'dave', img: 'ventilation',
    alt: 'Gable vent on a dark asphalt shingle roof',
    dek: 'Ventilation is the half of a roof you never see. It decides how long the shingles last and whether you get ice dams.',
    body: `
<p><strong>A well-vented Minnesota attic pulls cold, dry air in at the soffits and lets it out at the ridge, so the roof deck stays close to the outside temperature.</strong> That stops ice dams in winter, dries out moisture from the house, and keeps shingles from cooking in summer.</p>

<h2 id="how">How it works</h2>
<p>Warm air rises. Vents low on the roof (intake, at the soffits) let outside air in. Vents high on the roof (exhaust, usually a continuous ridge vent) let it out. The air moving through takes heat and moisture with it.</p>
<p>The building code rule of thumb is 1 square foot of net free vent area for every 150 square feet of attic floor, or 1 per 300 when there's a vapor retarder and the vents are balanced between high and low. In practice, we aim for at least as much intake as exhaust.</p>

<h2 id="signs">Signs your attic is under-vented</h2>
<ul>
<li>Frost on the underside of the roof deck or on nail tips in January, which "rains" into the insulation when it warms up</li>
<li>Black staining or mold on the sheathing, usually on the north side</li>
<li>${post('ice-dams-minnesota', 'Ice dams')} along the eaves every winter</li>
<li>Shingles blistering or wearing out early, especially on south slopes</li>
<li>An upstairs that won't cool in summer</li>
</ul>

<h2 id="mistakes">Mistakes we see on almost every street</h2>
<h3>Insulation blocking the soffits</h3>
<p>Blown insulation slides into the eaves and buries the intake. Foam or cardboard baffles in each rafter bay keep a channel open.</p>
<h3>Mixing exhaust types</h3>
<p>A ridge vent plus gable vents, or plus a powered fan, short-circuits: the ridge pulls air in from the gable instead of from the soffits, and the lower attic stays stagnant. Pick one exhaust type.</p>
<h3>Bath fans venting into the attic</h3>
<p>A bathroom fan that dumps into the attic is putting gallons of water a week onto the cold deck. They must vent outside through a roof or wall cap. We check on every tear-off.</p>
<h3>Venting without air sealing</h3>
<p>More vents won't fix an attic that's full of warm air leaking up from the house. Seal the attic floor first, then vent.</p>

<h2 id="reroof">What we do on a re-roof</h2>
<p>On most tear-offs we cut in continuous ridge vent, add or open soffit intake, close off old box vents, and re-route any bath fans that end in the attic. It's in the quote, line by line, and you can see the ridge vent in the ${home('anatomy', 'roof anatomy')}. On older homes in ${city('minneapolis', 'Minneapolis')} and ${city('st-paul', 'St. Paul')} with little soffit overhang, we use low-profile intake vents at the roof edge.</p>
<div class="post_note"><p class="post_note-h">Why it matters for your warranty</p><p>Shingle manufacturers can deny warranty claims on roofs that aren't ventilated to their spec. Ours is written into every Northpeak job, which is part of why we can offer a 25-year workmanship warranty.</p></div>
`,
    faqs: [
      { q: 'How much attic ventilation do I need?', a: 'The code rule of thumb is 1 square foot of net free vent area per 150 square feet of attic floor, or 1 per 300 with a vapor retarder and balanced vents. Split it roughly evenly between soffit intake and ridge exhaust.' },
      { q: 'Should I close my attic vents in winter?', a: 'No. Winter is when ventilation matters most in Minnesota. Closing vents traps moist air, which frosts on the roof deck and causes ice dams.' },
    ],
    related: ['ice-dams-minnesota', 'signs-you-need-a-new-roof', 'best-time-to-replace-a-roof-in-minnesota'],
  },
];

export const CATEGORIES = [...new Set(POSTS.map((p) => p.cat))];
