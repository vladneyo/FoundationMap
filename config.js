// ═══════════════════════════════════════════════════════════════════
// ZONE CATEGORIES — single source of truth for planet colors + legend
// ═══════════════════════════════════════════════════════════════════
const ZONE_CATEGORIES = {
  [CAT.CORE]:        { label: 'Galactic Core / Imperial Ruins', color: '#f0cc66' },
  [CAT.FOUNDATION]:  { label: 'Foundation Federation',          color: '#44dd88' },
  [CAT.INDEPENDENT]: { label: 'Independent / Other Sectors',    color: '#4488ff' },
  [CAT.SPACER]:      { label: 'Spacer Worlds',                  color: '#cc88ff' },
  [CAT.GAIA]:        { label: 'Gaia / Galaxia',                 color: '#aa55ff' },
  [CAT.ORIGIN]:      { label: 'Earth / Lost Origin',            color: '#ff5544' },
};

// ═══════════════════════════════════════════════════════════════════
// MAP TUNING CONSTANTS
// ═══════════════════════════════════════════════════════════════════
const MAP = {
  // Camera / rotation
  AUTO_ROTATE_SPEED:    0.0008,   // radians per frame during idle spin
  IDLE_TIMEOUT_MS:      4000,     // ms of inactivity before auto-rotation resumes
  TILT_DEFAULT:         0.38,     // initial X-axis tilt (radians)
  TILT_ON_SELECT:       0.28,     // tilt when a planet is selected
  TILT_MIN:             0.05,     // minimum rotX clamp
  TILT_MAX:             1.2,      // maximum rotX clamp
  LERP_SPEED:           0.06,     // interpolation factor per frame (0–1, higher = snappier)
  DRAG_SENSITIVITY_X:   0.005,    // horizontal drag → rotY delta
  DRAG_SENSITIVITY_Y:   0.004,    // vertical drag → rotX delta

  // Zoom
  ZOOM_DEFAULT:         1.3,
  ZOOM_ON_SELECT:       1.5,
  ZOOM_MIN:             0.4,
  ZOOM_MAX:             3.5,

  // Labels
  LABEL_SCALE_IDLE:     0.30,     // fraction of full label size when not hovered
  LABEL_FONT_SIZE:      13,       // base font size in px (scaled by depth)
  LABEL_FONT_MIN:       11,       // minimum rendered font size in px
  LABEL_OFFSET_Y:       6,        // px gap between dot top edge and label baseline

  // Planet glow
  GLOW_RADIUS_IDLE:     3,        // glow radius as multiple of dot radius
  GLOW_RADIUS_HOVER:    4,
  GLOW_RADIUS_SELECTED: 5,
  GLOW_ALPHA_IDLE:      0.20,
  GLOW_ALPHA_HOVER:     0.35,
  GLOW_ALPHA_SELECTED:  0.40,

  // Galaxy geometry
  GALAXY_ARMS:          3,
  DUST_PER_ARM:         1200,
  CORE_PARTICLES:       300,
  CORE_GLOW_RADIUS:     90,       // galactic units

  // Background starfield layers
  STAR_LAYERS: [
    { count: 800, rMax: 0.6, alphaMax: 0.3, speed: 0.0002 },
    { count: 400, rMax: 1.0, alphaMax: 0.5, speed: 0.0005 },
    { count: 150, rMax: 1.6, alphaMax: 0.8, speed: 0.001  },
    { count:  40, rMax: 2.5, alphaMax: 1.0, speed: 0.002, blue: true },
  ],
};
