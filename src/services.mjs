// Service pages (CMS collection: Services). One page per service under /services/.
// Copy only; markup lives in scripts/gen-services.mjs. Reviews here are text-only, same invented set as the home page.

export const SERVICE_PAGES = [
  { slug: 'roof-replacement', name: 'Roof replacement', icon: 'replace', intent: 'replace', nav: 'Tear-off to ridge vent, most homes in 1–3 days' },
  { slug: 'storm-hail-damage', name: 'Storm & hail damage', icon: 'hail', intent: 'storm', nav: 'Free 48-hour inspection, we meet your adjuster' },
  { slug: 'roof-repair', name: 'Roof repairs', icon: 'leak', intent: 'leak', nav: 'Fixed-price leaks, flashing and vents' },
  { slug: 'gutters', name: 'Seamless gutters', icon: 'gutter', intent: 'unsure', nav: '6" seamless aluminum, sized for spring melt' },
  { slug: 'siding', name: 'Siding', icon: 'siding', intent: 'unsure', nav: 'Fiber cement and engineered wood, flashed right' },
  { slug: 'commercial-flat-roofs', name: 'Commercial flat roofs', icon: 'flat', intent: 'unsure', nav: 'TPO and EPDM for small buildings' },
];

// Home SERVICES slugs -> service page slugs (footer links, home cards).
export const SERVICE_HREF = { 'roof-replacement': 'roof-replacement', 'storm-damage': 'storm-hail-damage', repairs: 'roof-repair', gutters: 'gutters', siding: 'siding', commercial: 'commercial-flat-roofs' };

export const JOB_FILES = [
  { photo: 'job-minneapolis', city: 'minneapolis', where: 'Linden Hills, Minneapolis', what: '1920s story-and-a-half bungalow', mat: 'Architectural asphalt, weathered wood', days: 3, scope: 'Three layers off · plank sheathing re-decked in 7/16″ OSB · ice & water past the knee wall · dormers re-flashed', alt: 'Story-and-a-half bungalow with a new weathered-wood shingle roof, seen from a drone' },
  { photo: 'job-eagan', city: 'eagan', where: 'Thomas Lake, Eagan', what: 'Low-pitch brick ranch', mat: 'Architectural asphalt, charcoal', days: 2, scope: 'Tear-off to deck · full ice & water on the low pitch · ridge vent cut in · soffit intake reopened', alt: 'Brick ranch mid tear-off, half the roof in grey underlayment, the Northpeak truck and dump trailer in the driveway' },
  { photo: 'job-plymouth', city: 'plymouth', where: 'Parkers Lake, Plymouth', what: 'Two-story, 52 squares, 9 valleys', mat: 'Architectural asphalt, charcoal', days: 4, scope: 'Two crews · tear-off to deck · closed-cut valleys over ice & water · step flashing at every wall', alt: 'Two-story with stacked gables mid tear-off, two roofers on the roof and the Northpeak truck in the driveway' },
];

export const PAGES = {
  'roof-replacement': {
    title: 'Roof Replacement, Twin Cities MN | Northpeak Roofing',
    desc: 'Full roof replacement in Minneapolis, St. Paul and the suburbs: tear-off, deck repair, ice & water shield, shingles or metal. Written quote in 24 hours.',
    h1: 'Roof replacement in the Twin Cities.',
    lede: 'Tear-off to ridge vent, usually in one to three days. Dave climbs the roof and goes into the attic before he prices it, and the quote names every layer, so you can hold any other bid up against it.',
    photo: ['svc-replacement', 'svc-repair'], photoAlt: 'Roofer in a hard hat and fall-protection harness on a steep roof',
    quote: [
      ['Tear-off to the deck', 'Every old layer off, hauled away the same day. We never roof over.'],
      ['Deck repair, priced per sheet', 'Soft or rotted 7/16″ OSB replaced. The per-sheet price is written in before you sign.'],
      ['Drip edge, eaves and rakes', 'Under the ice & water shield at the eaves, over the underlayment at the rakes.'],
      ['Ice & water shield', '24″ past the warm wall line, and through every valley, not the bare minimum at the edge.'],
      ['Synthetic underlayment', 'Over the rest of the deck, lapped like shingles.'],
      ['Starter strip, eaves and rakes', 'A sealed first course so wind can\'t get under row one.'],
      ['Architectural shingles or metal', 'Six nails per shingle. The exact product and color are named in the quote.'],
      ['New flashing and pipe boots', 'Step, counter and chimney flashing replaced, not bent back and reused.'],
      ['Balanced ventilation', 'Ridge vent sized to your soffit intake. We open blocked soffits while we\'re there.'],
      ['Permit, inspection, clean-up', 'Pulled by us, fee in the quote, magnet sweep twice, 25-year warranty in writing.'],
    ],
    days: [
      ['Day 0', 'The visit', 'Dave measures, goes in the attic and photographs every slope. Written quote within 24 hours. Once you sign, we order material, pull the permit and file any HOA paperwork.'],
      ['Day 1', 'Tear-off and dry-in', 'Tarps and plywood over your landscaping by 7:30. One slope at a time comes off, the deck gets fixed, and everything open is dried in before the crew leaves.'],
      ['Day 2', 'Shingles and flashing', 'Starter, shingles, flashing, pipe boots and vents. The project lead texts you photos at the start and end of the day.'],
      ['Day 3', 'Ridge, clean-up, walk-through', 'Ridge vent and caps, gutters cleared, two magnet sweeps. We walk the yard with you and book the city\'s final inspection.'],
      ['After', 'Paperwork', 'Your 25-year workmanship warranty, the material registration and the photo set arrive by email within a week.'],
    ],
    reviews: ['Karen M.', 'Anne-Marie K.', 'Tom & Priya S.'],
    faqs: [
      ['How long does a roof replacement take?', 'One to three days for most Twin Cities houses. Big or cut-up roofs with many valleys take four or five. Nothing is left open overnight: whatever we tear off on a given day is dried in before we leave.'],
      ['Can you put new shingles over the old ones?', 'Minnesota code allows a second layer in some cases, but we don\'t do it. You can\'t see or fix the deck, ice & water shield can\'t go on bare wood, and most shingle warranties are weaker over an old layer.'],
      ['What if you find rotten decking?', 'You\'ll know the number before it happens. The quote lists a per-sheet price for 7/16″ OSB. On tear-off day we photograph any soft sheets, text them to you and replace only those.'],
      ['Which shingles and metal do you install?', 'Laminated architectural shingles rated for 130 mph wind, impact-rated lines where hail is the worry, and standing-seam steel or aluminum. The exact product and color are named in your quote, not "or equal".'],
      ['Do I need to be home?', 'No. We need the driveway clear, an outdoor outlet and the garage door closed. Pets inside. Your project lead texts you at the start and end of each day.'],
    ],
    related: ['roof-replacement-cost-twin-cities', 'signs-you-need-a-new-roof', 'metal-roof-vs-asphalt-shingles-minnesota'],
  },
  'storm-hail-damage': {
    title: 'Hail & Storm Damage Roof Repair, Twin Cities | Northpeak',
    desc: 'Hail or wind damage in the Twin Cities? Free roof inspection within 48 hours, photos of every slope, and we meet your adjuster on the roof. No porch contracts.',
    h1: 'Storm and hail damage, start to finish.',
    lede: 'Free inspection within 48 hours, photos of every slope the same day, and someone from our crew on the roof when your adjuster comes. If the damage isn\'t there, we say so and leave.',
    photo: ['svc-storm'], photoAlt: 'A ten-by-ten test square chalked on a shingle slope, each hail hit circled, a gloved hand pointing at one',
    hail: [
      { photo: 'hail-1', alt: 'A hail hit circled in yellow chalk on a charcoal shingle, granules gone and the mat cracked', cap: 'Hits on shingles: granules knocked off down to the mat. A soft bruise gives when you press it; a hard hit cracks the mat, like this one.' },
      { photo: 'hail-2', alt: 'Dented metal roof vent after hail', cap: 'Dents in soft metals: vent caps, gutters and downspouts show hail size and direction.' },
      { photo: 'hail-3', alt: 'A gloved hand scooping a drift of shingle granules out of a gutter', cap: 'Granules in the gutter after a storm, more than the usual handful.' },
    ],
    reviews: ['Luis R.', 'Mike D.', { name: 'Sara K.', where: 'Hyland, Bloomington', text: 'After the June hail three trucks knocked the same afternoon. Northpeak said the roof was fine and the gutters weren\'t. The adjuster agreed, and we didn\'t pay for a roof we didn\'t need.' }],
    faqs: [
      ['How do I know if hail damaged my roof?', 'Start from the ground: dents in gutters, downspouts, vent caps and the car tell you the hail was big enough to matter. Shingle bruises are hard to see from below. Our inspection is free and you get the photos either way.'],
      ['Should I call my insurance company or a roofer first?', 'A roofer first, for a free look. If there\'s no real damage, you haven\'t opened a claim for nothing. If there is, you file with our photos in hand and we schedule around your adjuster.'],
      ['How long do I have to file a claim?', 'It depends on your policy, and the deadline is often shorter than people expect. Read the "duties after loss" section or call your agent, and don\'t wait for spring.'],
      ['Can a roofer handle my claim for me?', 'No, and you should be wary of one who offers. Minnesota law (Minn. Stat. § 325E.66) bars a roofing contractor from negotiating your claim or paying your deductible. We can show the adjuster the damage and explain the scope. Only you, or a licensed public adjuster you hire, can negotiate.'],
      ['What if the adjuster denies the claim?', 'Ask for the denial in writing. You can request a re-inspection, and we\'ll be on the roof with our photos. If you signed a storm contract with anyone, Minnesota law lets you cancel it within 72 hours of the insurer\'s written denial.'],
    ],
    related: ['hail-damage-roof-insurance-claim-minnesota', 'signs-you-need-a-new-roof', 'roof-replacement-cost-twin-cities'],
  },
  'roof-repair': {
    title: 'Roof Repair, Minneapolis & St. Paul | Northpeak Roofing',
    desc: 'Fixed-price roof repairs in the Twin Cities: pipe boots, flashing, vents, missing shingles and ice-dam leaks. Typical 2026 prices listed. Emergency tarping 24/7.',
    h1: 'Roof repairs, priced before we climb.',
    lede: 'Most leaks come from flashing, pipe boots and vents, not the shingles. We find the real source, fix it at a fixed price, and tell you straight if the roof is past repairing.',
    photo: ['svc-chimney'], photoAlt: 'Roofer clipped to a safety line working beside an old brick chimney',
    prices: [
      ['Pipe boot replaced', 'per vent pipe', '$395'],
      ['Up to 10 shingles replaced', 'matched as closely as the market allows', '$495'],
      ['Box or exhaust vent replaced', 'new vent, flashing and sealant', '$450'],
      ['Step flashing at a wall', 'up to 10 ft, siding pulled and re-hung', 'from $650'],
      ['Valley repair', 'up to 10 ft, ice & water lining', 'from $850'],
      ['Skylight re-flash', 'manufacturer flashing kit', 'from $950'],
      ['Chimney re-flash', 'step and counter-flashing, cut into the mortar', 'from $1,150'],
      ['Ice-dam leak diagnosis', 'roof and attic, written findings', '$250, credited to the repair'],
    ],
    reviews: [{ name: 'Bill T.', where: 'Como, St. Paul', text: 'A leak over the bathroom every spring. Two other companies wanted to re-shingle the whole side. Marco found a split pipe boot, charged the $395 on the list, and it\'s been dry for two thaws.' }, 'Luis R.', { name: 'Linda R.', where: 'Penn-American, Bloomington', text: 'I sent photos, they quoted the flashing job on the phone, and the price on the invoice matched it to the dollar. They also told me the roof has about five good years left, which nobody had said before.' }],
    faqs: [
      ['Can you match my existing shingles?', 'Usually close, rarely perfect. Shingle colors change and old ones fade. We bring samples, and on a visible slope we\'ll suggest pulling matching shingles from a hidden spot like the back of a dormer.'],
      ['Is the repair warrantied?', 'Yes. Every fixed-price repair carries a 2-year leak warranty in writing. If the same spot leaks again, we come back free.'],
      ['How fast can you come out?', 'Within two business days for a normal repair. Active leaks and storm damage go on the storm line, 24/7.'],
      ['Do you repair roofs you didn\'t install?', 'Yes. Most of our repair calls are on roofs someone else put on. If the problem is a bad install, we\'ll show you photos so you can take it up with them.'],
      ['Can you fix a leak in winter?', 'Most of them. Flashing and pipe boots can be done in the cold with hand-sealed shingles. Ice-dam leaks often need the ice steamed off first, which we price separately.'],
    ],
    related: ['signs-you-need-a-new-roof', 'ice-dams-minnesota', 'attic-ventilation-minnesota'],
  },
  gutters: {
    title: 'Seamless Gutters, Twin Cities MN | Northpeak Roofing',
    desc: '6-inch seamless aluminum gutters formed on site, oversized downspouts and guards only where trees make them worth it. Minneapolis, St. Paul and suburbs.',
    h1: 'Seamless gutters for a Minnesota spring.',
    lede: 'Six-inch seamless aluminum, formed in the driveway to the exact length of your eave, with downspouts big enough for a March thaw and pointed away from your foundation.',
    photo: ['svc-gutters', 'svc-winter'], photoAlt: 'Brick and lap-siding house with snow on the roof and a long eave line',
    specs: [
      ['6″ K-style, .032 aluminum', 'Formed on site from one coil, so the only seams are at the corners. Five-inch gutters overflow on most Twin Cities roofs in a hard rain.'],
      ['3×4″ downspouts', 'One for roughly every 30–35 feet of gutter, with extensions that carry water at least 4 feet from the foundation.'],
      ['Hidden hangers every 24″', 'Screwed through the fascia into the rafter tails, pitched about ¼″ per 10 feet so water actually moves.'],
    ],
    reviews: [{ name: 'Ken A.', where: 'Cedar Grove, Eagan', text: 'Our basement took water every April. They upsized the downspouts, added a third one on the back and ran them away from the walk-out. Dry this spring for the first time.' }, { name: 'Maria L.', where: 'Kingfield, Minneapolis', text: 'Jalen talked me out of the expensive guards. We have no trees over that side, so they weren\'t worth it. Honest people.' }, { name: 'Paul & Deb N.', where: 'Bass Lake, Plymouth', text: 'Gutters done the same week as the roof, one crew, one invoice. The color matches the trim better than the old ones ever did.' }],
    faqs: [
      ['Seamless or sectional gutters?', 'Seamless. Sectional gutters leak at every joint within a few years. Seamless runs are formed to length on site, so a 40-foot eave is one piece.'],
      ['Do gutter guards work?', 'Under big trees, yes, and they save you two ladder trips a year. Without trees overhead they rarely pay for themselves. We\'ll tell you which side of that line your house is on.'],
      ['Do gutters cause ice dams?', 'No. Ice dams come from attic heat melting snow higher up. A gutter packed with ice adds weight and can pull loose, so we use hidden hangers every 24″ and fix the attic side when that\'s the real cause.'],
      ['Can you install gutters in winter?', 'Yes, as long as the fascia is dry and clear of ice. We often do them the same week as a roof replacement.'],
      ['Should I replace gutters with a new roof?', 'If they\'re sagging, leaking at seams or undersized, yes, and doing it together saves a second setup. If they\'re sound, we take them down carefully and put them back.'],
    ],
    related: ['ice-dams-minnesota', 'attic-ventilation-minnesota', 'signs-you-need-a-new-roof'],
  },
  siding: {
    title: 'Siding Installation, Twin Cities MN | Northpeak Roofing',
    desc: 'Fiber cement and engineered wood siding over a real weather barrier, every window and roof-wall joint flashed. Hail-damaged siding claims handled too.',
    h1: 'Siding, flashed for wind-driven snow.',
    lede: 'Fiber cement and engineered wood over a real weather barrier, with every window, door and roof-to-wall joint flashed before a single board goes up.',
    photo: ['svc-siding'], photoAlt: 'Painted lap siding beside a brick chimney, with a new downspout',
    specs: [
      ['Fiber cement or engineered wood', 'Both take Minnesota freeze-thaw and hail better than vinyl. Fiber cement comes pre-painted with a long finish warranty; engineered wood is lighter and easier to repair.'],
      ['What goes under it', 'House wrap lapped like shingles, taped seams, flashing tape at every opening, and a rain-screen gap where the wall needs to dry.'],
      ['Kick-out flashing', 'Where a roof edge dies into a wall, a kick-out sends water into the gutter instead of behind the siding. It is the most common rot spot we open up.'],
    ],
    reviews: [{ name: 'Rachel B.', where: 'Merriam Park, St. Paul', text: 'They found rot behind the old siding where the porch roof meets the wall, showed us photos, and fixed the flashing before anything went back on.' }, { name: 'Steve O.', where: 'Fish Lake, Maple Grove', text: 'Hail claim for the roof and the north wall of siding. Hannah kept the paperwork straight and one crew did both.' }, { name: 'Amy W.', where: 'Nokomis, Minneapolis', text: 'Fiber cement on a 1924 bungalow. It looks like the original clapboard, just straight. Clean job site every day.' }],
    faqs: [
      ['Fiber cement or vinyl?', 'Vinyl is cheaper and goes up fast, but it cracks in deep cold and shows hail. Fiber cement and engineered wood hold up better here and look closer to original wood siding on older houses.'],
      ['Do I need a permit to re-side?', 'Most metro cities want one for re-siding, and historic districts may review the material. We pull it and include the fee in the quote.'],
      ['Can you install siding in winter?', 'Fiber cement can go up in the cold. Caulk and paint have temperature limits, so a late-fall job sometimes gets its final paint touch-up in spring.'],
      ['Does insurance cover hail-damaged siding?', 'Often, when the damage is functional: cracks, holes, broken laps. Cosmetic dents are covered less often. We photograph each wall so your adjuster sees it all.'],
      ['Should I do roof and siding together?', 'If both are due, yes. The roof-to-wall flashing gets done once, properly, by one crew, and you get one warranty for the joint where most leaks start.'],
    ],
    related: ['hail-damage-roof-insurance-claim-minnesota', 'roofing-permits-minneapolis-st-paul', 'signs-you-need-a-new-roof'],
  },
  'commercial-flat-roofs': {
    title: 'Commercial Flat Roofing, TPO & EPDM, Twin Cities | Northpeak',
    desc: 'TPO and EPDM flat roofs for small commercial buildings, churches and walk-up apartments in the Twin Cities. Tapered insulation, recover options, twice-yearly checks.',
    h1: 'Flat roofs for small commercial buildings.',
    lede: 'TPO and EPDM on storefronts, churches, small offices and walk-up apartment buildings, and standing-seam metal where the slope allows. Tapered insulation so water reaches the drains, and a crew that works around your hours.',
    photo: ['svc-commercial', 'svc-metal'], photoAlt: 'Standing-seam metal roofs on a low commercial building under an overcast sky',
    specs: [
      ['TPO, heat-welded seams', 'White, reflective membrane with seams welded by hot air, not glued. A good fit for buildings that run air conditioning hard in summer.'],
      ['EPDM, fully adhered', 'Black rubber membrane with a long track record in cold climates. Easy to patch, and forgiving on roofs with a lot of penetrations.'],
      ['Tapered insulation and drains', 'Ponding water shortens any flat roof. We build slope into the insulation toward drains and scuppers, then add crickets behind curbs and units.'],
    ],
    reviews: [{ name: 'Facilities lead, Lutheran church', where: 'Highland Park, St. Paul', text: 'They worked around two funerals and a Sunday, kept the walkways safe for the preschool, and the fellowship hall hasn\'t had a bucket on the floor since.' }, { name: 'Building owner, 12-unit walk-up', where: 'Northeast, Minneapolis', text: 'Recovered the old roof instead of tearing it off after a moisture scan showed it was dry. Saved real money and they showed me the scan.' }, { name: 'Property manager', where: 'Arbor Lakes, Maple Grove', text: 'Twice a year they walk the roof, clear the drains and send a photo report. Small stuff gets fixed before it turns into a ceiling tile.' }],
    faqs: [
      ['TPO or EPDM?', 'Both work here. TPO reflects heat and has welded seams; EPDM handles cold and odd shapes well and is easy to patch. We recommend one after looking at your roof, your drains and how the building is used.'],
      ['How long does a flat roof last?', 'A well-drained membrane roof typically lasts 20 to 30 years. Ponding water, foot traffic around units and skipped drain cleaning take years off it.'],
      ['Can you recover instead of tearing off?', 'Sometimes. If the existing roof is a single layer and the insulation is dry, a recover saves tear-off cost. We confirm that with core cuts and a moisture scan before we recommend it.'],
      ['Will the building stay open during the work?', 'Yes. We schedule noisy work around your hours, keep entrances protected, and set warning lines and guardrails at the edges so the crew is protected and your people are kept clear.'],
      ['Do you offer maintenance?', 'A spring and fall roof walk: drains cleared, seams and flashings checked, small repairs made on the spot, and a photo report for your records.'],
    ],
    related: ['hail-damage-roof-insurance-claim-minnesota', 'roofing-permits-minneapolis-st-paul', 'best-time-to-replace-a-roof-in-minnesota'],
  },
};
