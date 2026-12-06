// The painted room: every brush stroke of Gull Rock cottage is drawn here
// in canvas 2D — plank walls, the round storm window, the fireplace, the
// table with its brass lantern, the old sea chest. No image files: the art
// is code, so the game ships as a handful of text files and nothing else.
import { FLOOR_Y, PALETTE, SET } from './config.js';
import { mulberry32, range } from './rng.js';

const GRAIN = mulberry32(20261206);

/** A soft radial glow, the cheap trick that makes a lamp feel warm. */
export function glow(ctx, x, y, radius, color, strength) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = strength;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

function plankWall(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  grad.addColorStop(0, PALETTE.wallLight);
  grad.addColorStop(1, PALETTE.wallDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, FLOOR_Y);
  // Vertical planks with grain and knots, seeded so the wall never changes.
  for (let x = 0; x < 1280; x += 86) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, 0, 3, FLOOR_Y);
    ctx.fillStyle = 'rgba(255,220,160,0.05)';
    ctx.fillRect(x + 3, 0, 2, FLOOR_Y);
    const grain = mulberry32(1000 + x);
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i += 1) {
      const gx = x + 12 + grain() * 62;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(gx + range(grain, -8, 8), 200, gx + range(grain, -8, 8), 420, gx, FLOOR_Y);
      ctx.stroke();
    }
    if (grain() > 0.55) {
      const kx = x + 20 + grain() * 46;
      const ky = 60 + grain() * 420;
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(kx, ky, 7, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function plankFloor(ctx) {
  const grad = ctx.createLinearGradient(0, FLOOR_Y, 0, 800);
  grad.addColorStop(0, PALETTE.floorLight);
  grad.addColorStop(1, PALETTE.floorDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, FLOOR_Y, 1280, 800 - FLOOR_Y);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  for (let y = FLOOR_Y + 22; y < 800; y += 26) ctx.fillRect(0, y, 1280, 2);
  ctx.fillStyle = 'rgba(255,220,160,0.06)';
  for (let y = FLOOR_Y + 8; y < 800; y += 26) ctx.fillRect(0, y, 1280, 2);
  // The worn rug in the middle of the room.
  ctx.save();
  ctx.translate(SET.rug.cx, SET.rug.cy);
  ctx.fillStyle = '#6e2f24';
  ctx.beginPath();
  ctx.ellipse(0, 0, SET.rug.rx, SET.rug.ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a4030';
  ctx.beginPath();
  ctx.ellipse(0, 0, SET.rug.rx - 26, SET.rug.ry - 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d8b25e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, SET.rug.rx - 52, SET.rug.ry - 15, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function stormWindow(ctx, state, t) {
  const { cx, cy, r } = SET.window;
  // The sea and sky beyond the glass, with a lighthouse beam sweeping.
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 14, 0, Math.PI * 2);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  sky.addColorStop(0, '#31465e');
  sky.addColorStop(0.55, PALETTE.stormSky);
  sky.addColorStop(1, PALETTE.stormSea);
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Low cloud bands.
  ctx.fillStyle = 'rgba(10,16,26,0.55)';
  for (let i = 0; i < 4; i += 1) {
    const yy = cy - 120 + i * 34;
    ctx.beginPath();
    ctx.ellipse(cx - 40 + i * 22, yy, 150 - i * 18, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The lighthouse on its rock, beam sweeping with time.
  const lx = cx + 92;
  const ly = cy + 52;
  ctx.fillStyle = '#0d1620';
  ctx.beginPath();
  ctx.moveTo(lx - 34, ly + 58);
  ctx.lineTo(lx - 20, ly + 58);
  ctx.lineTo(lx - 8, ly - 34);
  ctx.lineTo(lx + 8, ly - 34);
  ctx.lineTo(lx + 20, ly + 58);
  ctx.lineTo(lx + 34, ly + 58);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8ecf0';
  ctx.fillRect(lx - 8, ly - 30, 16, 12);
  ctx.fillRect(lx - 6, ly - 12, 12, 12);
  const beamAngle = -0.5 + Math.sin(t * 0.35) * 0.55;
  ctx.save();
  ctx.translate(lx, ly - 24);
  ctx.rotate(beamAngle);
  const beam = ctx.createLinearGradient(0, 0, -190, 0);
  beam.addColorStop(0, 'rgba(255,240,180,0.85)');
  beam.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.lineTo(-190, -26);
  ctx.lineTo(-190, 26);
  ctx.lineTo(0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Choppy sea.
  ctx.fillStyle = PALETTE.stormSea;
  ctx.fillRect(cx - r, ly + 58, r * 2, r);
  ctx.strokeStyle = 'rgba(200,220,240,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const wy = ly + 72 + i * 14;
    const phase = Math.sin(t * 1.4 + i * 1.7) * 8;
    ctx.beginPath();
    ctx.moveTo(cx - r + 10, wy);
    ctx.quadraticCurveTo(cx + phase, wy - 6, cx + r - 10, wy);
    ctx.stroke();
  }
  // Rain streaks on the glass.
  ctx.strokeStyle = 'rgba(220,235,250,0.4)';
  ctx.lineWidth = 1.5;
  const rain = mulberry32(77);
  for (let i = 0; i < 26; i += 1) {
    const rx = cx - r + rain() * r * 2;
    const ry = cy - r + ((rain() * r * 2 + t * 90) % (r * 2));
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 3, ry + 14);
    ctx.stroke();
  }
  // A lightning flash now and then, frozen at the shot's time.
  const flash = Math.max(0, Math.sin(t * 0.9)) ** 12;
  if (flash > 0.05) {
    ctx.fillStyle = `rgba(230,240,255,${flash * 0.5})`;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();
  // Brass ring and crossbars of the porthole.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(60,40,16,0.85)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx - r + 12, cy);
  ctx.lineTo(cx + r - 12, cy);
  ctx.moveTo(cx, cy - r + 12);
  ctx.lineTo(cx, cy + r - 12);
  ctx.stroke();
  // Rivets around the ring.
  ctx.fillStyle = PALETTE.brassLight;
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6), 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function fireplace(ctx, state, t) {
  const { x, y, w, h } = SET.fireplace;
  // Stone arch.
  ctx.fillStyle = '#5d564e';
  ctx.fillRect(x, y, w, h);
  const stone = mulberry32(31);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 6; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      ctx.strokeRect(x + 6 + col * 66 + (row % 2) * 18, y + 8 + row * 56, 60, 50);
    }
  }
  void stone;
  // Firebox, dark inside with a living flame.
  ctx.fillStyle = '#120b06';
  ctx.beginPath();
  ctx.moveTo(x + 46, y + h);
  ctx.lineTo(x + 46, y + 190);
  ctx.quadraticCurveTo(x + w / 2, y + 140, x + w - 46, y + 190);
  ctx.lineTo(x + w - 46, y + h);
  ctx.closePath();
  ctx.fill();
  const flicker = 0.75 + Math.sin(t * 7) * 0.12 + Math.sin(t * 13.7) * 0.08;
  // The fire burns on the left of the firebox, clear of Bram's armchair.
  const fx = x + w / 2 - 62;
  glow(ctx, fx, y + 330, 150 * flicker, 'rgba(255,140,40,0.55)', 0.8);
  // Logs and flame tongues.
  ctx.fillStyle = '#3a2412';
  ctx.save();
  ctx.translate(fx - 34, y + 348);
  ctx.rotate(-0.18);
  ctx.fillRect(0, 0, 76, 14);
  ctx.restore();
  ctx.save();
  ctx.translate(fx - 40, y + 342);
  ctx.rotate(0.22);
  ctx.fillRect(0, 0, 76, 14);
  ctx.restore();
  const flame = (scale, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(fx - 34 * scale, y + 344);
    ctx.quadraticCurveTo(fx - 40 * scale, y + 300 - 18 * flicker * scale, fx, y + 272 - 26 * flicker * scale);
    ctx.quadraticCurveTo(fx + 40 * scale, y + 300 - 18 * flicker * scale, fx + 34 * scale, y + 344);
    ctx.closePath();
    ctx.fill();
  };
  flame(1, '#e8641c');
  flame(0.62, '#f5a623');
  flame(0.34, '#ffe08a');
  // Mantel with candles and a ship in a bottle.
  ctx.fillStyle = '#3d2c1c';
  ctx.fillRect(x - 14, y - 18, w + 28, 22);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(x + 26, y - 62, 10, 44);
  ctx.fillRect(x + w - 36, y - 62, 10, 44);
  glow(ctx, x + 31, y - 66, 26, 'rgba(255,200,110,0.8)', 0.9);
  glow(ctx, x + w - 31, y - 66, 26, 'rgba(255,200,110,0.8)', 0.9);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y - 44, 46, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(20,40,60,0.5)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y - 48, 38, 10, 0, 0, Math.PI * 2);
  ctx.fill();
}

function wallProps(ctx) {
  // Grandfather's framed chart on the wall, left of the fireplace.
  ctx.save();
  ctx.translate(880, 150);
  ctx.rotate(0.02);
  ctx.fillStyle = '#6b4a22';
  ctx.fillRect(-62, -46, 124, 92);
  ctx.fillStyle = PALETTE.parchment;
  ctx.fillRect(-54, -38, 108, 76);
  ctx.strokeStyle = '#7a5a2e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-40, 20);
  ctx.quadraticCurveTo(0, -30, 44, -14);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-30, 26);
  ctx.quadraticCurveTo(10, 0, 40, 18);
  ctx.stroke();
  ctx.fillStyle = '#a33327';
  ctx.beginPath();
  ctx.arc(18, -8, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('Gull Rock', -38, 32);
  ctx.restore();
  // Coiled rope and a hanging oil lamp on the left wall.
  ctx.strokeStyle = '#b99b5e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(110, 300, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(110, 300, 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#3a2a18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(520, 0);
  ctx.lineTo(520, 96);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(506, 96);
  ctx.lineTo(534, 96);
  ctx.lineTo(528, 132);
  ctx.lineTo(512, 132);
  ctx.closePath();
  ctx.fill();
  glow(ctx, 520, 118, 60, 'rgba(255,200,110,0.5)', 0.7);
}

/** The brass lantern on the table: the room's heart, dark until it is lit. */
export function drawLantern(ctx, state, t, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (state.lanternLit) {
    const pulse = 0.85 + Math.sin(t * 3.2) * 0.1;
    glow(ctx, 0, -58, 190 * pulse, 'rgba(255,190,90,0.6)', 0.9);
  }
  // Base, glass, cap and handle.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-30, -14, 60, 16);
  const glass = ctx.createLinearGradient(-22, -84, 22, -14);
  if (state.lanternLit) {
    glass.addColorStop(0, '#fff3c4');
    glass.addColorStop(0.5, PALETTE.lanternGlass);
    glass.addColorStop(1, '#e8a83c');
  } else {
    glass.addColorStop(0, '#5a6068');
    glass.addColorStop(0.5, '#3c4148');
    glass.addColorStop(1, '#2a2e33');
  }
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(-24, -14);
  ctx.lineTo(-18, -80);
  ctx.lineTo(18, -80);
  ctx.lineTo(24, -14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-24, -14);
  ctx.lineTo(-18, -80);
  ctx.moveTo(24, -14);
  ctx.lineTo(18, -80);
  ctx.stroke();
  if (state.lanternLit) {
    ctx.fillStyle = '#fff8d0';
    ctx.beginPath();
    ctx.ellipse(0, -46, 7, 16 + Math.sin(t * 9) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.ellipse(0, -40, 4, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(-22, -80);
  ctx.lineTo(22, -80);
  ctx.lineTo(12, -96);
  ctx.lineTo(-12, -96);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, -96, 22, Math.PI, 0);
  ctx.stroke();
  ctx.restore();
}

/** The old sea chest under the window, brass-banded, locked until the key. */
export function drawChest(ctx, state) {
  const { x, y, w, h } = SET.chest;
  ctx.save();
  // Lid: closed, or swung open once the key turns.
  ctx.fillStyle = '#4a2e18';
  ctx.fillRect(x, y + (state.chestOpen ? 6 : 22), w, h - 22);
  ctx.fillStyle = '#5d3a1e';
  if (state.chestOpen) {
    // The lid, flipped open and resting back against the wall.
    ctx.save();
    ctx.translate(x + 8, y + 24);
    ctx.rotate(-0.28);
    ctx.fillStyle = '#5d3a1e';
    ctx.fillRect(0, -30, w - 16, 30);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(20, -30, 12, 30);
    ctx.fillRect(w - 48, -30, 12, 30);
    ctx.restore();
    // The chart glowing faintly inside.
    glow(ctx, x + w / 2, y + 40, 90, 'rgba(240,220,160,0.5)', 0.8);
    ctx.fillStyle = PALETTE.parchment;
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 44, 52, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a5a2e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - 40, y + 40);
    ctx.quadraticCurveTo(x + w / 2, y + 30, x + w / 2 + 40, y + 46);
    ctx.stroke();
  } else {
    ctx.fillRect(x, y, w, 30);
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 30, w / 2, 22, 0, Math.PI, 0);
    ctx.fill();
  }
  // Brass bands and the lock.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x + 26, y, 14, h);
  ctx.fillRect(x + w - 40, y, 14, h);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x + w / 2 - 16, y + 26, 32, 34);
  ctx.fillStyle = PALETTE.brassLight;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 40, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241505';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 40, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Wood grain.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1;
  const grain = mulberry32(55);
  for (let i = 0; i < 8; i += 1) {
    const gy = y + 34 + grain() * (h - 40);
    ctx.beginPath();
    ctx.moveTo(x + 6, gy);
    ctx.lineTo(x + w - 6, gy + range(grain, -4, 4));
    ctx.stroke();
  }
  ctx.restore();
}

function table(ctx, state, t) {
  const { x, y, w } = SET.table;
  // Tabletop and legs.
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(x, y, w, 26);
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(x + 18, y + 26, 16, 200);
  ctx.fillRect(x + w - 34, y + 26, 16, 200);
  // A stack of books, a chart tube and a mug on the table.
  ctx.fillStyle = '#5e2f24';
  ctx.fillRect(x + 22, y - 16, 74, 16);
  ctx.fillStyle = '#2c4a5e';
  ctx.fillRect(x + 28, y - 30, 62, 14);
  ctx.fillStyle = '#c9b183';
  ctx.beginPath();
  ctx.ellipse(x + 330, y - 8, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a5a2e';
  ctx.fillRect(x + 318, y - 30, 24, 22);
  // The lantern, centre stage.
  drawLantern(ctx, state, t, x + 190, y - 2, 1);
}

/** Paint the whole room for this frame. `t` is the frozen clock in seconds. */
export function drawRoom(ctx, state, t) {
  // Cold dusk light first; warm light is layered on top.
  ctx.fillStyle = '#1a1410';
  ctx.fillRect(0, 0, 1280, 800);
  plankWall(ctx);
  stormWindow(ctx, state, t);
  wallProps(ctx);
  fireplace(ctx, state, t);
  drawChest(ctx, state);
  table(ctx, state, t);
  plankFloor(ctx);
  // Warm pools: the fire always, the lantern once it is lit.
  glow(ctx, 1036, 500, 260, 'rgba(255,140,40,0.35)', 0.7);
  if (state.lanternLit) glow(ctx, 710, 380, 320, 'rgba(255,190,90,0.4)', 0.8);
  // The room darkens at the edges: the eye goes to the lit centre.
  const vignette = ctx.createRadialGradient(640, 380, 260, 640, 380, 780);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 1280, 800);
  void GRAIN;
}
