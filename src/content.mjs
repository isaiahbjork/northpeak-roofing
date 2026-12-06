// All copy and CMS-shaped data for the Northpeak site.
export const BRAND = {
  name: 'Northpeak Roofing & Exteriors',
  short: 'Northpeak',
  phone: '(612) 555-0187',
  tel: '+16125550187',
  sms: '+16125550187',
  license: 'MN #BC123456',
  founded: 2004,
  rating: '4.9',
  reviews: 612,
  address: '2418 Snelling Ave N, Roseville, MN 55113',
  hours: 'Mon–Fri 7a–6p · Sat 8a–1p · Storm line 24/7',
  installWeek: 'about two weeks out',
};

export const CITIES = [
  {
    slug: 'minneapolis', name: 'Minneapolis', county: 'Hennepin',
    hoods: ['Linden Hills', 'Nokomis', 'Northeast', 'Kingfield'],
    stock: '1910s–1920s bungalows and foursquares with steep pitches and old plank sheathing',
    note: 'Most Minneapolis tear-offs we do are on plank (skip) sheathing. We re-deck with 7/16" OSB where the gaps are wider than code allows, and we price that up front instead of finding it on day two.',
    permit: 'City of Minneapolis re-roof permit, pulled by us',
    minutes: 20,
    review: { name: 'Kate L.', hood: 'Linden Hills', weeksAgo: 3, text: "They found the plank sheathing on day zero, not day two, and the price didn't move once. Crew was polite to the neighbors about the dumpster too." },
    projects: [
      { where: 'Linden Hills', what: 'Architectural asphalt, full re-deck over plank sheathing', days: 3, year: 2026 , photo: 'job-minneapolis', alt: 'Story-and-a-half bungalow in Linden Hills with a new weathered-wood shingle roof, seen from a drone' },
      { where: 'Nokomis', what: 'Hail claim, 31 squares, new ridge vent', days: 2, year: 2026 },
    ],
  },
  {
    slug: 'st-paul', name: 'St. Paul', county: 'Ramsey',
    hoods: ['Mac-Groveland', 'Highland Park', 'Como', 'Merriam Park'],
    stock: 'Victorians, Tudors and story-and-a-halfs with dormers, valleys and a lot of flashing',
    note: 'If you are in a heritage preservation district, the roof color and profile go to the city for review. We prepare the submittal and wait for approval before we order material.',
    permit: 'St. Paul DSI permit, plus HPC review where it applies',
    minutes: 12,
    review: { name: 'Daniel W.', hood: 'Highland Park', weeksAgo: 5, text: "Our Tudor has four valleys and a chimney that leaked for years. Marco's crew rebuilt the flashing and it's been dry through two thaws." },
    projects: [
      { where: 'Mac-Groveland', what: 'Storm damage, shed dormer rebuilt, new flashing', days: 2, year: 2026 },
      { where: 'Como', what: 'Foursquare, charcoal architectural, chimney re-flashed', days: 3, year: 2025 , photo: 'job-st-paul', alt: 'Foursquare near Como with a new charcoal shingle roof and a re-flashed brick chimney, seen from a drone' },
    ],
  },
  {
    slug: 'edina', name: 'Edina', county: 'Hennepin',
    hoods: ['Morningside', 'Country Club', 'Parkwood Knolls', 'Highlands'],
    stock: '1950s ramblers with big hip roofs and larger 1990s two-story homes with complex lines',
    note: 'Hip roofs on Edina ramblers have long eaves and low attic space, which is where ice dams start. We run ice & water shield 24 inches past the warm wall line, not the bare minimum at the edge.',
    permit: 'Edina building permit, posted on site',
    minutes: 28,
    review: { name: 'Susan P.', hood: 'Country Club', weeksAgo: 2, text: 'The Country Club District reviews exterior changes. Northpeak brought samples, filed the paperwork and the roof looks like it was always there.' },
    projects: [
      { where: 'Morningside', what: 'Hip roof rambler, architectural asphalt, new gutters', days: 3, year: 2026 },
      { where: 'Highlands', what: 'Brick rambler, 41-square hip roof, new ridge vent', days: 3, year: 2025 , photo: 'job-edina', alt: 'Brick rambler in Edina with a new charcoal hip roof, seen from a drone' },
    ],
  },
  {
    slug: 'bloomington', name: 'Bloomington', county: 'Hennepin',
    hoods: ['Normandale', 'Hyland', 'Penn-American', 'Smith Park'],
    stock: '1960s split-levels, often with a low-slope section over an addition or porch',
    note: 'Split-levels usually hide a low-slope roof over a porch or addition. Shingles are not rated below 2:12, so we put a membrane there and tie it into the main roof properly.',
    permit: 'Bloomington residential re-roof permit',
    minutes: 24,
    review: { name: 'Raj M.', hood: 'Normandale', weeksAgo: 4, text: 'They told us the porch roof needed a membrane, not shingles, and showed us why. No more drip on the front step.' },
    projects: [
      { where: 'Normandale', what: 'Split-level, shingle roof plus EPDM over the porch', days: 2, year: 2026 , photo: 'job-bloomington', alt: 'Split-level in Normandale with a new charcoal roof and a membrane porch roof, the Northpeak truck in the driveway' },
      { where: 'Hyland', what: 'Hail claim, roof and gutters', days: 2, year: 2025 },
    ],
  },
  {
    slug: 'woodbury', name: 'Woodbury', county: 'Washington',
    hoods: ['Wedgewood', 'Eagle Valley', 'Evergreen', 'Prestwick'],
    stock: '1990s–2000s two-story homes with builder-grade shingles now at the end of their life',
    note: 'A lot of Woodbury homes still have the original builder-grade 3-tab. Most HOAs here need a color approval first. Send us the HOA name and we file it with the material spec sheet.',
    permit: 'Woodbury permit plus HOA approval letter',
    minutes: 22,
    review: { name: 'Tom & Priya S.', hood: 'Wedgewood', weeksAgo: 3, text: 'They handled the HOA approval, which honestly was the part I was dreading. Same three guys every day, start to finish.' },
    projects: [
      { where: 'Wedgewood', what: 'Standing-seam metal, charcoal', days: 4, year: 2026 },
      { where: 'Eagle Valley', what: 'Builder 3-tab to architectural, 38 squares', days: 2, year: 2026 , photo: 'job-woodbury', alt: 'Two-story in Eagle Valley with a new charcoal shingle roof, the Northpeak truck at the curb' },
    ],
  },
  {
    slug: 'maple-grove', name: 'Maple Grove', county: 'Hennepin',
    hoods: ['Rush Creek', 'Fish Lake', 'Weaver Lake', 'Arbor Lakes'],
    stock: 'Newer two-story homes and townhomes in the north-metro hail track',
    note: 'Maple Grove sits right in the north-metro hail track. After a storm we inspect free within 48 hours, photograph every slope and meet your adjuster on the roof.',
    permit: 'Maple Grove re-roof permit',
    minutes: 26,
    review: { name: 'Mike D.', hood: 'Rush Creek', weeksAgo: 6, text: 'Photos of every slope after the hail, then they met our adjuster. Claim approved without an argument.' },
    projects: [
      { where: 'Rush Creek', what: 'Hail claim, impact-rated architectural shingle', days: 2, year: 2026 , photo: 'job-maple-grove', alt: 'Two-story in Rush Creek with new weathered-wood impact-rated shingles and white gutters, seen from a drone' },
      { where: 'Weaver Lake', what: 'Townhome association, 6 buildings', days: 9, year: 2025 },
    ],
  },
  {
    slug: 'eagan', name: 'Eagan', county: 'Dakota',
    hoods: ['Cedar Grove', 'Thomas Lake', 'Lexington-Diffley', 'Blackhawk'],
    stock: '1980s ranches and walkouts with low pitches that build ice dams',
    note: 'Fixing an ice-dam roof is part roofing and part attic: we check intake and exhaust ventilation and tell you plainly if insulation is the real problem.',
    permit: 'Eagan building permit',
    minutes: 20,
    review: { name: 'Jeanette O.', hood: 'Thomas Lake', weeksAgo: 8, text: 'Good roof, fair price, clear quote. They fixed the attic venting that was causing our ice dams, not just the shingles.' },
    projects: [
      { where: 'Thomas Lake', what: 'Low-pitch ranch, full ice & water, balanced ventilation', days: 2, year: 2026 , photo: 'job-eagan', alt: 'Brick ranch in Thomas Lake mid tear-off: half the roof in underlayment, the Northpeak truck and dump trailer in the driveway' },
      { where: 'Cedar Grove', what: 'Walkout, roof and seamless gutters', days: 3, year: 2025 },
    ],
  },
  {
    slug: 'plymouth', name: 'Plymouth', county: 'Hennepin',
    hoods: ['Parkers Lake', 'Bass Lake', 'Mission Hills', 'Kreatz Lake'],
    stock: 'Large 1990s–2010s homes with complex rooflines, valleys and turrets',
    note: 'Big Plymouth roofs have a lot of valleys, and valleys are where leaks start. Every valley we build is closed-cut over a full ice & water lining.',
    permit: 'Plymouth re-roof permit',
    minutes: 30,
    review: { name: 'Greg H.', hood: 'Parkers Lake', weeksAgo: 7, text: 'Nine valleys on our roof. Four days, two crews, and the yard was cleaner when they left than when they came.' },
    projects: [
      { where: 'Parkers Lake', what: 'Complex roof, 52 squares, 9 valleys', days: 4, year: 2026 , photo: 'job-plymouth', alt: 'Two-story in Parkers Lake mid tear-off, two roofers on the roof and the Northpeak truck and trailer in the driveway' },
      { where: 'Bass Lake', what: 'Siding and gutters after hail', days: 5, year: 2025 },
    ],
  },
];

export const LAYERS = [
  { name: 'Roof decking', why: 'Solid 7/16" sheathing nailed to the rafters, cut back at the peak for the ridge vent. We replace soft or rotted sheets before anything goes on top, and we count them in your quote.' },
  { name: 'Drip edge at the eaves', why: 'Eave metal goes on first, nailed to the bare deck, so the ice & water shield laps over it and meltwater lands in the gutter, not behind the fascia.' },
  { name: 'Ice & water shield', why: 'Laps over the eave metal and stops ice-dam leaks. We run it 24" past the warm wall line, and through every valley.' },
  { name: 'Synthetic underlayment', why: 'A second waterproof layer over the rest of the deck, lapped over the shield like shingles. It doesn\'t wrinkle in the cold the way old felt paper does.' },
  { name: 'Drip edge at the rakes', why: 'At the gable edges the metal goes over the underlayment, so wind-driven rain can\'t get behind it (IRC R905.2.8.5).' },
  { name: 'Starter strip', why: 'A sealed first course along the eaves and up the rakes, so a January wind can\'t get under the first row of shingles.' },
  { name: 'Architectural shingles', why: 'Laminated, wind-rated to 130 mph, nailed with six nails instead of four. Six is what the warranty is written on.' },
  { name: 'Ridge vent', why: 'Lets warm, wet attic air out along the peak, with soffit intake below; exhaust without intake doesn\'t work. A cold deck is how you stop ice dams.' },
];

export const REVIEWS = [
  { name: 'Karen M.', where: 'Morningside, Edina', date: '2 weeks ago', stars: 5, text: 'Three crews quoted us. Northpeak was the only one who went into the attic before giving a number. Roof was done in three days and they pulled nails out of the flower beds with a magnet. Not a single one in the driveway.', reply: 'Karen, thank you. That attic look is where we found the vent baffles were missing, so it was worth the trip. Enjoy the warm winter. Dave' },
  { name: 'Tom & Priya S.', where: 'Wedgewood, Woodbury', date: '1 month ago', stars: 5, text: 'We went with the standing-seam metal. They handled the HOA approval, which honestly was the part I was dreading. Same three guys every day, start to finish.', reply: 'Thanks Tom and Priya. Your HOA is one of the stricter ones, so the color sample board paid off. Dave' },
  { name: 'Luis R.', where: 'Mac-Groveland, St. Paul', date: '3 months ago', stars: 5, text: 'Hail storm, shed dormer leaking into the kids\' room. They tarped it the same evening and met our adjuster on the roof the next week. The claim went through without us having to argue about anything.', reply: 'Luis, glad the kids\' room is dry. Tarping that dormer at 9 pm was a first for Marco. Dave' },
  { name: 'Jeanette O.', where: 'Thomas Lake, Eagan', date: '3 months ago', stars: 4, text: 'Good roof, fair price, clear quote. Start date slipped two days because of rain, which I understand, but I would have liked a text the night before instead of the morning of.', reply: 'Jeanette, that\'s fair and you\'re right. We now send the weather call by 6 pm the night before, every job. Thank you for telling us. Dave' },
  { name: 'Mike D.', where: 'Rush Creek, Maple Grove', date: '4 months ago', stars: 5, text: 'Every other company that knocked on our door after the storm wanted me to sign something on the porch. Northpeak gave me photos of every slope and said call them if the adjuster agrees. He did, and I did.', reply: 'Mike, no porch contracts, ever. Thanks for calling us back. Dave' },
  { name: 'Anne-Marie K.', where: 'Linden Hills, Minneapolis', date: '6 months ago', stars: 5, text: '1922 house with the original plank boards under the shingles. They told us about the re-deck cost before we signed, not halfway through. It came in at exactly the quoted number.', reply: 'Thank you Anne-Marie. Old houses deserve straight numbers. Dave' },
];

export const FAQS = [
  { q: 'Will my homeowner\'s insurance pay for a new roof?', a: 'If the damage came from hail or wind, often yes. We inspect for free, photograph every slope, and meet your adjuster on the roof. If the damage isn\'t there, we tell you, and we don\'t file anything. You only pay your deductible, and we never offer to "cover" it; that\'s illegal in Minnesota.' },
  { q: 'How long does a roof replacement take?', a: 'Most Twin Cities homes take one to three days. Tear-off, deck repairs and dry-in happen on day one, so your home is never left open overnight. Big or complex roofs take up to five days.' },
  { q: 'Can you replace a roof in the winter?', a: 'Yes, down to about 20°F. We hand-seal shingles in cold weather, store bundles warm, and only tear off what we can close up the same day. We\'re booking installs for <span data-live="install-week">about two weeks out</span> right now.' },
  { q: 'What does the 25-year warranty actually cover?', a: 'Our workmanship: flashing, nailing, ventilation, anything we installed. It\'s in writing, it transfers once if you sell, and it sits on top of the manufacturer\'s material warranty. If a leak comes from our work in year 19, we fix it free.' },
  { q: 'Do I need to be home during the job?', a: 'No. We need the driveway clear and a working outdoor outlet. Your project lead texts you at the start and end of each day with photos.' },
  { q: 'How does financing work?', a: '0% interest for 18 months on approved credit, or fixed-rate terms up to 12 years for lower monthly payments. Applying takes about five minutes and doesn\'t affect your credit score until you accept an offer.' },
];

export const CREW = [
  { name: 'Dave Lindqvist', role: 'Owner, estimates every roof', years: 22, photo: 'dave-face', pw: [160, 320] },
  { name: 'Marco Reyes', role: 'Crew lead, storm & repairs', years: 14, photo: 'team-marco' },
  { name: 'Hannah Lindqvist', role: 'Office, insurance claims', years: 9, photo: 'team-hannah' },
  { name: 'Jalen Brooks', role: 'Crew lead, metal & flat roofs', years: 7, photo: 'team-jalen' },
];

export const SERVICES = [
  { slug: 'roof-replacement', name: 'Roof replacement', icon: 'replace', line: 'Asphalt and metal, tear-off to ridge vent, most homes in 1–3 days.' },
  { slug: 'storm-damage', name: 'Storm & hail damage', icon: 'hail', line: 'Free inspection in 48 hours, adjuster meetings, emergency tarping.' },
  { slug: 'repairs', name: 'Roof repairs', icon: 'leak', line: 'Leaks, flashing, vents, missing shingles. Fixed-price repairs from $395.' },
  { slug: 'gutters', name: 'Seamless gutters', icon: 'gutter', line: '6" seamless aluminum, oversized downspouts, guards that survive a Minnesota spring.' },
  { slug: 'siding', name: 'Siding', icon: 'siding', line: 'Fiber cement and engineered wood, wrapped and flashed for wind-driven snow.' },
  { slug: 'commercial', name: 'Commercial flat roofs', icon: 'flat', line: 'TPO and EPDM for small commercial, churches and multi-family.' },
];
