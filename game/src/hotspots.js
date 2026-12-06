// The things in the room that answer back: the Brass Lantern, the Old Sea
// Chest, the Storm Window, and Old Bram himself. Each has a shape to click, a
// label to show, and a place on the floor for Mara to walk to before she uses
// it. Hovering one makes it glow; Tab steps through them in order.
import { WINDOW, LANTERN, CHEST, BRAM, PALETTE } from './config.js';

export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Brass Lantern',
    walkTo: 730,
    contains(x, y) {
      return x >= LANTERN.x - 6 && x <= LANTERN.x + LANTERN.w + 6
        && y >= LANTERN.y - 14 && y <= LANTERN.y + LANTERN.h + 6;
    },
    glowRect() {
      return { x: LANTERN.x - 12, y: LANTERN.y - 20, w: LANTERN.w + 24, h: LANTERN.h + 28 };
    },
  },
  {
    id: 'chest',
    label: 'Old Sea Chest',
    walkTo: 265,
    contains(x, y) {
      return x >= CHEST.x && x <= CHEST.x + CHEST.w && y >= CHEST.y && y <= CHEST.y + CHEST.h;
    },
    glowRect() {
      return { x: CHEST.x - 10, y: CHEST.y - 10, w: CHEST.w + 20, h: CHEST.h + 20 };
    },
  },
  {
    id: 'window',
    label: 'Storm Window',
    walkTo: 295,
    contains(x, y) {
      const dx = x - WINDOW.x;
      const dy = y - WINDOW.y;
      return dx * dx + dy * dy <= (WINDOW.r + 8) * (WINDOW.r + 8);
    },
    glowRect() {
      return { x: WINDOW.x - WINDOW.r - 8, y: WINDOW.y - WINDOW.r - 8, w: (WINDOW.r + 8) * 2, h: (WINDOW.r + 8) * 2 };
    },
  },
  {
    id: 'bram',
    label: 'Old Bram',
    walkTo: 880,
    contains(x, y) {
      return x >= BRAM.x - 85 && x <= BRAM.x + 85 && y >= BRAM.y - 130 && y <= BRAM.y + 70;
    },
    glowRect() {
      return { x: BRAM.x - 92, y: BRAM.y - 138, w: 184, h: 216 };
    },
  },
];

/** The hotspot under the point (x, y), or null when the room is bare there. */
export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    if (spot.contains(x, y)) return spot;
  }
  return null;
}

/** A warm halo around the hovered or keyboard-focused hotspot. */
export function drawHotspotGlow(ctx, spot, t) {
  const r = spot.glowRect();
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  ctx.save();
  ctx.strokeStyle = `rgba(255,210,110,${0.55 + pulse * 0.3})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 22;
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.w, r.h, 14);
  ctx.stroke();
  ctx.restore();
}

/** The floating label that says what the cursor is resting on. */
export function drawHoverLabel(ctx, spot, mouseX, mouseY) {
  const text = spot.label;
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  const lx = Math.min(Math.max(mouseX + 16, 8), ctx.canvas.width - w - 8);
  const ly = Math.max(mouseY - 34, 8);
  ctx.fillStyle = 'rgba(20,14,8,0.88)';
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 28, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassBright;
  ctx.fillText(text, lx + 12, ly + 20);
  ctx.restore();
}
