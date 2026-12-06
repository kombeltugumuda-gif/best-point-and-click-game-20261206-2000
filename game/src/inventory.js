// Mara's satchel: the strip along the bottom of the screen. She starts with
// an Oil Flask and a Brass Key; her grandfather's chart joins them once the sea
// chest is opened. Click an object to hold it, click it again (or press Esc) to
// put it back. Keys 1, 2 and 3 pick the objects in order.
import { SATCHEL, SLOT_SIZE, SLOT_X, SLOT_Y, PALETTE } from './config.js';

export const ITEM_DEFS = {
  oil: { name: 'Oil Flask', key: '1', hint: 'lamp oil, for the brass lantern' },
  key: { name: 'Brass Key', key: '2', hint: 'heavy, salt-worn, grandfather’s key' },
  chart: { name: 'Grandfather’s Chart', key: '3', hint: 'the safe course through the rocks' },
};

export function createInventory() {
  return {
    items: ['oil', 'key'],
    selected: null,
    select(id) {
      if (!this.items.includes(id)) return false;
      this.selected = this.selected === id ? null : id;
      return true;
    },
    deselect() {
      this.selected = null;
    },
    add(id) {
      if (!this.items.includes(id)) this.items.push(id);
    },
    has(id) {
      return this.items.includes(id);
    },
  };
}

/** The slot rectangle for the item at `index` (0-based, in satchel order). */
export function slotRect(index) {
  const ids = ['oil', 'key', 'chart'];
  const cx = SLOT_X[ids[index]];
  return { x: cx - SLOT_SIZE / 2, y: SLOT_Y - SLOT_SIZE / 2, w: SLOT_SIZE, h: SLOT_SIZE };
}

/** Which satchel slot, if any, holds the point (x, y); -1 when none. */
export function slotAt(inventory, x, y) {
  for (let i = 0; i < inventory.items.length; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

/** Draw one small icon for an item, in canvas shapes. */
function drawIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'oil') {
    // A squat flask with a cork, half full of oil.
    ctx.fillStyle = '#2f6d4a';
    ctx.beginPath();
    ctx.roundRect(-13, -8, 26, 26, 8);
    ctx.fill();
    ctx.fillStyle = '#8a5a20';
    ctx.fillRect(-5, -20, 10, 12);
    ctx.fillStyle = 'rgba(255,220,120,0.85)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 8, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'key') {
    // A brass key: ring, shaft, and two teeth.
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-10, 0, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(13, 0);
    ctx.lineTo(13, 9);
    ctx.moveTo(20, 0);
    ctx.lineTo(20, 9);
    ctx.stroke();
  } else {
    // The chart: a rolled parchment with a red X.
    ctx.fillStyle = '#e8d9a8';
    ctx.beginPath();
    ctx.roundRect(-16, -14, 32, 28, 3);
    ctx.fill();
    ctx.strokeStyle = '#7a5a2a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-10, 6);
    ctx.quadraticCurveTo(0, -6, 10, 4);
    ctx.stroke();
    ctx.strokeStyle = '#a33327';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(6, -8);
    ctx.lineTo(12, -2);
    ctx.moveTo(12, -8);
    ctx.lineTo(6, -2);
    ctx.stroke();
  }
  ctx.restore();
}

/** Draw the satchel strip: dark wood, slots with names beneath, and a readout
 *  of the object Mara is holding (or a hint when her hands are empty). */
export function drawInventory(ctx, inventory) {
  const strip = SATCHEL;
  ctx.save();
  ctx.fillStyle = '#171008';
  ctx.fillRect(0, strip.y, ctx.canvas.width, strip.h);
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(0, strip.y, ctx.canvas.width, 4);
  ctx.fillStyle = 'rgba(240,220,170,0.6)';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('Mara’s satchel', 24, strip.y + 30);
  inventory.items.forEach((id, i) => {
    const r = slotRect(i);
    const held = inventory.selected === id;
    ctx.fillStyle = held ? '#5a3d1c' : '#241a0e';
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.strokeStyle = held ? PALETTE.brassBright : '#6b4a2c';
    ctx.lineWidth = held ? 3 : 2;
    ctx.stroke();
    drawIcon(ctx, id, r.x + r.w / 2, r.y + r.h / 2 - 8);
    ctx.fillStyle = held ? PALETTE.brassBright : 'rgba(240,220,170,0.75)';
    ctx.font = `${held ? 'bold ' : ''}12px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText(ITEM_DEFS[id].key, r.x + r.w / 2, r.y + r.h - 5);
    // The object's short name, centred under its slot.
    ctx.fillStyle = held ? PALETTE.brassBright : 'rgba(240,220,170,0.75)';
    ctx.font = '12px Georgia, serif';
    ctx.fillText(id === 'chart' ? 'Chart' : ITEM_DEFS[id].name, r.x + r.w / 2, strip.y + strip.h - 8);
    ctx.textAlign = 'left';
  });
  // The readout: what she holds, and what it is for.
  const heldId = inventory.selected;
  ctx.fillStyle = 'rgba(240,220,170,0.85)';
  ctx.font = 'bold 15px Georgia, serif';
  if (heldId) {
    ctx.fillText(`Holding: ${ITEM_DEFS[heldId].name}`, 800, strip.y + 34);
    ctx.fillStyle = 'rgba(240,220,170,0.55)';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText(ITEM_DEFS[heldId].hint, 800, strip.y + 56);
  } else {
    ctx.fillStyle = 'rgba(240,220,170,0.55)';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('Click an object to hold it, then click where to use it.', 800, strip.y + 34);
    ctx.fillText('Keys 1 / 2 / 3 pick objects · Esc puts one back · Tab finds hotspots.', 800, strip.y + 56);
  }
  ctx.restore();
}
