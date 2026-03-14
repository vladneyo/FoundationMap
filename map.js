// ═══════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════
function lerp(a, b, f) { return a + (b - a) * f; }

function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function planetColor(p) {
  if (p.id === 'terminus') return '#00fff2';
  return ZONE_CATEGORIES[p.cat]?.color ?? '#888888';
}

// ─── Minimal template engine: {{key}} → data[key] ─────────────────
function tmpl(str, data) {
  return str.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    data[key] !== undefined ? String(data[key]) : `{{${key}}}`
  );
}

const TMPL = {
  overview:  `<div class="panel-section"><div class="panel-section-title">Overview</div><p>{{desc}}</p></div>`,
  booksWrap: `<div class="panel-section"><div class="panel-section-title">In the Books</div>{{entries}}</div>`,
  bookEntry: `<div class="book-entry"><div class="book-title">{{title}}</div><div class="book-text">{{text}}</div></div>`,
};

// ═══════════════════════════════════════════════════════════════════
// CANVAS SETUP
// ═══════════════════════════════════════════════════════════════════
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let W, H, CX, CY;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  CX = W / 2;
  CY = H / 2;
}
resize();
window.addEventListener('resize', resize);

// ═══════════════════════════════════════════════════════════════════
// LEGEND — built from ZONE_CATEGORIES, no hardcoded HTML
// ═══════════════════════════════════════════════════════════════════
function buildLegend() {
  const items = Object.values(ZONE_CATEGORIES).map(cat =>
    `<div class="leg">
      <div class="leg-dot" style="background:${cat.color};box-shadow:0 0 8px ${cat.color}"></div>
      <span class="leg-label">${cat.label}</span>
    </div>`
  ).join('');
  document.getElementById('legend').innerHTML =
    `<h3>Foundation &amp; Earth Era</h3>${items}`;
}
buildLegend();

// ═══════════════════════════════════════════════════════════════════
// STARFIELD — multi-layer parallax
// ═══════════════════════════════════════════════════════════════════
const stars = [];
MAP.STAR_LAYERS.forEach(layer => {
  for (let i = 0; i < layer.count; i++) {
    stars.push({
      bx: Math.random() * 2000 - 1000,
      by: Math.random() * 1400 - 700,
      r: Math.random() * layer.rMax + 0.2,
      alpha: Math.random() * layer.alphaMax * 0.5 + layer.alphaMax * 0.5,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      layer,
      blue: layer.blue && Math.random() < 0.3,
    });
  }
});

// ═══════════════════════════════════════════════════════════════════
// 3D GALAXY TRANSFORM STATE
// ═══════════════════════════════════════════════════════════════════
let rotX = MAP.TILT_DEFAULT;
let rotY = 0.0;
let targetRotX = MAP.TILT_DEFAULT;
let targetRotY = 0.0;
let scale = MAP.ZOOM_DEFAULT;
let targetScale = MAP.ZOOM_DEFAULT;
let camOffset = { x: 0, y: 0 };
let targetCamOffset = { x: 0, y: 0 };
let autoRotating = true;

function project3D(gx, gy, gz) {
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const x1 = gx * cosY - gz * sinY;
  const y1 = gy;
  const z1 = gx * sinY + gz * cosY;

  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
  const x2 = x1;
  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;

  const fov = 900 + z2 * 0.3;
  const depth = fov / (fov + z2 * 0.5);
  return {
    sx: CX + (x2 * depth * scale) + camOffset.x,
    sy: CY + (y2 * depth * scale) + camOffset.y,
    depth,
    z: z2,
  };
}

// ═══════════════════════════════════════════════════════════════════
// DRAG + ZOOM INPUT
// ═══════════════════════════════════════════════════════════════════
let isDragging = false;
let dragStart = { x: 0, y: 0 };
let lastRotY = 0, lastRotX = 0;

canvas.addEventListener('mousedown', e => {
  isDragging = true;
  dragStart.x = e.clientX;
  dragStart.y = e.clientY;
  lastRotY = targetRotY;
  lastRotX = targetRotX;
  autoRotating = false;
});

window.addEventListener('mouseup', () => { isDragging = false; });

window.addEventListener('mousemove', e => {
  if (isDragging) {
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    targetRotY = lastRotY + dx * MAP.DRAG_SENSITIVITY_X;
    targetRotX = Math.max(MAP.TILT_MIN, Math.min(MAP.TILT_MAX, lastRotX + dy * MAP.DRAG_SENSITIVITY_Y));
  }
  checkHover(e.clientX, e.clientY);
  moveTip(e.clientX, e.clientY);
});

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  targetScale = Math.max(MAP.ZOOM_MIN, Math.min(MAP.ZOOM_MAX, targetScale - e.deltaY * 0.001));
}, { passive: false });

// Touch support
let lastTouchDist = null;

canvas.addEventListener('touchstart', e => {
  if (e.touches.length === 1) {
    isDragging = true;
    dragStart.x = e.touches[0].clientX;
    dragStart.y = e.touches[0].clientY;
    lastRotY = targetRotY;
    lastRotX = targetRotX;
    autoRotating = false;
    lastTouchDist = null;
  } else if (e.touches.length === 2) {
    isDragging = false;
    lastTouchDist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
  }
});

canvas.addEventListener('touchmove', e => {
  e.preventDefault();
  if (e.touches.length === 1 && isDragging) {
    const dx = e.touches[0].clientX - dragStart.x;
    const dy = e.touches[0].clientY - dragStart.y;
    targetRotY = lastRotY + dx * MAP.DRAG_SENSITIVITY_X;
    targetRotX = Math.max(MAP.TILT_MIN, Math.min(MAP.TILT_MAX, lastRotX + dy * MAP.DRAG_SENSITIVITY_Y));
  } else if (e.touches.length === 2) {
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    if (lastTouchDist !== null) {
      targetScale = Math.max(MAP.ZOOM_MIN, Math.min(MAP.ZOOM_MAX, targetScale + (dist - lastTouchDist) * 0.005));
    }
    lastTouchDist = dist;
  }
}, { passive: false });

canvas.addEventListener('touchend', e => {
  lastTouchDist = null;
  if (e.changedTouches.length === 1 && !isDragging) {
    const dx = e.changedTouches[0].clientX - dragStart.x;
    const dy = e.changedTouches[0].clientY - dragStart.y;
    if (dx * dx + dy * dy < 100) {
      const cx = e.changedTouches[0].clientX;
      const cy = e.changedTouches[0].clientY;
      const projected = getProjectedPlanets();
      let found = null;
      for (const p of projected) {
        const ddx = cx - p.sx, ddy = cy - p.sy;
        if (ddx * ddx + ddy * ddy < Math.pow(p.size * p.depth * scale + 12, 2)) { found = p; break; }
      }
      if (found) selectPlanet(found);
      else deselectPlanet();
    }
  }
  if (e.touches.length === 0) isDragging = false;
});

// ═══════════════════════════════════════════════════════════════════
// HOVER + CLICK
// ═══════════════════════════════════════════════════════════════════
const tooltip = document.getElementById('tooltip');
let hoveredPlanet = null;
let selectedPlanet = null;

function getProjectedPlanets() {
  return PLANETS.map(p => ({ ...p, color: planetColor(p), ...project3D(p.gx, p.gy, p.gz) }));
}

function checkHover(mx, my) {
  const projected = getProjectedPlanets();
  let found = null;
  for (const p of projected) {
    const dx = mx - p.sx, dy = my - p.sy;
    if (dx * dx + dy * dy < Math.pow(p.size * p.depth * scale + 6, 2)) { found = p; break; }
  }
  if (found !== hoveredPlanet) {
    hoveredPlanet = found;
    canvas.style.cursor = found ? 'pointer' : (isDragging ? 'grabbing' : 'crosshair');
    if (found) {
      tooltip.textContent = found.name;
      tooltip.classList.add('visible');
    } else {
      tooltip.classList.remove('visible');
    }
  }
}

function moveTip(mx, my) {
  tooltip.style.left = (mx + 18) + 'px';
  tooltip.style.top = (my - 10) + 'px';
}

canvas.addEventListener('click', e => {
  if (isDragging) return;
  const projected = getProjectedPlanets();
  let found = null;
  for (const p of projected) {
    const dx = e.clientX - p.sx, dy = e.clientY - p.sy;
    if (dx * dx + dy * dy < Math.pow(p.size * p.depth * scale + 8, 2)) { found = p; break; }
  }
  if (found) selectPlanet(found);
  else deselectPlanet();
});

function projectAtRotation(gx, gy, gz, rX, rY, s) {
  const cosY = Math.cos(rY), sinY = Math.sin(rY);
  const x1 = gx * cosY - gz * sinY;
  const z1 = gx * sinY + gz * cosY;
  const cosX = Math.cos(rX), sinX = Math.sin(rX);
  const y2 = gy * cosX - z1 * sinX;
  const z2 = gy * sinX + z1 * cosX;
  const fov = 900 + z2 * 0.3;
  const depth = fov / (fov + z2 * 0.5);
  return { sx: CX + x1 * depth * s, sy: CY + y2 * depth * s };
}

function selectPlanet(p) {
  selectedPlanet = p;
  autoRotating = false;
  const spinToFront = Math.atan2(-p.gx, -p.gz);
  const diff = ((spinToFront - rotY) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
  targetRotY = rotY + diff;
  targetRotX = MAP.TILT_ON_SELECT;
  targetScale = MAP.ZOOM_ON_SELECT;
  const proj = projectAtRotation(p.gx, p.gy, p.gz, targetRotX, targetRotY, targetScale);
  if (window.innerWidth <= 600) {
    targetCamOffset.x = 0;
    targetCamOffset.y = H * 0.25 - proj.sy;
  } else {
    targetCamOffset.x = (CX - 180) - proj.sx;
    targetCamOffset.y = CY - proj.sy;
  }
  openPanel(p);
}

function deselectPlanet() {
  selectedPlanet = null;
  targetCamOffset.x = 0;
  targetCamOffset.y = 0;
  closePanel();
}

// ═══════════════════════════════════════════════════════════════════
// INFO PANEL
// ═══════════════════════════════════════════════════════════════════
const panel = document.getElementById('info-panel');

function openPanel(p) {
  const color = planetColor(p);
  document.getElementById('panel-zone-tag').textContent = p.zone.toUpperCase();
  document.getElementById('panel-zone-tag').style.color = color;
  document.getElementById('panel-name').textContent = p.name;
  document.getElementById('panel-name').style.color = color;
  document.getElementById('panel-name').style.textShadow = `0 0 30px ${color}`;
  document.getElementById('panel-meta').textContent = p.meta;

  let html = tmpl(TMPL.overview, { desc: p.desc });
  if (p.books?.length) {
    const entries = p.books.map(b => tmpl(TMPL.bookEntry, b)).join('');
    html += tmpl(TMPL.booksWrap, { entries });
  }
  document.getElementById('panel-body').innerHTML = html;
  panel.classList.add('open');
}

function closePanel() {
  panel.classList.remove('open');
}

document.getElementById('panel-close').addEventListener('click', deselectPlanet);

// ═══════════════════════════════════════════════════════════════════
// GALAXY DUST / NEBULA GENERATION
// ═══════════════════════════════════════════════════════════════════
const DUST_PARTICLES = [];

for (let arm = 0; arm < MAP.GALAXY_ARMS; arm++) {
  const armAngle = (arm / MAP.GALAXY_ARMS) * Math.PI * 2;
  for (let i = 0; i < MAP.DUST_PER_ARM; i++) {
    const t = i / MAP.DUST_PER_ARM;
    const spiralAngle = armAngle + t * Math.PI * 4;
    const radius = t * 480;
    const scatter = (Math.random() - 0.5) * 60 * (1 - t * 0.5);
    const zScatter = (Math.random() - 0.5) * 20 * (1 - t);
    const gx = Math.cos(spiralAngle) * radius + scatter;
    const gy = (Math.random() - 0.5) * 15;
    const gz = Math.sin(spiralAngle) * radius + scatter * 0.5;
    let r, g, b;
    if (radius < 100) {
      r = 220 + Math.random() * 35; g = 160 + Math.random() * 40; b = 60 + Math.random() * 40;
    } else if (radius < 250) {
      r = 140 + Math.random() * 60; g = 160 + Math.random() * 60; b = 200 + Math.random() * 55;
    } else {
      r = 80 + Math.random() * 40; g = 100 + Math.random() * 40; b = 160 + Math.random() * 80;
    }
    DUST_PARTICLES.push({
      gx, gy: gy + zScatter * 0.3, gz,
      r: Math.random() * 1.8 + 0.3,
      alpha: Math.random() * 0.5 + 0.05,
      cr: r, cg: g, cb: b,
    });
  }
}

for (let i = 0; i < MAP.CORE_PARTICLES; i++) {
  const angle = Math.random() * Math.PI * 2;
  const dist = Math.random() * 80;
  DUST_PARTICLES.push({
    gx: Math.cos(angle) * dist,
    gy: (Math.random() - 0.5) * 8,
    gz: Math.sin(angle) * dist,
    r: Math.random() * 2.5 + 0.5,
    alpha: Math.random() * 0.7 + 0.1,
    cr: 255, cg: 210, cb: 120,
  });
}

// ═══════════════════════════════════════════════════════════════════
// RENDER LOOP
// ═══════════════════════════════════════════════════════════════════
let t = 0;

function render(ts) {
  t = ts * 0.001;
  requestAnimationFrame(render);

  // Smooth state interpolation
  if (autoRotating) {
    rotY += MAP.AUTO_ROTATE_SPEED;
    targetRotY = rotY;
  } else {
    rotX = lerp(rotX, targetRotX, MAP.LERP_SPEED);
    rotY = lerp(rotY, targetRotY, MAP.LERP_SPEED);
  }
  scale = lerp(scale, targetScale, MAP.LERP_SPEED);
  camOffset.x = lerp(camOffset.x, targetCamOffset.x, MAP.LERP_SPEED);
  camOffset.y = lerp(camOffset.y, targetCamOffset.y, MAP.LERP_SPEED);

  ctx.fillStyle = '#000008';
  ctx.fillRect(0, 0, W, H);

  // Background stars
  for (const s of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * s.twinkleSpeed * 6 + s.twinklePhase);
    const a = s.alpha * (0.6 + 0.4 * tw);
    const sx = (s.bx + 1000) / 2000 * W;
    const sy = (s.by + 700) / 1400 * H;
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.blue ? `rgba(150,180,255,${a})` : `rgba(220,220,230,${a})`;
    ctx.fill();
  }

  // Galaxy dust (painters algorithm)
  const projDust = DUST_PARTICLES
    .map(p => ({ ...p, ...project3D(p.gx, p.gy, p.gz) }))
    .sort((a, b) => b.z - a.z);
  for (const d of projDust) {
    ctx.beginPath();
    ctx.arc(d.sx, d.sy, d.r * d.depth * scale, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${Math.round(d.cr)},${Math.round(d.cg)},${Math.round(d.cb)},${d.alpha * d.depth})`;
    ctx.fill();
  }

  // Core glow overlay
  const coreProj = project3D(0, 0, 0);
  const coreGlowR = MAP.CORE_GLOW_RADIUS * coreProj.depth * scale;
  const coreGrad = ctx.createRadialGradient(coreProj.sx, coreProj.sy, 0, coreProj.sx, coreProj.sy, coreGlowR);
  coreGrad.addColorStop(0, 'rgba(255,200,80,0.25)');
  coreGrad.addColorStop(0.3, 'rgba(200,140,40,0.1)');
  coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(coreProj.sx, coreProj.sy, coreGlowR, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();

  // Planets
  const projPlanets = PLANETS
    .map(p => ({ ...p, color: planetColor(p), ...project3D(p.gx, p.gy, p.gz) }))
    .sort((a, b) => b.z - a.z);

  for (const p of projPlanets) {
    const r = p.size * p.depth * scale;
    const isHovered = hoveredPlanet?.id === p.id;
    const isSelected = selectedPlanet?.id === p.id;
    const [cr, cg, cb] = hexToRgb(p.color);

    // Outer glow
    const glowRadius = r * (isSelected ? MAP.GLOW_RADIUS_SELECTED : isHovered ? MAP.GLOW_RADIUS_HOVER : MAP.GLOW_RADIUS_IDLE);
    const glowAlpha = isSelected ? MAP.GLOW_ALPHA_SELECTED : isHovered ? MAP.GLOW_ALPHA_HOVER : MAP.GLOW_ALPHA_IDLE;
    const glowPulse = isSelected ? 1 + 0.15 * Math.sin(t * 3) : 1;
    const glowGrad = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, glowRadius * glowPulse);
    glowGrad.addColorStop(0, `rgba(${cr},${cg},${cb},${glowAlpha})`);
    glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.arc(p.sx, p.sy, glowRadius * glowPulse, 0, Math.PI * 2);
    ctx.fillStyle = glowGrad;
    ctx.fill();

    // Planet core
    const dotR = (isHovered || isSelected) ? r * 1.4 : r;
    ctx.beginPath();
    ctx.arc(p.sx, p.sy, dotR, 0, Math.PI * 2);
    const dotGrad = ctx.createRadialGradient(p.sx - dotR * 0.3, p.sy - dotR * 0.3, 0, p.sx, p.sy, dotR);
    dotGrad.addColorStop(0, `rgba(${Math.min(255,cr+80)},${Math.min(255,cg+80)},${Math.min(255,cb+80)},1)`);
    dotGrad.addColorStop(0.6, `rgba(${cr},${cg},${cb},1)`);
    dotGrad.addColorStop(1, `rgba(${Math.max(0,cr-60)},${Math.max(0,cg-60)},${Math.max(0,cb-60)},1)`);
    ctx.fillStyle = dotGrad;
    ctx.fill();

    // Selection ring
    if (isSelected) {
      const ringR = dotR * 2.2 + 2 * Math.sin(t * 2);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},0.7)`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, ringR * 1.6, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},0.25)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Label
    const labelActive = isHovered || isSelected;
    const labelAlpha = labelActive ? 1 : Math.min(1, p.depth * 1.5 * scale);
    if (labelAlpha > 0.05) {
      const labelScale = labelActive ? 1.0 : MAP.LABEL_SCALE_IDLE;
      ctx.save();
      ctx.globalAlpha = labelAlpha;
      ctx.translate(p.sx, p.sy - dotR - MAP.LABEL_OFFSET_Y);
      ctx.scale(labelScale, labelScale);
      ctx.font = `${isSelected ? 600 : 400} ${Math.max(MAP.LABEL_FONT_MIN, MAP.LABEL_FONT_SIZE * p.depth * scale)}px 'Cinzel', serif`;
      ctx.fillStyle = (isSelected || isHovered) ? '#ffffff' : '#c8c0b0';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '0.1em';
      ctx.shadowColor = `rgba(${cr},${cg},${cb},0.8)`;
      ctx.shadowBlur = isSelected ? 12 : (isHovered ? 8 : 4);
      ctx.fillText(p.name.toUpperCase(), 0, 0);
      ctx.shadowBlur = 0;
      ctx.restore();
    }
  }

  // Crosshair for selected planet
  if (selectedPlanet) {
    const sp = projPlanets.find(p => p.id === selectedPlanet.id);
    if (sp) {
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 0.5;
      ctx.setLineDash([2, 8]);
      ctx.beginPath(); ctx.moveTo(sp.sx, 0); ctx.lineTo(sp.sx, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, sp.sy); ctx.lineTo(W, sp.sy); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
}

requestAnimationFrame(render);

// ═══════════════════════════════════════════════════════════════════
// AUTO-ROTATE — resumes after idle timeout
// ═══════════════════════════════════════════════════════════════════
let idleTimer = null;
function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (!selectedPlanet) autoRotating = true;
  }, MAP.IDLE_TIMEOUT_MS);
}
window.addEventListener('mousemove', resetIdle);
window.addEventListener('mousedown', () => { autoRotating = false; resetIdle(); });
