// ═══════════════════════════════════════════════════════════════════
// CAT — planet category keys (used as `cat:` field in planets.js
//        and as keys in ZONE_CATEGORIES in config.js)
// ═══════════════════════════════════════════════════════════════════
const CAT = Object.freeze({
  CORE:        'core',
  FOUNDATION:  'foundation',
  INDEPENDENT: 'independent',
  SPACER:      'spacer',
  GAIA:        'gaia',
  ORIGIN:      'origin',
});

// ═══════════════════════════════════════════════════════════════════
// ZONE — display zone strings (used as `zone:` field in planets.js
//         and shown as zone tag text in the info panel)
// ═══════════════════════════════════════════════════════════════════
const ZONE = Object.freeze({
  NEAR_GALACTIC_CORE:       'Near Galactic Core',
  FOUNDATION_FEDERATION:    'Foundation Federation',
  OUTER_RIM_EXTREME:        'Outer Rim — Extreme Periphery',
  OUTER_RIM_FOUR_KINGDOMS:  'Outer Rim — Four Kingdoms',
  MID_PERIPHERY_FOUNDATION: 'Mid-Periphery — Foundation Side',
  OUTER_RIM_EMPIRE_SIDE:    'Outer Rim — Empire Side (Opposite Terminus)',
  INDEPENDENT_SAYSHELL:     'Independent — Sayshell Sector',
  SAYSHELL_HIDDEN:          'Sayshell Sector — Hidden',
  PERIPHERY_TRAILING_ARM:   'Periphery — Trailing Arm',
  PERIPHERY_ARCTURUS:       'Periphery — Arcturus Sector',
  SPACER_SIRIUS:            'Spacer World — Sirius Sector',
  SPACER_TAU_CETI:          'Spacer World — Tau Ceti',
  SPACER_WORLD:             'Spacer World',
  SPACER_ALPHA_CENTAURI:    'Spacer Region — Alpha Centauri',
  SOL_SYSTEM_LOST:          'Unknown — Sol System — Deliberately Erased',
  MID_GALAXY_EMPIRE_SIDE:   'Mid-Galaxy — Empire Side',
});

// ═══════════════════════════════════════════════════════════════════
// BOOK — Asimov book titles (used as `title:` in books[] entries)
// ═══════════════════════════════════════════════════════════════════
const BOOK = Object.freeze({
  FOUNDATION:            'Foundation',
  FOUNDATION_AND_EMPIRE: 'Foundation and Empire',
  SECOND_FOUNDATION:     'Second Foundation',
  FOUNDATIONS_EDGE:      "Foundation's Edge",
  FOUNDATION_AND_EARTH:  'Foundation and Earth',
  NAKED_SUN:             'The Naked Sun',
  ROBOTS_OF_DAWN:        'The Robots of Dawn',
  ROBOT_DREAMS:          'Robot Dreams',
  CALIBAN:               'Caliban',
  MOTHER_EARTH:          'Mother Earth',
  ROBOTS_AND_EMPIRE:     'Robots and Empire',
});
