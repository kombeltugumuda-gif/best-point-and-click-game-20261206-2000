// The inventory strip: two objects at the start — the oil flask and the
// brass key — and the old chart joins them once the chest is opened.
// Click an item to hold it, click a hotspot to use it there; right-click
// or Esc puts it back.
import { INVENTORY_TOP, PALETTE } from './config.js';

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil Flask', hint: 'lamp oil' },
  key: { id: 'key', name: 'Brass Key', hint: 'fits the sea chest' },
  chart: { id: 'chart', name: 'Old Chart', hint: 'Gull Rock chart' },
};

const SLOT_W = 190;
const SLOT_H = 64;
const STRIP_Y = INVENTORY_TOP + 12;

/** Draw one item's little portrait inside its slot. */
function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'oil') {
    ctx.fillStyle = '#3f6b4f';
    ctx.beginPath();
    ctx.moveTo(-10, -14);
    ctx.lineTo(10, -14);
    ctx.lineTo(14, 10);
    ctx.lineTo(-14, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2c4a38';
    ctx.fillRect(-5, -22, 10, 10);
    ctx.fillStyle = '#d8b25e';
    ctx.fillRect(-5, -24, 10, 4);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, -10);
    ctx.lineTo(-7, 6);
    ctx.stroke();
  } else if (id === 'key') {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-6, -6, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 2);
    ctx.lineTo(18, 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(12, 12);
    ctx.lineTo(18, 6);
    ctx.moveTo(16, 16);
    ctx.lineTo(22, 10);
    ctx.stroke();
  } else {
    // The old chart, rolled and tied.
    ctx.fillStyle = PALETTE.parchment;
    ctx.beginPath();
    ctx.roundRect(-18, -10, 36, 20, 8);
    ctx.fill();
    ctx.strokeStyle = '#7a5a2e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-12, -4);
    ctx.quadraticCurveTo(0, -10, 12, -2);
    ctx.stroke();
    ctx.strokeStyle = '#a33327';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(0, 10);
    ctx.stroke();
  }
  ctx.restore();
}

export class Inventory {
  constructor() {
    this.items = [ITEMS.oil, ITEMS.key];
    this.selected = null; // the id of the item currently held, or null
  }

  has(id) {
    return this.items.some((item) => item.id === id);
  }

  add(id) {
    if (!this.has(id)) this.items.push(ITEMS[id]);
  }

  remove(id) {
    this.items = this.items.filter((item) => item.id !== id);
    if (this.selected === id) this.selected = null;
  }

  /** Slot rectangles, centred as a row at the bottom of the stage. */
  slots() {
    const total = this.items.length * (SLOT_W + 14) - 14;
    const startX = (1280 - total) / 2;
    return this.items.map((item, i) => ({
      item,
      x: startX + i * (SLOT_W + 14),
      y: STRIP_Y,
      w: SLOT_W,
      h: SLOT_H,
    }));
  }

  hitTest(px, py) {
    for (const slot of this.slots()) {
      if (px >= slot.x && px <= slot.x + slot.w && py >= slot.y && py <= slot.y + slot.h) return slot.item;
    }
    return null;
  }

  draw(ctx) {
    ctx.save();
    ctx.fillStyle = PALETTE.inventoryBg;
    ctx.fillRect(0, INVENTORY_TOP, 1280, 800 - INVENTORY_TOP);
    ctx.fillStyle = 'rgba(201,162,39,0.6)';
    ctx.fillRect(0, INVENTORY_TOP, 1280, 2);
    ctx.fillStyle = '#c9a35a';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('SATCHEL', 24, INVENTORY_TOP + 30);
    ctx.fillStyle = '#8a7a5e';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'right';
    const hint = this.selected
      ? `${ITEMS[this.selected].name} in hand — click something to use it`
      : 'click an object, then click where to use it';
    ctx.fillText(hint, 1256, INVENTORY_TOP + 30);
    for (const slot of this.slots()) {
      const held = this.selected === slot.item.id;
      ctx.fillStyle = held ? '#4a3416' : '#2c2013';
      ctx.beginPath();
      ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
      ctx.fill();
      ctx.strokeStyle = held ? PALETTE.gold : '#6b5426';
      ctx.lineWidth = held ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
      ctx.stroke();
      drawItemIcon(ctx, slot.item.id, slot.x + 32, slot.y + slot.h / 2);
      ctx.fillStyle = '#f0e2b8';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(slot.item.name, slot.x + 58, slot.y + 28);
      ctx.fillStyle = '#a89878';
      ctx.font = '12px Georgia, serif';
      ctx.fillText(slot.item.hint, slot.x + 58, slot.y + 48);
    }
    ctx.restore();
  }
}
