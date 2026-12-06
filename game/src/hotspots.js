// Hotspots: the three usable things in the room (plus Bram), their glow,
// their labels, and the cursor that says what answers back. A hotspot
// that is hovered or keyboard-focused shimmers and names itself.
import { HOTSPOTS } from './config.js';

export const HOTSPOT_LIST = [HOTSPOTS.lantern, HOTSPOTS.chest, HOTSPOTS.window, HOTSPOTS.bram];

export function hotspotAt(px, py) {
  for (const spot of HOTSPOT_LIST) {
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) return spot;
  }
  return null;
}

/** Draw the shimmer and label for a hotspot the player is pointing at. */
export function drawHotspotGlow(ctx, spot, t, strong) {
  const pulse = 0.55 + Math.sin(t * 3) * 0.18 + (strong ? 0.25 : 0);
  ctx.save();
  ctx.strokeStyle = `rgba(240,208,96,${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 22;
  ctx.beginPath();
  ctx.roundRect(spot.x, spot.y, spot.w, spot.h, 16);
  ctx.stroke();
  ctx.setLineDash([]);
  // Its name, on a little tag above the hotspot.
  ctx.font = 'bold 15px Georgia, serif';
  const label = spot.label;
  const tw = ctx.measureText(label).width;
  const tx = Math.max(8, Math.min(1280 - tw - 36, spot.x + spot.w / 2 - tw / 2 - 14));
  const ty = Math.max(52, spot.y - 34);
  ctx.fillStyle = 'rgba(24,16,10,0.9)';
  ctx.beginPath();
  ctx.roundRect(tx, ty, tw + 28, 26, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(240,208,96,0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(tx, ty, tw + 28, 26, 8);
  ctx.stroke();
  ctx.fillStyle = '#f0d060';
  ctx.textAlign = 'left';
  ctx.fillText(label, tx + 14, ty + 18);
  ctx.restore();
}

/** When the game is idle, every hotspot breathes faintly so the player sees them. */
export function drawHotspotHints(ctx, state, t) {
  ctx.save();
  for (const spot of HOTSPOT_LIST) {
    const done =
      (spot.id === 'lantern' && state.lanternLit) ||
      (spot.id === 'chest' && state.chestOpen);
    if (done) continue;
    const pulse = 0.14 + Math.sin(t * 1.6 + spot.x) * 0.07;
    ctx.fillStyle = `rgba(240,208,96,${pulse})`;
    ctx.beginPath();
    ctx.roundRect(spot.x, spot.y, spot.w, spot.h, 16);
    ctx.fill();
  }
  ctx.restore();
}
