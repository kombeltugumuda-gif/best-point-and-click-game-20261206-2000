// The painted cottage: plank walls, a round storm window, a stone fireplace, a
// table with a brass lantern, an old sea chest, and the floorboards Mara walks.
// Everything is drawn with canvas shapes and gradients — no image files — so the
// scene is one voice: cold blue storm-light against warm lamplight.
import {
  CANVAS_W, CANVAS_H, WINDOW, FIREPLACE, FIRE, TABLE, LANTERN, CHEST,
  FLOOR_Y, PALETTE,
} from './config.js';

/** A cheap deterministic hash, so each raindrop has a home that never jumps. */
function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** The dusk wall: vertical planks, darker toward the floor, with a soft gloom. */
export function paintWall(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  g.addColorStop(0, PALETTE.wallTop);
  g.addColorStop(0.75, PALETTE.wallBottom);
  g.addColorStop(1, '#191b26');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  // Plank seams and knots, faint, so the wall reads as wood, not flat colour.
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  for (let x = 64; x < CANVAS_W; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_H);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  for (let i = 0; i < 9; i += 1) {
    const kx = hash(i * 3 + 1) * CANVAS_W;
    const ky = 60 + hash(i * 7 + 2) * 560;
    ctx.beginPath();
    ctx.ellipse(kx, ky, 7, 11, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The floorboards Mara walks on, catching the firelight on the right. */
export function paintFloor(ctx, t) {
  const g = ctx.createLinearGradient(0, FLOOR_Y - 18, 0, CANVAS_H);
  g.addColorStop(0, PALETTE.floorTop);
  g.addColorStop(1, PALETTE.floorBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, FLOOR_Y - 18, CANVAS_W, CANVAS_H - FLOOR_Y + 18);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let y = FLOOR_Y + 8; y < CANVAS_H; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  // Warm firelight pooling on the boards near the hearth.
  const flicker = 0.5 + 0.5 * Math.sin(t * 2.3) * 0.12 + Math.sin(t * 5.1) * 0.05;
  const glow = ctx.createRadialGradient(FIRE.x, FLOOR_Y + 30, 10, FIRE.x, FLOOR_Y + 30, 260);
  glow.addColorStop(0, `rgba(255,150,50,${0.20 * flicker})`);
  glow.addColorStop(1, 'rgba(255,150,50,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(FIRE.x - 260, FLOOR_Y - 18, 520, CANVAS_H - FLOOR_Y + 18);
}

/**
 * The storm window: a round porthole on a stormy sea. Rain streaks down the
 * glass, the lighthouse beam sweeps past, and lightning sometimes whites the sky.
 * `flash` is 0..1 (a lightning strike), `beamAngle` the beam's sweep in radians.
 */
export function paintWindow(ctx, t, flash, beamAngle) {
  const { x, y, r } = WINDOW;
  ctx.save();
  // The brass ring around the glass.
  ctx.beginPath();
  ctx.arc(x, y, r + 12, 0, Math.PI * 2);
  ctx.fillStyle = '#3d2c17';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, r + 6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.brass;
  ctx.fill();
  // Everything outside is clipped to the round glass.
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const sky = ctx.createLinearGradient(x, y - r, x, y + r);
  sky.addColorStop(0, flash > 0 ? `rgb(${120 + flash * 120},${130 + flash * 110},${160 + flash * 80})` : '#1b2c44');
  sky.addColorStop(0.6, PALETTE.seaDark);
  sky.addColorStop(1, '#081120');
  ctx.fillStyle = sky;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  // The lighthouse on its rock, far across the water.
  ctx.fillStyle = '#0a0f1c';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.45, y + r * 0.55);
  ctx.lineTo(x - r * 0.28, y - r * 0.15);
  ctx.lineTo(x - r * 0.12, y - r * 0.15);
  ctx.lineTo(x + r * 0.05, y + r * 0.55);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#0a0f1c';
  ctx.fillRect(x - r * 0.33, y - r * 0.28, r * 0.26, r * 0.14);
  // The beam sweeps out of the lighthouse lamp, a slow pale cone.
  ctx.save();
  ctx.translate(x - r * 0.2, y - r * 0.21);
  ctx.rotate(beamAngle);
  const beam = ctx.createLinearGradient(0, 0, r * 2.2, 0);
  beam.addColorStop(0, 'rgba(255,240,190,0.55)');
  beam.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(r * 2.2, -r * 0.42);
  ctx.lineTo(r * 2.2, r * 0.42);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // A restless sea: three dark swells rolling under the glass.
  ctx.fillStyle = 'rgba(10,25,45,0.85)';
  for (let s = 0; s < 3; s += 1) {
    const wy = y + r * (0.35 + s * 0.22);
    ctx.beginPath();
    ctx.moveTo(x - r, wy);
    for (let px = -r; px <= r; px += 12) {
      ctx.lineTo(x + px, wy + Math.sin(px * 0.05 + t * 2.2 + s * 2.4) * 7);
    }
    ctx.lineTo(x + r, y + r);
    ctx.lineTo(x - r, y + r);
    ctx.closePath();
    ctx.fill();
  }
  // Rain on the glass: short bright streaks sliding down.
  ctx.strokeStyle = `rgba(190,210,225,${0.35 + flash * 0.3})`;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i += 1) {
    const rx = x - r + hash(i * 11 + 5) * r * 2;
    const ry = y - r + ((hash(i * 17 + 9) * r * 2 + t * 190) % (r * 2));
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 16);
    ctx.stroke();
  }
  // The mullion cross, so the round window reads as a cottage window.
  ctx.strokeStyle = '#3d2c17';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r);
  ctx.lineTo(x, y + r);
  ctx.stroke();
  ctx.restore();
}

/** The stone fireplace: grey stones, a dark mouth, and a living fire. */
export function paintFireplace(ctx, t, lit) {
  const { x, y, w, h } = FIREPLACE;
  // The stone breast, built from rough rounded blocks.
  ctx.fillStyle = '#5d5a55';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#6e6a63';
  for (let row = 0; row < 7; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const sx = x + 6 + col * 56 + (row % 2) * 14;
      const sy = y + 6 + row * 55;
      if (sx + 50 > x + w - 4) continue;
      ctx.beginPath();
      ctx.roundRect(sx, sy, 50, 48, 9);
      ctx.fill();
    }
  }
  // The fire mouth: black inside, so the flames have somewhere to live.
  ctx.fillStyle = '#120c08';
  ctx.beginPath();
  ctx.roundRect(x + 42, y + h - 150, w - 84, 132, 12);
  ctx.fill();
  if (lit) {
    const flick = 1 + Math.sin(t * 7.3) * 0.08 + Math.sin(t * 13.7) * 0.05;
    // The glow spilling out of the mouth.
    const glow = ctx.createRadialGradient(FIRE.x, FIRE.y, 8, FIRE.x, FIRE.y, 130);
    glow.addColorStop(0, 'rgba(255,170,60,0.5)');
    glow.addColorStop(1, 'rgba(255,170,60,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(FIRE.x - 130, FIRE.y - 130, 260, 260);
    // Three tongues of flame, swaying.
    const flames = [
      { dx: -26, h: 62, w: 26 },
      { dx: 0, h: 88, w: 34 },
      { dx: 26, h: 58, w: 24 },
    ];
    for (const f of flames) {
      const sway = Math.sin(t * 3.1 + f.dx) * 5;
      ctx.fillStyle = PALETTE.fireMid;
      ctx.beginPath();
      ctx.moveTo(FIRE.x + f.dx - f.w / 2, FIRE.y + 26);
      ctx.quadraticCurveTo(FIRE.x + f.dx + sway - f.w, FIRE.y - f.h * 0.5, FIRE.x + f.dx + sway, FIRE.y - f.h * flick);
      ctx.quadraticCurveTo(FIRE.x + f.dx + sway + f.w, FIRE.y - f.h * 0.5, FIRE.x + f.dx + f.w / 2, FIRE.y + 26);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = PALETTE.fireCore;
    ctx.beginPath();
    ctx.ellipse(FIRE.x, FIRE.y - 8, 15, 30 * flick, 0, 0, Math.PI * 2);
    ctx.fill();
    // Logs under the fire.
    ctx.fillStyle = '#3a2412';
    ctx.fillRect(FIRE.x - 40, FIRE.y + 18, 80, 12);
    ctx.fillRect(FIRE.x - 34, FIRE.y + 30, 68, 10);
  }
}

/**
 * The table and the brass lantern on it. Unlit, the lantern is cold brass;
 * lit, it throws a warm pool of light across the table and the room.
 */
export function paintTableLantern(ctx, t, lit) {
  const { x, y, w, h } = TABLE;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + 12, y + 26, 18, h - 26);
  ctx.fillRect(x + w - 30, y + 26, 18, h - 26);
  const top = ctx.createLinearGradient(x, y, x, y + 30);
  top.addColorStop(0, PALETTE.wood);
  top.addColorStop(1, PALETTE.woodDark);
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 30, 6);
  ctx.fill();
  // The brass lantern: a little house of glass and brass.
  const lx = LANTERN.x;
  const ly = LANTERN.y;
  if (lit) {
    const glow = ctx.createRadialGradient(lx, ly + 20, 6, lx, ly + 20, 190);
    glow.addColorStop(0, 'rgba(255,205,110,0.55)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 190, ly - 170, 380, 380);
  }
  ctx.fillStyle = '#2a1c0e';
  ctx.beginPath();
  ctx.roundRect(lx - 30, ly - 6, 60, 52, 6);
  ctx.fill();
  ctx.fillStyle = lit ? `rgba(255,214,106,${0.92 + Math.sin(t * 9.1) * 0.05})` : '#3c3a33';
  ctx.beginPath();
  ctx.roundRect(lx - 22, ly + 2, 44, 36, 4);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(lx - 32, ly - 12, 64, 8);
  ctx.fillRect(lx - 32, ly + 44, 64, 8);
  ctx.beginPath();
  ctx.arc(lx, ly - 12, 10, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassBright;
  ctx.fillRect(lx - 2, ly - 24, 4, 12);
  // A small flame inside when it burns.
  if (lit) {
    ctx.fillStyle = PALETTE.fireCore;
    ctx.beginPath();
    ctx.ellipse(lx, ly + 20, 6, 12 + Math.sin(t * 11) * 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** The old sea chest: iron bands, a heavy lid, and — once opened — the chart. */
export function paintChest(ctx, open) {
  const { x, y, w, h } = CHEST;
  ctx.fillStyle = '#1a120a';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h + 6, w / 2 + 8, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  const body = ctx.createLinearGradient(x, y, x, y + h);
  body.addColorStop(0, '#7a5230');
  body.addColorStop(1, '#4c3018');
  ctx.fillStyle = body;
  if (open) {
    // Lid thrown open on its back hinge, standing up behind the chest body.
    ctx.save();
    ctx.translate(x + w / 2, y + 34);
    ctx.rotate(-0.06);
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 10, -96, w - 20, 96, 6);
    ctx.fill();
    ctx.fillStyle = '#2e2a26';
    ctx.fillRect(-w / 2 + 36, -96, 12, 96);
    ctx.fillRect(w / 2 - 48, -96, 12, 96);
    ctx.restore();
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.roundRect(x, y + 34, w, h - 34, 6);
    ctx.fill();
    // The chart, pale and waiting inside.
    ctx.fillStyle = '#e8d9a8';
    ctx.beginPath();
    ctx.roundRect(x + 34, y + 44, w - 68, h - 58, 4);
    ctx.fill();
    ctx.strokeStyle = '#7a5a2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 52, y + 96);
    ctx.quadraticCurveTo(x + 120, y + 60, x + 198, y + 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 198, y + 92, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#a33327';
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 8);
    ctx.fill();
    // The domed lid.
    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + 6, w / 2, 26, 0, Math.PI, 0);
    ctx.fill();
  }
  // Iron bands and the lock plate, closed or open alike.
  ctx.fillStyle = '#2e2a26';
  ctx.fillRect(x + 26, y, 14, h);
  ctx.fillRect(x + w - 40, y, 14, h);
  ctx.fillRect(x + w / 2 - 18, y + h / 2 - 6, 36, 26);
  ctx.fillStyle = open ? '#8a6d2f' : '#c9a13a';
  ctx.beginPath();
  ctx.arc(x + w / 2, y + h / 2 + 6, 7, 0, Math.PI * 2);
  ctx.fill();
}

/** The armchair by the fire — empty of a person; Bram sits in it separately. */
export function paintArmchair(ctx) {
  const cx = 985;
  const cy = 470;
  ctx.fillStyle = '#5a2e22';
  ctx.beginPath();
  ctx.roundRect(cx - 82, cy - 88, 164, 150, 22);
  ctx.fill();
  ctx.fillStyle = '#6d3a2a';
  ctx.beginPath();
  ctx.roundRect(cx - 66, cy - 74, 132, 70, 14);
  ctx.fill();
  ctx.fillStyle = '#4a251c';
  ctx.beginPath();
  ctx.roundRect(cx - 96, cy - 30, 26, 92, 10);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(cx + 70, cy - 30, 26, 92, 10);
  ctx.fill();
}

/** A soft dark vignette, so the eye rests on the middle of the room. */
export function paintVignette(ctx) {
  const g = ctx.createRadialGradient(
    CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.42,
    CANVAS_W / 2, CANVAS_H / 2, CANVAS_H * 0.95,
  );
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}
