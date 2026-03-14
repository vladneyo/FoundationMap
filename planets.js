// COORDINATE SYSTEM:
// Scale: ~1 unit ≈ 30 parsecs. Galaxy radius ~500 units (~15,000 pc).
// Trantor is near but not at galactic center: ~60 units from origin (canon: "as close as human habitability allows").
// Terminus: opposite side of galaxy from Siwenna, extreme periphery ~490 units from center.
// Kalgan: 7000 pc from Terminus, ~3000 pc from Trantor → ~230 units from Trantor toward Terminus side.
// Neotrantor (Delicass): only 3 parsecs (~0.1 units) from Trantor — essentially touching, offset slightly.
// Anacreon: 8 pc (~0.27 units) from Terminus — cluster just beside Terminus.
// Smyrno: 50 pc (~1.7 units) from Terminus — Anacreon Province cluster.
// Siwenna (Normannic Sector): described as "limit of Empire influence" on opposite side from Terminus — deep periphery, Empire side ~400 units from center.
// Gaia: Sayshell Sector, ~10 pc from Sayshell. Sayshell is periphery but not extreme — ~350 units.
// Synnax: "Blue Drift, Trailing Arm" — periphery arm, different direction from Terminus.
// Comporellon: Sirius Sector — Sol-area periphery, on Spacer-region side.
// Aurora: Tau Ceti (near Sol) — Spacer region, same general area as Comporellon/Earth.
// Earth (Sol): Spacer periphery, near Aurora/Comporellon cluster. Lost/radioactive.
// Helicon: Arcturus Sector — one of few planets there, periphery.
// Melpomenia: 19th Spacer world — dead, near-vacuum atmosphere. Part of Spacer sphere around Earth.
// Alpha: Alpha Centauri system — 1.3 parsecs from Earth. Terraformed ocean world, "New Earth."
// Nexon: 2 parsecs from Solaria — parent colony of Solaria, closest Spacer world pair.
// Euterpe: Spacer tourist world — rainforests. Named for the Muse of music.
// Elsevere: Spacer planetoid — early settlement (~2500 AD), caste society of 30,000.
// Inferno: Spacer world — ecological crisis forced Spacer-Settler merger (~5030s).
// Hesperus: Smallest Spacer world, furthest from Earth. Settled from Faunus. "Mother Earth" + Robots and Empire.
// Faunus: Parent colony of Hesperus. "Mother Earth."
// Pallas: Spacer world known for dyed facial hair. The Robots of Dawn.
// Haven: Independent Traders — extreme periphery, lone red dwarf, "trailing off into intergalactic vacuum."
// Tazenda: ~1/3 from periphery to center — oligarchy of 27 worlds, false "Star's End."
// Rossem: Near Tazenda — frozen wasteland, former Imperial prison.
// Wanda: Empire side — Bel Riose's military staging world during Foundation campaign.

const PLANETS = [
  {
    id: 'trantor', name: 'Trantor',
    zone: ZONE.NEAR_GALACTIC_CORE, cat: CAT.CORE, size: 10,
    // Near core but offset — Asimov retconned from "center" to "as close as human habitability allows"
    gx: 55, gy: 0, gz: 30,
    meta: 'Ecumenopolis · Capital of the Galactic Empire',
    desc: 'A planet-wide city of 45 billion inhabitants, fed by 20 agricultural worlds. Near the galactic core — as close as human life can tolerate. The administrative heart of the Empire for twelve millennia.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Hari Seldon arrives at Trantor to present psychohistory to the Commission of Public Safety. His trial ends with exile to Terminus — the founding moment. We see Trantor at its zenith: infinite corridors, bureaucratic palaces, the Library of Trantor.' },
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'Trantor is sacked by rebel forces around 260 FE, forcing the Imperial family to flee to nearby Neotrantor. Its fall — long predicted by Seldon\'s equations — marks the point of no return for the Empire. The Great Library alone survives intact.' },
      { title: BOOK.SECOND_FOUNDATION, text: 'Arkady Darell visits the ruins of Trantor, now called Hame by the farming communities that replaced the city-dwellers. The Second Foundation is hidden here — in the ruins of the greatest library ever built.' },
    ]
  },
  {
    id: 'neotrantor', name: 'Neotrantor',
    zone: ZONE.NEAR_GALACTIC_CORE, cat: CAT.CORE, size: 5,
    // Only 3 parsecs (~0.1 units) from Trantor. Practically next door. Slightly offset for visibility.
    gx: 57, gy: 1, gz: 22,
    meta: 'Post-Imperial Capital · Originally Delicass · 3 parsecs from Trantor',
    desc: 'Originally named Delicass, this small agricultural world was literally Trantor\'s nearest neighbor — 3 parsecs away. When Trantor was sacked, the Imperial family fled here. It ruled over only 20 worlds.',
    books: [
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'Bayta, Toran, Ebling Mis, and the Mule visit the Imperial court at Neotrantor. The Emperor Dagobert IX is a figurehead; his son Dagobert X tries to force Bayta into marriage. The Mule kills the crown prince, and the party departs the pathetic remnant of galactic authority. The contrast with Trantor\'s described glory is devastating.' },
    ]
  },
  {
    id: 'terminus', name: 'Terminus',
    zone: ZONE.OUTER_RIM_EXTREME, cat: CAT.FOUNDATION, size: 7,
    // Opposite side of galaxy from Siwenna. ~490 units from center. "Farthest planet from galactic center."
    gx: -460, gy: 2, gz: 180,
    meta: 'Scientific Colony · Base of the First Foundation · Farthest planet from galactic center',
    desc: 'Resource-poor frontier world at the galaxy\'s very edge. Isolated star, almost no metals, almost no stars visible in the sky. Deliberately chosen by Seldon for its defenselessness — forcing the Foundation to rely on intellect over force.',
    books: [
      { title: BOOK.FOUNDATION, text: 'The Encyclopedia Foundation establishes itself here. Salvor Hardin recognizes the true mission is not an encyclopedia but survival — and uses religion-coated technology to outmaneuver the Four Kingdoms. Terminus is the board on which Seldon\'s game is played.' },
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'Terminus faces the Imperial general Bel Riose — the one general who could have destroyed the Foundation by sheer military force. Only the Empire\'s internal decay saves it. The Mule ultimately conquers Terminus, breaking the Seldon Plan.' },
      { title: BOOK.SECOND_FOUNDATION, text: 'Terminus is the false target. The Second Foundationers engineer events so Terminus appears to be the Second Foundation\'s location, protecting the real secret. Ebling Mis dies here before revealing what he found.' },
      { title: BOOK.FOUNDATIONS_EDGE, text: 'Trevize, exiled from Terminus by Mayor Branno, begins his search for Earth and Gaia. Terminus now governs a Federation of planets — a success far beyond Seldon\'s original projections.' },
    ]
  },
  {
    id: 'kalgan', name: 'Kalgan',
    zone: ZONE.FOUNDATION_FEDERATION, cat: CAT.FOUNDATION, size: 6,
    // Canon: "50 parsecs inward from Terminus" AND "~3,000 parsecs from Trantor"
    // 50 pc inward = ~1.7 units closer to center than Terminus. BUT also 3000 pc from Trantor.
    // Galaxy radius ~15000 pc, Trantor ~2000 pc from center → Kalgan is ~3000 pc from Trantor
    // = ~5000 pc from center. Terminus is ~15000 pc from center.
    // So Kalgan is ~10000 pc from Terminus — "50 parsecs inward" must mean 50 pc above/offset in the arm,
    // not 50 pc along the radius. Place it at ~1/3 from Terminus toward center.
    gx: -315, gy: 2, gz: 130,
    meta: 'Pleasure World · ~10,000 parsecs from center · ~3,000 parsecs from Trantor',
    desc: 'Semi-tropical resort world turned military capital. Located roughly 2/3 of the way between Trantor and Terminus. The Mule made it the capital of his Union of Worlds after conquering the Foundation.',
    books: [
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'The Mule establishes Kalgan as his base of operations after conquering much of the galaxy. Its pleasure districts mask his growing military machine. Bayta and Toran Darell pass through here in their search for the Second Foundation.' },
      { title: BOOK.SECOND_FOUNDATION, text: 'Stettin, the First Citizen of the Union of Kalgan, launches a war against the Foundation — not knowing he is a pawn in the Second Foundation\'s deeper game. His defeat ends the last serious non-Mule military threat to the Plan.' },
    ]
  },
  {
    id: 'siwenna', name: 'Siwenna',
    zone: ZONE.OUTER_RIM_EMPIRE_SIDE, cat: CAT.INDEPENDENT, size: 5,
    // Canon: Terminus "lay on the edge of the Galaxy that was OPPOSITE the planet Siwenna"
    // = Siwenna is also on the periphery, but the FAR side of the galaxy from Terminus.
    // NOT inner galaxy — it's outer rim, Empire's far edge, roughly diametrically opposite.
    gx: 380, gy: 1, gz: -240,
    meta: 'Normannic Sector Capital · Outer Rim · Diametrically opposite Terminus',
    desc: 'Capital of the Normannic Sector — once one of the Empire\'s richest worlds, on the galaxy\'s opposite rim from Terminus. The text states it "lay on the edge of the Galaxy opposite the planet Siwenna." A symbol of Imperial overreach and self-destruction.',
    books: [
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'General Bel Riose uses Siwenna as his base for the campaign against the Foundation. The old Patrician Onum Barr tells the story of Siwenna\'s destruction — how Imperial forces massacred its people after a rebellion that never really happened. After Riose\'s recall, Siwenna becomes the first Imperial province to transfer directly to Foundation control.' },
    ]
  },
  {
    id: 'anacreon', name: 'Anacreon',
    zone: ZONE.OUTER_RIM_FOUR_KINGDOMS, cat: CAT.FOUNDATION, size: 5,
    // 8 parsecs from Terminus (~0.27 units). Essentially right next to Terminus.
    gx: -468, gy: -1, gz: 175,
    meta: 'Feudal Kingdom · 8 parsecs from Terminus · Four Kingdoms',
    desc: 'The closest major world to Terminus — only 8 parsecs away. Capital of the Anacreon Province, which fragmented from the Empire. The most aggressive of the Four Kingdoms, it saw the Foundation as easy prey.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Anacreon is Terminus\'s primary military threat in the Salvor Hardin era. Its Prince Regent Wienis orchestrates a plan to seize Foundation nuclear technology. Hardin\'s gambit — making Anacreon\'s entire religious establishment dependent on Foundation-supplied "miracles" — causes the military to stand down and the priests to depose Wienis. The first Crisis resolved by wit, not war.' },
    ]
  },
  {
    id: 'smyrno', name: 'Smyrno',
    zone: ZONE.OUTER_RIM_FOUR_KINGDOMS, cat: CAT.FOUNDATION, size: 4,
    // Canon: "a little less than 50 parsecs from Terminus" — in the Anacreon Province cluster.
    // 50 pc ≈ 1.7 units on map — essentially the same spot as Anacreon on galactic scale.
    gx: -455, gy: 2, gz: 200,
    meta: 'Trade Kingdom · 50 parsecs from Terminus · Four Kingdoms · Hober Mallow\'s homeworld',
    desc: 'Hot, dry world where people live underground. Part of the Anacreon Province cluster, ~50 parsecs from Terminus. Birthplace of the great trader Hober Mallow. Rooms smell of sulphur.',
    books: [
      { title: BOOK.FOUNDATION, text: 'One of the Four Kingdoms drawn into Foundation orbit through trader diplomacy. Hober Mallow, born on Smyrno, masterminds the economic strategy that makes the Foundation invulnerable by making its enemies dependent on Foundation technology. The economic net cannot be cut without collapsing the economy of every world it touches.' },
    ]
  },
  {
    id: 'konom', name: 'Konom',
    zone: ZONE.OUTER_RIM_FOUR_KINGDOMS, cat: CAT.FOUNDATION, size: 4,
    // Four Kingdoms cluster, near Terminus/Anacreon
    gx: -472, gy: -2, gz: 162,
    meta: 'Regional Kingdom · Anacreon Province · Four Kingdoms',
    desc: 'Third of the Four Kingdoms, part of the Anacreon Province cluster surrounding Terminus.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Part of the Four Kingdoms configuration that defined the Foundation\'s first geopolitical crisis. Seldon\'s vault message confirms what Hardin intuited: the Four Kingdoms were never an existential threat — only a test of whether the Foundation would survive by wit rather than war.' },
    ]
  },
  {
    id: 'daribow', name: 'Daribow',
    zone: ZONE.OUTER_RIM_FOUR_KINGDOMS, cat: CAT.FOUNDATION, size: 4,
    // Fourth Kingdom, Anacreon Province cluster
    gx: -462, gy: 2, gz: 195,
    meta: 'Regional Kingdom · Anacreon Province · Four Kingdoms',
    desc: 'Fourth of the Kingdoms in the Anacreon Province cluster surrounding Terminus. Part of the ring of minor powers that tested the Foundation in its first century.',
    books: [
      { title: BOOK.FOUNDATION, text: 'The fourth node in the Four Kingdoms configuration. Its existence validates Seldon\'s prediction that the Foundation would survive its first major Crisis through political rather than military means.' },
    ]
  },
  {
    id: 'korell', name: 'Korell',
    zone: ZONE.MID_PERIPHERY_FOUNDATION, cat: CAT.FOUNDATION, size: 5,
    // "Located after the Whassalian Rift (relative to Terminus)" — further from Terminus than Four Kingdoms but still periphery. ~350 units from center, Foundation-side.
    gx: -340, gy: 2, gz: 240,
    meta: 'Republic of Korell · Beyond the Whassalian Rift from Terminus',
    desc: 'Capital of an independent republic of worlds, located beyond the Whassalian Rift from Terminus. Its Commdor resisted Foundation influence — until economic dependency made resistance futile.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Hober Mallow\'s mission to Korell is the pivot of "The Merchant Princes." He discovers Imperial support behind Korell\'s resistance, and chooses not to respond with force or religion — instead flooding the planet with Foundation technology. When Korell attacks, its own population rises against the war because their appliances stop working. The purest expression of economic determinism in the series.' },
    ]
  },
  {
    id: 'askone', name: 'Askone',
    zone: ZONE.MID_PERIPHERY_FOUNDATION, cat: CAT.FOUNDATION, size: 4,
    // Near Glyptal IV, Galactic Periphery, Foundation-influenced zone
    gx: -300, gy: 2, gz: 280,
    meta: 'Isolationist World · Near Glyptal IV · Galactic Periphery',
    desc: 'World with strong religious prohibitions against atomic technology, near Glyptal IV in the galactic periphery. Its Grand Masters refused Foundation trade goods until personal corruption provided an opening.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Trader Linmar Ponyets uses an alchemical transmutation device — technically not "atomic" — to bribe Grand Master Pherl personally, then films the transaction. Blackmail succeeds where commerce failed. A darkly funny demonstration that human corruption is universal regardless of religious conviction.' },
    ]
  },
  {
    id: 'sayshell', name: 'Sayshell',
    zone: ZONE.INDEPENDENT_SAYSHELL, cat: CAT.INDEPENDENT, size: 4,
    // Sayshell Sector. Gaia is 10 parsecs from Sayshell. Sayshell itself is periphery. Placing in a distinct sector, different arm from Terminus.
    gx: 120, gy: -2, gz: -380,
    meta: 'Sayshell Sector Capital · Gateway to Gaia · ~10 parsecs from Gaia',
    desc: 'Capital of the Sayshell Sector — culturally distinct, independent-minded world distrustful of the Foundation. Ancient legends connect it to Gaia. It lies roughly 10 parsecs from Gaia itself.',
    books: [
      { title: BOOK.FOUNDATIONS_EDGE, text: 'Trevize and Pelorat stop here while searching for Earth. Sayshell has ancient legends connecting it to Gaia. Local suspicion of the Foundation is palpable. It\'s here Trevize begins to suspect that something far older than the Foundations is steering galactic history from the shadows.' },
    ]
  },
  {
    id: 'gaia', name: 'Gaia',
    zone: ZONE.SAYSHELL_HIDDEN, cat: CAT.GAIA, size: 7,
    // ~10 parsecs from Sayshell, in Sayshell Sector. Hidden from most star charts.
    gx: 118, gy: -1, gz: -370,
    meta: 'Collective Consciousness · Sayshell Sector · ~10 parsecs from Sayshell',
    desc: 'A planet that IS a single organism. Every stone, stream, microbe, animal, and human participates in a unified mind called Gaia. The model for Galaxia. Hidden from all but the most detailed star charts.',
    books: [
      { title: BOOK.FOUNDATIONS_EDGE, text: 'The climax of the novel. Trevize chooses Gaia\'s path — Galaxia — over the Second Foundation\'s psychohistorical route or the First Foundation\'s technological route. The choice is instinctive, not rational. Gaia\'s spokesperson Dom explains that Galaxia would make galaxy-wide catastrophe impossible: no mind would harm the whole because every mind IS the whole.' },
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'Bliss, a Gaian, accompanies Trevize on his search for Earth. Her perspective — experiencing all of Gaia\'s consciousness simultaneously — is radically alien to Trevize\'s individualism. Their debates define the book\'s philosophical core: is individual identity worth preserving if collective bliss is possible?' },
    ]
  },
  {
    id: 'synnax', name: 'Synnax',
    zone: ZONE.PERIPHERY_TRAILING_ARM, cat: CAT.FOUNDATION, size: 4,
    // "Blue Drift, Trailing Arm of the Galaxy" — a different spiral arm from Terminus. Periphery but distinct direction.
    gx: -200, gy: 2, gz: -380,
    meta: 'Agricultural World · Blue Drift · Trailing Arm · Gaal Dornick\'s homeworld',
    desc: 'Agricultural world in the Trailing Arm of the galaxy, in a stellar region called the Blue Drift. Birthplace of Gaal Dornick. Travel to Trantor is expensive due to its position relative to the galactic center.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Dornick leaves Synnax as a young prodigy summoned to Trantor by Hari Seldon. His fresh eyes — seeing Trantor\'s immensity for the first time, then witnessing Seldon\'s trial — serve as the reader\'s entry point. Synnax is deliberately ordinary: the galaxy\'s future is shaped by someone from nowhere.' },
    ]
  },
  {
    id: 'helicon', name: 'Helicon',
    zone: ZONE.PERIPHERY_ARCTURUS, cat: CAT.FOUNDATION, size: 4,
    // Arcturus Sector — one of the few known planets there. Periphery but different sector from Terminus.
    gx: 80, gy: -1, gz: -420,
    meta: 'Arcturus Sector · Hari Seldon\'s Homeworld',
    desc: 'One of few known planets in the Arcturus Sector. Small population, not particularly rich. Known for martial arts ("Twisting"). Birthplace of Hari Seldon, creator of psychohistory.',
    books: [
      { title: BOOK.FOUNDATION, text: 'Referenced as Seldon\'s origin. The man who mathematically modeled the fate of trillions came from a world most people in the Empire had never heard of. Another expression of Asimov\'s theme — the periphery as the true engine of history.' },
    ]
  },
  {
    id: 'comporellon', name: 'Comporellon',
    zone: ZONE.SPACER_SIRIUS, cat: CAT.SPACER, size: 4,
    // Comporellon is in the Sirius Sector — originally named Baleyworld, then Benbally World. Orbits Epsilon Eridani. Near Sol/Earth region.
    gx: 360, gy: 2, gz: 260,
    meta: 'Epsilon Eridani System · Sirius Sector · Originally Baleyworld (after Ben Baley) · Ice World',
    desc: 'Orbits the star known today as Epsilon Eridani. Originally named Baleyworld, settled by Earthpeople. Bitterly cold, deeply conservative. Part of the Sirius Sector — near Earth\'s region of the galaxy.',
    books: [
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'Trevize, Pelorat, and Bliss stop at Comporellon during the search for Earth. Its inhabitants have racial memories linking them to the Spacer era and speak of Earth with taboo reverence. Officials attempt to detain the travelers. One of the strongest clues that Earth\'s location has been deliberately suppressed — not merely forgotten.' },
    ]
  },
  {
    id: 'aurora', name: 'Aurora',
    zone: ZONE.SPACER_TAU_CETI, cat: CAT.SPACER, size: 5,
    // Tau Ceti system — 3.7 parsecs from Earth (Sol). Near Sol region of galaxy. Placing close to Earth/Comporellon cluster.
    gx: 390, gy: 3, gz: 290,
    meta: 'Tau Ceti System · 3.7 parsecs from Earth · First Spacer World',
    desc: 'First world settled by the Spacers, in the Tau Ceti system — only 3.7 parsecs from Earth. Most powerful of the fifty Spacer worlds. Its decline predated the Empire by millennia.',
    books: [
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'Aurora\'s ruins are visited during the search for Earth. Its legacy — the Three Laws of Robotics, the philosophical framework of human-robot coexistence — haunts the entire Foundation universe. R. Daneel Olivaw originates from the Auroran civilization and has guided humanity for twenty thousand years.' },
    ]
  },
  {
    id: 'solaria', name: 'Solaria',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 5,
    // Solaria: 2 parsecs from Nexon. Spacer region, but placed a bit further from the Sol cluster.
    gx: 400, gy: 2, gz: 310,
    meta: 'Spacer World · Last of the Fifty · Post-Human Evolution',
    desc: 'Last of the fifty Spacer worlds to be colonized — settled ~4270 AD by inhabitants of neighboring Nexon, originally as summer homes. Extreme isolationism: residents interacted only by hologram, population deliberately kept to thousands. Residents evolved hermaphroditic transevolution.',
    books: [
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'Trevize visits what appears to be a surviving Solarian — and encounters a being who considers any offworlder an object to be eliminated or used. The horror of Solaria is not aggression but complete indifference: its inhabitants have evolved so far from humanity that concepts of rights, cooperation, and morality are simply inapplicable.' },
    ]
  },
  {
    id: 'earth', name: 'Earth',
    zone: ZONE.SOL_SYSTEM_LOST, cat: CAT.ORIGIN, size: 7,
    // Sol system — same region as Aurora (Tau Ceti), Comporellon (Epsilon Eridani). Near Spacer cluster but coordinates suppressed.
    gx: 375, gy: -2, gz: 275,
    meta: 'Sol System · Origin World · Radioactive · Location Erased from All Records',
    desc: 'The radioactive cradle of humanity. Its location was systematically removed from all Imperial records. Most of the galaxy has forgotten it existed. The star Sol is remembered only as one of several candidates for humanity\'s origin.',
    books: [
      { title: BOOK.FOUNDATIONS_EDGE, text: 'Golan Trevize is sent from Terminus — officially exiled, actually on a secret mission — to find Earth. The premise: something has been guiding human history even before Seldon. Earth is the key to identifying that force.' },
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'The entire book is a quest for Earth. Every stop reveals more suppression. When Trevize finally reaches it, Earth is radioactive and largely dead, inhabited only by R. Daneel Olivaw — a robot twenty thousand years old, managing humanity from a base on the Moon. The revelation is staggering: the Seldon Plan itself is a sub-plan within Daneel\'s vastly longer project.' },
    ]
  },
  // ═══════════════════════════════════════════════════════════════════
  // SPACER WORLDS (additional)
  // The 50 Spacer worlds form a rough sphere around Earth/Sol.
  // Aurora (1st), Melpomenia (19th), Solaria (50th/last).
  // Coordinates clustered near Earth (375, -2, 275) with spread for visibility.
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 'melpomenia', name: 'Melpomenia',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 4,
    // 19th Spacer world. Dead world with near-vacuum atmosphere. Contains Hall of the Worlds listing all 50 Spacer planets.
    gx: 350, gy: -5, gz: 300,
    meta: 'Spacer World #19 · Dead World · Hall of the Worlds',
    desc: 'Nineteenth of the fifty Spacer worlds. Its atmosphere reduced to a few thousandths of normal pressure, rendering it virtually uninhabitable. Contains the Hall of the Worlds — a monument listing the names and coordinates of all fifty Spacer planets. The only surviving life is a carbon-dioxide-feeding moss.',
    books: [
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'Trevize, Pelorat, and Bliss visit Melpomenia wearing space suits. In the Hall of the Worlds they find a plaque listing all fifty Spacer worlds with coordinates. They plot these on the ship\'s map — the worlds form a rough sphere — and deduce Earth must be near the center. The moss nearly kills them: it feeds on CO₂ leaking from their suit seals and must be blasted off before they can leave.' },
    ]
  },
  {
    id: 'alpha', name: 'Alpha',
    zone: ZONE.SPACER_ALPHA_CENTAURI, cat: CAT.ORIGIN, size: 4,
    // Alpha Centauri system — only 4.2 light-years (~1.3 parsecs) from Sol. Essentially next to Earth.
    gx: 373, gy: 0, gz: 278,
    meta: 'Alpha Centauri System · 1.3 parsecs from Earth · Terraformed Ocean World',
    desc: 'A planet orbiting Alpha Centauri A, only 1.3 parsecs from Earth. The Empire terraformed it as a refuge for Earth\'s population after radioactive contamination, but the project was abandoned. Covered almost entirely by water with a single 15,000 km² island. Inhabitants call it "New Earth."',
    books: [
      { title: BOOK.FOUNDATION_AND_EARTH, text: 'Trevize arrives expecting Earth but finds Alpha instead — the Spacer coordinate sphere\'s center pointed here, not Sol. The Alphans live simply on their lone island, fishing and farming. They seem friendly but attempt to infect the crew with a disease. Trevize escapes and corrects course for the actual Solar System nearby.' },
    ]
  },
  {
    id: 'nexon', name: 'Nexon',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 3,
    // 2 parsecs (~0.07 units) from Solaria — the closest Spacer world pair. Offset slightly for visibility.
    gx: 405, gy: 0, gz: 303,
    meta: 'Spacer World · 2 parsecs from Solaria · Parent Colony of Solaria',
    desc: 'Formed with Solaria the closest pair of Spacer worlds — only 2 parsecs apart. Nexon was the parent colony from which Solaria was settled, originally as summer homes for Nexon\'s inhabitants around 4270 AD.',
    books: [
      { title: BOOK.NAKED_SUN, text: 'Referenced as Solaria\'s nearest neighbor and origin colony. Solaria\'s extreme isolation is all the more striking given that Nexon — a comparatively normal Spacer society — was right next door.' },
    ]
  },
  {
    id: 'euterpe', name: 'Euterpe',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 3,
    // Spacer tourist world — placed in Spacer cluster spread for visibility.
    gx: 385, gy: 5, gz: 255,
    meta: 'Spacer World · Tourist Destination · Named for the Muse of Music',
    desc: 'A popular tourist destination among the Spacer worlds, famed for its exceptionally large rainforests. Has one satellite called "Gemstone" with a radius of 120 km. Named after Euterpe, the Muse of music.',
    books: [
      { title: BOOK.NAKED_SUN, text: 'Referenced as a vacation world visited by Gladia Delmarre with her husband. Its lush rainforests made it the resort world of the Spacer civilization — the anti-Solaria, where nature dominated instead of empty estates.' },
    ]
  },
  {
    id: 'elsevere', name: 'Elsevere',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 3,
    // Early Spacer settlement — planetoid, placed in Spacer cluster.
    gx: 358, gy: -4, gz: 288,
    meta: 'Spacer Planetoid · Early Settlement · Caste Society',
    desc: 'A planetoid rather than a full planet, settled by around 2500 AD — one of the earliest Spacer colonies. Housed an idiosyncratic caste society of approximately 30,000 people.',
    books: [
      { title: BOOK.ROBOT_DREAMS, text: 'Elsevere appears in the short story "The Bicentennial Man." Its rigid social hierarchy represents an early experiment in Spacer civilization — before the pattern of low-population, robot-dependent worlds fully crystallized.' },
    ]
  },
  {
    id: 'inferno', name: 'Inferno',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 4,
    // Spacer world from Caliban trilogy — ecological crisis forced Spacer-Settler merger.
    gx: 395, gy: -4, gz: 265,
    meta: 'Spacer World · Ecological Crisis · Spacer-Settler Merger',
    desc: 'A Spacer world that suffered catastrophic ecological deterioration. Unable to maintain their world alone, the Spacers of Inferno accepted Settler help — leading to the only known merger of Spacer and Settler cultures. Site of the "New Law Robots" experiment.',
    books: [
      { title: BOOK.CALIBAN, text: 'Inferno\'s ecological crisis forces its Spacers to abandon cherished cultural norms. The creation of "No Law" and "New Law" robots — challenging the Three Laws themselves — represents the most radical social experiment in the Spacer worlds. By the 5030s, Spacer and Settler communities had merged into a single culture.' },
    ]
  },
  {
    id: 'hesperus', name: 'Hesperus',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 3,
    // Smallest Spacer world and the furthest from Earth. Settled from Faunus. "Mother Earth" + Robots and Empire.
    gx: 355, gy: 7, gz: 308,
    meta: 'Spacer World · Smallest · Furthest from Earth · Settled from Faunus',
    desc: 'The smallest of the fifty Spacer worlds and the one furthest from Earth. Colonized by Spacers from the planet Faunus. Named after Hesperos, the Greek personification of the evening star (Venus). Vasilia Aliena — daughter of Han Fastolfe — awaited her father\'s death here.',
    books: [
      { title: BOOK.MOTHER_EARTH, text: 'The Aurorans call a gathering on Hesperus to unite the Outer Worlds against Earth. As the latest Spacer world settled from Faunus, it represents the furthest reach of Spacer expansion — and the furthest point of human civilization from its origin.' },
      { title: BOOK.ROBOTS_AND_EMPIRE, text: 'Vasilia Fastolfe lives on Hesperus after breaking with her father. Her presence here — on the most remote Spacer world — symbolizes the depth of her rejection of Aurora and everything her father stood for.' },
    ]
  },
  {
    id: 'faunus', name: 'Faunus',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 3,
    // Parent colony of Hesperus. Between Earth cluster and Hesperus.
    gx: 348, gy: 5, gz: 298,
    meta: 'Spacer World · Parent Colony of Hesperus',
    desc: 'A Spacer world that served as the parent colony for Hesperus — the most remote of the fifty worlds. Named after the Roman god of the wild. One of the later Spacer colonies, positioned between the core Spacer worlds and the outermost settlement at Hesperus.',
    books: [
      { title: BOOK.MOTHER_EARTH, text: 'Referenced as the origin colony from which Hesperus was settled. Faunus represents the penultimate stage of Spacer expansion — the launching point for humanity\'s furthest pre-Imperial reach into the galaxy.' },
    ]
  },
  {
    id: 'pallas', name: 'Pallas',
    zone: ZONE.SPACER_WORLD, cat: CAT.SPACER, size: 3,
    // Spacer world known for dyed facial hair. The Robots of Dawn.
    gx: 370, gy: -6, gz: 305,
    meta: 'Spacer World · Named for Pallas Athena · Distinctive Customs',
    desc: 'A Spacer world infamous among other Spacers for its custom of dyeing facial hair in vivid colors. Named after Pallas, an epithet of the Greek goddess Athena. Santirix Gremionis of Aurora loathed the Pallasian practice.',
    books: [
      { title: BOOK.ROBOTS_OF_DAWN, text: 'Pallas is referenced when Gremionis expresses his distaste for their custom of dyed facial hair — a small detail that reveals how even within the culturally homogeneous Spacer civilization, individual worlds developed distinct and sometimes ridiculed traditions.' },
    ]
  },
  // ═══════════════════════════════════════════════════════════════════
  // FOUNDATION-ERA PLANETS (additional)
  // ═══════════════════════════════════════════════════════════════════
  {
    id: 'haven', name: 'Haven',
    zone: ZONE.OUTER_RIM_EXTREME, cat: CAT.FOUNDATION, size: 4,
    // "Only planet of an only sun of a Galactic Sector that trailed raggedly off into intergalactic vacuum."
    // Independent Traders, Foundation side, extreme periphery. Different direction from Terminus cluster.
    gx: -420, gy: -5, gz: 220,
    meta: 'Independent Traders · Extreme Periphery · Red Dwarf System · Toran Darell\'s Homeworld',
    desc: 'A barren, cave-dwelling world orbiting a lone red dwarf star at the galaxy\'s very edge — "trailing raggedly off into intergalactic vacuum." Capital of the Association of Independent Trading Worlds. Most cities were underground.',
    books: [
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'Haven is home to the Independent Traders who resist Foundation taxation. Toran Darell brings his new wife Bayta here as the Mule\'s war begins. After the Foundation falls, Haven leads the last resistance — but is besieged within months. Captain Han Pritcher called it "a rat hole in space." Its fall completes the Mule\'s conquest.' },
    ]
  },
  {
    id: 'tazenda', name: 'Tazenda',
    zone: ZONE.MID_GALAXY_EMPIRE_SIDE, cat: CAT.INDEPENDENT, size: 4,
    // "Fully a third of the way towards the center." Argued to be "Star's End" from Trantor's perspective.
    // ~330 units from center, in a different sector from Terminus.
    gx: 180, gy: -3, gz: -280,
    meta: 'Oligarchy of 27 Worlds · False "Star\'s End" · Destroyed by the Mule',
    desc: 'Capital of an oligarchy ruling 27 agricultural worlds. Roughly a third of the way from the periphery toward the galactic center. The Mule believed it was the Second Foundation — because its name could be parsed as "Star\'s End" from a Trantor-centric orientation.',
    books: [
      { title: BOOK.SECOND_FOUNDATION, text: 'Bail Channis leads Han Pritcher to Tazenda, arguing it must be the Second Foundation. The Mule destroys it — but Tazenda was a decoy. The First Speaker reveals the Second Foundation was never here. Tazenda\'s quiet, unremarkable existence made it the perfect false lead: close enough to "Star\'s End" to be plausible, insignificant enough that no one would look beyond it.' },
    ]
  },
  {
    id: 'rossem', name: 'Rossem',
    zone: ZONE.MID_GALAXY_EMPIRE_SIDE, cat: CAT.INDEPENDENT, size: 3,
    // Subject world of Tazenda, nearby. Exceptionally cold, used as political prison.
    gx: 185, gy: 0, gz: -274,
    meta: 'Tazenda Subject World · Former Imperial Prison · Frozen Wasteland',
    desc: 'An exceptionally cold, barren world — population confined to equatorial regions. During the Empire it served as a political prison. After the Fall, it was conquered by the Oligarchy of Tazenda and taxed in foodstuffs.',
    books: [
      { title: BOOK.SECOND_FOUNDATION, text: 'The Mule\'s agents Channis and Pritcher land on Rossem during their search for the Second Foundation. The confrontation between the Mule and the First Speaker takes place here — not on Tazenda. The First Speaker defeats the Mule by altering his emotional patterns, ending his threat to the Seldon Plan forever.' },
    ]
  },
  {
    id: 'wanda', name: 'Wanda',
    zone: ZONE.MID_GALAXY_EMPIRE_SIDE, cat: CAT.INDEPENDENT, size: 3,
    // Bel Riose's staging planet. Between Siwenna and core, Empire side.
    gx: 310, gy: 1, gz: -180,
    meta: 'Imperial Military Staging World · Bel Riose\'s Headquarters',
    desc: 'Temporary headquarters for the navy of General Bel Riose during the war between the Empire and the Foundation. Prisoners Ducem Barr and Lathan Devers were held here before their escape to Trantor.',
    books: [
      { title: BOOK.FOUNDATION_AND_EMPIRE, text: 'Riose launches his offensive from Wanda, the last great military campaign of the Empire. Lord Brodrig arrives as the Emperor\'s envoy. Devers\' ship is impounded here. The planet is a symbol of the Empire\'s remaining military capability — impressive but ultimately irrelevant against the forces of historical inevitability.' },
    ]
  },
];
