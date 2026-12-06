// Extra local content for the city pages (CMS fields on "Service areas"): housing stock, the permit
// in plain words, three more reviews, five city-specific FAQs and two more recent jobs.
// Written per city on purpose: no sentence is a template shared across cities.
import { stars } from './svg/icons.mjs';

export const CITY_EXTRA = {
  minneapolis: {
    houses: [
      ['1910s–20s bungalows', 'Kingfield, Nokomis', 'Plank sheathing with gaps between the boards, so new nails miss wood and pop up a winter later.', 'We re-deck with 7/16″ OSB where the gaps run wider than code allows, and the per-sheet price is in the quote.'],
      ['Foursquares', 'Linden Hills', 'Tall, steep hip roofs with the original chimney flashing, often patched with tar more than once.', 'Roof anchors at the ridge for the crew, then new step and counter-flashing cut into the mortar joints.'],
      ['Story-and-a-halfs', 'Northeast', 'Knee-wall attics with almost no room for insulation, so the lower slope melts and refreezes at the eave.', 'Ice & water shield carried up past the knee wall, vent baffles where they fit, and a straight talk about air sealing.'],
    ],
    permit: ['Minneapolis treats a re-roof as permitted work. We apply under our contractor license, and the permit card goes in a front window for the length of the job.', 'The inspector may want to see the ice barrier before shingles cover it, or may only check the finished roof. We book whichever visit they ask for.', 'If your block sits in a locally designated historic district, switching roofing materials can need heritage review first. We check your address before we quote, not after.'],
    reviews: [
      ['Ben & Ola T.', 'Nokomis', 'Our bungalow had three layers of shingles and the original boards underneath. They showed us the gaps on tear-off day, replaced exactly the sheets they said they would, and the roof was closed up before dinner.'],
      ['Sharon K.', 'Northeast', 'Ice dams every February for eleven years. Dave spent twenty minutes in our tiny attic before he said a word about shingles. Last winter was the first one with clean eaves.'],
      ['Hector V.', 'Kingfield', 'Tight lot, alley garage, neighbors close on both sides. They put plywood over the neighbor\'s flower bed without being asked and swept the alley twice.'],
    ],
    faqs: [
      ['My Minneapolis house has board sheathing. Does it all have to come off?', 'Rarely. Plank sheathing is fine to roof over as long as the gaps are tight and the boards are sound. Where gaps are too wide, we lay 7/16″ OSB over or in place of those boards. You see photos and the sheet count before anything is added to the bill.'],
      ['Can you work from the alley on a tight city lot?', 'Usually. We park the dumpster on the driveway or, with a city right-of-way permit, on the street, and we load from whichever side does less damage to your yard. Your neighbors get a note the week before.'],
      ['Our house is from 1915. Will a new roof look out of place?', 'It shouldn\'t. Architectural shingles in a weathered gray or brown read as period-appropriate on bungalows and foursquares, and we keep original details like exposed rafter tails and decorative brackets.'],
      ['What about the old chimney nobody uses?', 'If it\'s sound, we re-flash it properly. If it\'s crumbling and unused, removing it below the roof line and decking over the hole is often cheaper than rebuilding it. We\'ll price both.'],
      ['How far are you from south Minneapolis?', 'About twenty minutes from our Roseville yard to Linden Hills or Nokomis, which is why we can usually look at a roof within 48 hours.'],
    ],
    projects: [
      { where: 'Kingfield', what: 'Bungalow, three layers off, partial re-deck', days: 2, year: 2026 },
      { where: 'Northeast', what: 'Story-and-a-half, ice & water past the knee wall', days: 2, year: 2025 },
    ],
  },
  'st-paul': {
    houses: [
      ['Victorians', 'Merriam Park, Como', 'Many roof planes, round sections and decorative trim, each one a place for water to find its way in.', 'Flashing bent by hand on site, and curved sections done in small shingles or metal so nothing is forced flat.'],
      ['Tudors', 'Mac-Groveland, Highland Park', 'Steep gables meeting in deep valleys, plus a tall brick chimney that has usually leaked for years.', 'Closed-cut valleys over a full ice & water lining, and counter-flashing ground into the brick, not glued on.'],
      ['Story-and-a-halfs with shed dormers', 'Highland Park, Como', 'Dormer side walls where siding meets roof, often missing step flashing entirely.', 'New step flashing behind the siding and a kick-out at the bottom so water lands in the gutter, not the wall.'],
    ],
    permit: ['St. Paul permits come from the Department of Safety and Inspections, and we pull them under our license.', 'Inside a heritage preservation district, the city\'s preservation staff or commission may review a change in roofing material or color. Matching what\'s there is usually simpler than changing it.', 'We look up your address on the district maps before quoting, and if review is needed we send in the paperwork with sample photos and wait for approval before ordering.'],
    reviews: [
      ['Marguerite D.', 'Merriam Park', 'Our Victorian has a little round tower that two roofers refused to quote. Northpeak did it in small shingles by hand and it looks like it came with the house.'],
      ['Owen & Lise P.', 'Como', 'The dormer leak turned out to be missing flashing behind the siding, not the shingles at all. They fixed it right and only charged for that.'],
      ['Ruth A.', 'Mac-Groveland', 'Hannah handled the heritage paperwork, which I had been dreading for a year. Approval came through in a few weeks and the crew started the Monday after.'],
    ],
    faqs: [
      ['Is my St. Paul house in a heritage preservation district?', 'Several neighborhoods have locally designated districts, and the city publishes the maps. We check your address before we quote. If you\'re inside one, plan a few extra weeks for review.'],
      ['Can you match the look of an old Tudor roof?', 'Closely. Darker, more textured architectural shingles suit Tudors, and we keep the steep gable rakes tight and clean. On a heritage review we bring physical samples to match what the staff expect to see.'],
      ['Our chimney has leaked through three roofers. What do you do differently?', 'We remove the old tar and patching, install step flashing woven into each course, then cut a groove into the mortar and set counter-flashing into it. It is slower, and it\'s the only version that lasts.'],
      ['Do you work on houses with slate or tile?', 'We repair small areas of slate and re-flash around it. Full slate restoration is specialist work, and we\'ll refer you to someone who does it every day.'],
      ['How quickly can you get to St. Paul after a storm?', 'Our yard is on Snelling in Roseville, about twelve minutes from Como and Mac-Groveland, so St. Paul is often the first stop on the storm line.'],
    ],
    projects: [
      { where: 'Merriam Park', what: 'Victorian, round tower in hand-cut shingles', days: 4, year: 2026 },
      { where: 'Highland Park', what: 'Chimney re-flash and closed-cut valleys', days: 1, year: 2026 },
    ],
  },
  edina: {
    houses: [
      ['1950s ramblers', 'Morningside', 'Long hip eaves over a shallow attic, which is exactly where ice dams start each January.', 'Ice & water shield 24″ past the warm wall, vent baffles at every rafter bay, and a ridge vent sized to the soffits.'],
      ['Period homes in a heritage district', 'Country Club', 'Original character that the neighborhood protects, including roof color and profile.', 'Samples on site, a review submittal we prepare, and nothing ordered until the city signs off.'],
      ['1990s two-story homes', 'Highlands, Parkwood Knolls', 'Big, cut-up roofs with forty-plus squares, several valleys and builder-grade vents.', 'Two crews to finish in four days, closed-cut valleys and every vent and boot replaced.'],
    ],
    permit: ['Edina issues a building permit for a re-roof, and we post it at the house for the length of the job.', 'The Country Club District is a protected heritage area, so changing the look of a roof there goes through Edina\'s heritage preservation process before work starts. We prepare that submittal with you.', 'Outside the district, the main local wrinkle is ice: the code minimum for ice barrier at the eaves is less than we install, and the inspector will see the difference.'],
    reviews: [
      ['Greta H.', 'Morningside', 'Every winter we had a wall of icicles over the front door. They added baffles and ran the ice & water much higher. This year, nothing.'],
      ['Doug & Pam R.', 'Parkwood Knolls', 'A 48-square roof done in four days by two crews who seemed to actually like each other. The yard was cleaner when they left.'],
      ['Caroline M.', 'Country Club', 'They knew the heritage process better than I did and never once suggested we cut a corner to save time.'],
    ],
    faqs: [
      ['Why do Edina ramblers get so many ice dams?', 'Long hip eaves stick out past a shallow attic with little room for insulation over the outside walls. Heat escapes there, melts the snow above, and the water refreezes at the cold edge.'],
      ['Do I need approval to re-roof in the Country Club District?', 'A change in the roof\'s appearance goes through the city\'s heritage preservation process first. Replacing like with like is usually simpler. We confirm which applies to your house before quoting.'],
      ['Is metal roofing allowed in Edina?', 'Outside the heritage district, yes, and it handles ice well. Inside it, a metal roof would need review and may not suit the period of the house.'],
      ['Can you replace gutters at the same time?', 'Yes. Most ramblers we roof in Morningside get 6″ seamless gutters the same week, with downspouts moved away from walkout patios.'],
      ['How long is the drive from your yard?', 'About 28 minutes from Roseville to Morningside, so we plan Edina inspections in morning or afternoon blocks.'],
    ],
    projects: [
      { where: 'Country Club', what: 'Heritage review, like-for-like profile and color', days: 3, year: 2026 },
      { where: 'Parkwood Knolls', what: '1990s two-story, 48 squares, two crews', days: 4, year: 2025 },
    ],
  },
  bloomington: {
    houses: [
      ['1960s split-levels', 'Normandale, Smith Park', 'A low-slope roof over the porch or an addition, often shingled anyway, and leaking at the step down.', 'A membrane where the pitch is under 2:12, tied into the shingled roof with metal and ice & water.'],
      ['1950s ramblers', 'Penn-American', 'Original 1× boards under two layers of shingles, and soffits painted shut decades ago.', 'Both layers off, boards checked one by one, and soffit vents opened up so the new ridge vent can breathe.'],
      ['Walkouts', 'Hyland', 'A tall back wall that drops two full stories to the yard, which makes access the hard part.', 'Extra anchor points and roof brackets on the steep side, and staging so nobody works off a long ladder.'],
    ],
    permit: ['Bloomington wants a permit for a re-roof, and the low-slope section over a porch or addition is part of the same job.', 'We write the membrane into the application so the inspector expects to see something other than shingles on that part of the roof.', 'Most of Bloomington has no HOA, so once the permit is issued we can usually start within the week we promised.', 'If the porch or addition was built without a permit years ago, tell us early. It rarely stops a re-roof, but it is better found by us at the kitchen table than by an inspector on the ladder.'],
    reviews: [
      ['Tim W.', 'Smith Park', 'The porch roof had been shingled at the wrong pitch for twenty years. They explained why, put down a membrane, and the drip at our front step stopped.'],
      ['Joyce L.', 'Penn-American', 'Two layers off, a few bad boards replaced at the price they quoted, and they opened up soffit vents that had been painted shut since the sixties.'],
      ['Andre F.', 'Hyland', 'Our back wall is two stories to the ground. Seeing the crew clipped in the whole time made me trust everything else they said.'],
    ],
    faqs: [
      ['Why can\'t the porch roof on my split-level just get shingles?', 'Shingles shed water by overlapping, and below about a 2:12 pitch water moves too slowly and backs up under them. A membrane is one continuous sheet, so it doesn\'t depend on slope.'],
      ['Which membrane do you use on low-slope sections?', 'Usually EPDM or a modified bitumen cap sheet, depending on the pitch, how much sun it gets and what it ties into.'],
      ['We have two layers of shingles. Can the new roof go over them?', 'No. Two layers is the most a roof can carry here, and we tear off to the deck anyway so we can see the boards and install ice & water shield on bare wood.'],
      ['Our soffit vents are painted shut. Does that matter?', 'Yes. A ridge vent with no intake can pull conditioned air out of the house instead of moving attic air. We open the soffits or add intake vents as part of the job.'],
      ['How soon can you look at a roof in Bloomington?', 'Usually within 48 hours; Normandale is about 24 minutes from our yard on a normal morning.'],
    ],
    projects: [
      { where: 'Smith Park', what: 'Split-level, EPDM porch roof tied into shingles', days: 2, year: 2026 },
      { where: 'Penn-American', what: 'Two layers off, soffit intake restored', days: 2, year: 2025 },
    ],
  },
  woodbury: {
    houses: [
      ['1990s two-story homes', 'Wedgewood, Eagle Valley', 'The builder\'s original 3-tab shingles, now curling and dropping granules into the gutters.', 'Architectural shingles rated for 130 mph wind, with every vent and pipe boot replaced, not reused.'],
      ['Larger homes with steep front gables', 'Prestwick', 'Tall street-facing gables and porch roofs that owners want to stand out.', 'Standing-seam metal accents over porches and bays, matched to the main roof\'s color.'],
      ['Homes with vaulted great rooms', 'Evergreen', 'A thin vent channel over cathedral ceilings, so ice dams show up there first.', 'We confirm the channel is open from soffit to ridge and run ice & water higher over the vaulted rooms.'],
    ],
    permit: ['Woodbury needs a permit, and most neighborhoods here also have an HOA that approves color and style first.', 'The HOA letter is usually the slow part. Send us the association\'s name and we file the request with the spec sheet and a photo of the sample.', 'Once the letter is in hand, the city permit is quick, and we schedule the crew from that date.', 'Some associations also limit work hours or dumpster placement. We read the rules before the first day so a crew never shows up at 7 when the neighborhood says 8.'],
    reviews: [
      ['Jenna & Rob K.', 'Eagle Valley', 'Original builder shingles were falling apart. They took care of the HOA form, showed up on the day they said, and finished in two.'],
      ['Victor S.', 'Prestwick', 'We did charcoal shingles with standing-seam over the porch. It looks custom, and the HOA approved it on the first try because they sent a proper spec sheet.'],
      ['Nina B.', 'Evergreen', 'They figured out why only the vaulted side of the house got ice dams. The fix was in the attic as much as on the roof.'],
    ],
    faqs: [
      ['Our Woodbury home still has the original shingles. Is it time?', 'If it was built in the 1990s or early 2000s with 3-tab shingles, probably. Curling tabs, bare spots and granules in the gutter are the signs. We\'ll give you a straight answer and photos, even if it\'s "two more winters".'],
      ['How long does HOA approval take in Woodbury?', 'Anywhere from a few days to a few weeks, depending on when the committee meets. Starting the request the day you sign keeps it off the critical path.'],
      ['Can we mix metal and shingles?', 'Yes. A standing-seam porch or bay with a shingled main roof is common here, as long as the HOA guidelines allow it. We submit both on one request.'],
      ['Why do we only get ice dams over the great room?', 'Vaulted ceilings leave only a thin air channel between the drywall and the roof deck. If insulation blocks it, that part of the roof runs warm. We check the channel and raise the ice barrier there.'],
      ['How far is Woodbury from your crew yard?', 'About 22 minutes from Roseville by 694, close enough that a crew is never more than half an hour away.'],
    ],
    projects: [
      { where: 'Prestwick', what: 'Shingle roof with standing-seam porch accent', days: 3, year: 2026 },
      { where: 'Evergreen', what: 'Vaulted-ceiling vent channels opened, roof replaced', days: 2, year: 2025 },
    ],
  },
  'maple-grove': {
    houses: [
      ['2000s two-story homes', 'Rush Creek, Fish Lake', 'Squarely in the north-metro hail path, with storms most summers somewhere in the city.', 'Impact-rated architectural shingles as an option, which some insurers recognize with a discount.'],
      ['Townhome associations', 'Weaver Lake', 'Several buildings on one master policy, a board that approves the contractor and residents who stay home during the work.', 'A schedule by building, notices on every door and one point of contact for the board.'],
      ['Newer homes with 3-car garages', 'Arbor Lakes', 'Wide garage roofs that meet the house in long valleys, which fill with drifting snow.', 'Valleys lined edge to edge with ice & water, closed-cut and swept clean of debris.'],
    ],
    permit: ['Maple Grove permits are straightforward for a like-for-like re-roof.', 'After a big hailstorm, though, half the city applies in the same few weeks, so we file the day you sign to hold your place.', 'In a townhome association, the master policy and the board usually decide who does the roof, so check with them before you call any contractor.', 'For single-family homes, the inspector mostly wants to see that the roof matches the application: the shingle named, the underlayment listed and the ice barrier where the code puts it, which on our jobs is well past the minimum.'],
    reviews: [
      ['Kelsey D.', 'Fish Lake', 'After the July storm our street was full of trucks with out-of-state plates. Northpeak was local, didn\'t pressure us, and the claim went through clean.'],
      ['Arun P.', 'Arbor Lakes', 'The valley between the garage and the house leaked every spring. They rebuilt it properly and showed us photos of the old lining, which was barely there.'],
      ['Weaver Lake board member', 'Weaver Lake', 'Six buildings, one schedule, a notice on every door. Residents had one person to call, and he picked up.'],
    ],
    faqs: [
      ['Are impact-rated shingles worth it in Maple Grove?', 'Often, given how many storms cross the north metro. They cost more up front, and some insurers offer a premium discount for them. Ask your agent before you choose; we\'ll price both.'],
      ['Our association wants three bids. Will you bid a townhome project?', 'Yes. We walk every building, give the board one proposal with a per-building schedule, and name a single point of contact for residents.'],
      ['How do we spot a storm chaser after hail?', 'Out-of-state plates, pressure to sign on the porch, an offer to "cover" the deductible and no local address. Minnesota law bars that deductible offer.'],
      ['Why does the garage valley leak?', 'Long valleys carry a lot of water and fill with drifting snow. If the lining is thin or the shingles were woven loosely, water backs up under them. A full ice & water lining fixes it.'],
      ['How far is Maple Grove from your yard?', 'About 26 minutes to Rush Creek, so we schedule post-storm inspections there in blocks to see more houses in a day.'],
    ],
    projects: [
      { where: 'Arbor Lakes', what: 'Garage-to-house valley rebuilt, full re-roof', days: 2, year: 2026 },
      { where: 'Fish Lake', what: 'Hail claim, roof plus gutters and downspouts', days: 3, year: 2025 },
    ],
  },
  eagan: {
    houses: [
      ['1980s ranches', 'Thomas Lake', 'Low 4/12 pitches where melting snow runs slowly and backs up behind ice at the edge.', 'Ice & water shield over more of the low slope, and intake and exhaust balanced so the deck stays cold.'],
      ['Walkouts', 'Cedar Grove', 'A full extra story at the back and downspouts emptying right beside the walkout door.', 'Downspouts rerouted away from the lower level, with roof brackets and extra anchors on the tall side.'],
      ['Split-entries', 'Lexington-Diffley, Blackhawk', 'Bathroom fans that vent into the attic instead of outside, which frosts the underside of the deck.', 'Fans ducted through the roof with proper vent caps, so moisture leaves the house instead of soaking the sheathing.'],
    ],
    permit: ['Eagan\'s permit covers the roof, and if we add attic vents or change the soffit intake, we list that on the same application.', 'Ventilation is part of the code the inspector works from, so balancing intake and exhaust isn\'t optional on our jobs.', 'It also happens to be what cures most Eagan ice dams.', 'On walkouts, we also note any downspout or gutter changes on the plan, because moving water away from a lower-level door is part of the same visit, and the inspector sees the whole picture at once.'],
    reviews: [
      ['Gary & Lynn M.', 'Blackhawk', 'Frost on the attic nails every winter. It was the bathroom fans dumping into the attic. They vented them out through the roof and the problem was gone.'],
      ['Priscilla J.', 'Cedar Grove', 'They moved the downspouts away from our walkout door, which nobody else had thought of. The patio stays dry now.'],
      ['Dennis H.', 'Lexington-Diffley', 'Honest about our roof having a few years left. When it was time, they were who we called.'],
    ],
    faqs: [
      ['Why do low-pitch ranches in Eagan get ice dams?', 'On a 4/12 roof, meltwater moves slowly. If the attic is warm, snow melts high up and refreezes at the cold eave, and the water behind it finds the seams.'],
      ['We see frost on the attic nails. Is the roof leaking?', 'Usually not. That\'s moisture from the house condensing on cold nails, often from bath fans or gaps in the ceiling. We find the source before blaming the shingles.'],
      ['Should our bath fans vent through the roof?', 'They should vent outside, through the roof or a wall, never into the attic. We install a proper roof cap and insulated duct while the roof is open.'],
      ['Can you fix the water at our walkout door?', 'Often it\'s the downspouts. We reroute them away from the lower level and add extensions so roof water ends up in the yard, not at the door.'],
      ['How far are you from Eagan?', 'About 20 minutes down 35E from our Roseville yard, so a free inspection is usually within 48 hours.'],
    ],
    projects: [
      { where: 'Blackhawk', what: 'Split-entry, bath fans vented through the roof', days: 2, year: 2026 },
      { where: 'Lexington-Diffley', what: 'Ranch, full ice & water on a low pitch', days: 2, year: 2025 },
    ],
  },
  plymouth: {
    houses: [
      ['1990s homes with turrets', 'Parkers Lake', 'Conical or octagonal turret roofs that standard shingles don\'t bend around cleanly.', 'Hand-cut shingle courses tapered to the peak, or a standing-seam metal cap on the turret alone.'],
      ['Big 2000s two-story homes', 'Mission Hills', 'Fifty-plus squares and as many as nine valleys, and the valleys are where leaks start.', 'Closed-cut valleys over a full ice & water lining, and two crews so the roof is never open more than a day per side.'],
      ['Lake lots under mature trees', 'Bass Lake, Kreatz Lake', 'Needles and leaves packing the valleys and gutters, and moss on the shaded north slopes.', 'Gutter guards where the trees make them worth it, and zinc strips near the ridge on shaded slopes.'],
    ],
    permit: ['Plymouth issues the re-roof permit, and many of its larger subdivisions also have HOA design guidelines for color and material.', 'On roofs with many valleys, the inspector may ask to see the valley lining before shingles cover it, so we time the crew around that visit.', 'We send the HOA request and the city application in the same week to keep the start date honest.', 'Turrets and steep accent roofs sometimes need a different material from the main roof. We put both on one approval request, with photos of each, so the committee never has to guess what the house will look like.'],
    reviews: [
      ['Stephanie G.', 'Kreatz Lake', 'The north side of our roof was green with moss. They replaced it, added zinc strips and guards under the oaks, and explained what each was for.'],
      ['Martin & Ellen W.', 'Parkers Lake', 'Our turret was the part every bid skipped over. Northpeak priced it separately and the shingles taper to the top perfectly.'],
      ['Rob C.', 'Mission Hills', 'Nine valleys, two crews, four days. I watched the valley lining go in before the shingles, which nobody had ever shown me before.'],
    ],
    faqs: [
      ['Can a turret be shingled, or does it need metal?', 'Both work. Shingles can be cut and tapered by hand to follow the curve; a standing-seam cap on the turret alone is faster and makes it a feature. We price both.'],
      ['Why do big Plymouth roofs leak in the valleys?', 'Valleys carry the water from two slopes at once and fill with snow and needles. A thin lining or a loose weave lets water back up. We line every valley fully with ice & water shield.'],
      ['Do zinc strips really stop moss?', 'They slow it down. Rain washes a little zinc down the slope, which moss doesn\'t like. On deeply shaded north slopes, trimming branches helps as much.'],
      ['Are gutter guards worth it under oaks and pines?', 'Under mature trees, usually yes. They save a couple of ladder trips a year and keep downspouts from clogging in a fall rain.'],
      ['How far is Plymouth from your crew yard?', 'About 30 minutes from Roseville, the farthest of our eight cities, and still inside our 48-hour inspection promise.'],
    ],
    projects: [
      { where: 'Kreatz Lake', what: 'Mossy north slope, zinc strips and gutter guards', days: 3, year: 2026 },
      { where: 'Mission Hills', what: '2000s two-story, 54 squares, closed-cut valleys', days: 4, year: 2025 },
    ],
  },
};

export const cityProjects = (c) => [...c.projects, ...(CITY_EXTRA[c.slug]?.projects || [])];

// "Houses we roof in <city>" + "The <city> permit, in plain words"
export function cityHousesSection(c) {
  const x = CITY_EXTRA[c.slug];
  if (!x) return '';
  return `<section class="section_city-houses" aria-labelledby="houses-h">
  <div class="padding-global"><div class="container-large">
    <h2 class="heading-style-h3" id="houses-h">Houses we roof in ${c.name}</h2>
    <ul class="city_houses" role="list">${x.houses.map(([type, where, problem, fix]) => `<li class="city_house"><p class="city_house-where">${where}</p><h3 class="city_house-h">${type}</h3><p class="city_house-p"><span class="city_house-k">What we find</span>${problem}</p><p class="city_house-p"><span class="city_house-k">What we do</span>${fix}</p></li>`).join('')}</ul>
    <div class="city_permit">
      <h2 class="heading-style-h4" id="permit-h">The ${c.name} permit, in plain words</h2>
      <div class="city_permit-body">${x.permit.map((p) => `<p>${p}</p>`).join('')}<p class="city_permit-fee">The permit fee is in your quote, and we pull it, not you.</p></div>
    </div>
  </div></div>
</section>`;
}

// Reviews (the original one, featured, plus three more) and five local FAQs.
export function cityLocalSection(c) {
  const x = CITY_EXTRA[c.slug];
  const more = x ? x.reviews : [];
  const faqs = x ? x.faqs : [];
  return `<section class="section_city-local" aria-labelledby="local-h">
  <div class="padding-global"><div class="container-large city_local">
    <div class="city_reviews">
      <figure class="city_review">
        <div class="review-card_stars" role="img" aria-label="5 out of 5 stars">${stars(5)}</div>
        <blockquote><p>${c.review.text}</p></blockquote>
        <figcaption><strong>${c.review.name}</strong> · ${c.review.hood}, ${c.name} · ${c.review.weeksAgo === 1 ? '1 week ago' : c.review.weeksAgo + ' weeks ago'} on Google</figcaption>
      </figure>
      <ul class="city_more-reviews" role="list">${more.map(([n, hood, t]) => `<li><div class="review-card_stars" role="img" aria-label="5 out of 5 stars">${stars(5)}</div><p>${t}</p><p class="city_more-by"><strong>${n}</strong> · ${hood}</p></li>`).join('')}</ul>
    </div>
    <div class="city_faq">
      <h2 class="heading-style-h4" id="local-h">${c.name} questions</h2>
      ${faqs.map(([q, a]) => `<details class="faq_item"><summary class="faq_q"><span>${q}</span><span class="faq_icon" aria-hidden="true"></span></summary><div class="faq_a"><p>${a}</p></div></details>`).join('\n      ')}
    </div>
  </div></div>
</section>`;
}

export const cityFaqLd = (c) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: (CITY_EXTRA[c.slug]?.faqs || []).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
