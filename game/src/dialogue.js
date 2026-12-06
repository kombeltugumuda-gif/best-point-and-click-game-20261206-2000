// Dialogue: every line the game speaks, and Bram's memory — the old
// sailor's answers change with what Mara has already done, so the scene
// is worth re-reading after each step of the puzzle.
import { PALETTE } from './config.js';

// Bram remembers: 0 = lamp still dark, 1 = lamp lit, 2 = chart found.
export function bramLine(memory) {
  if (memory >= 2) {
    return {
      speaker: 'Old Bram',
      text: 'There it is — every rock and reef of Gull Rock, drawn by your grandfather\u2019s own hand. The light is lit, the chart is found. We\u2019ll see those ships home yet.',
    };
  }
  if (memory === 1) {
    return {
      speaker: 'Old Bram',
      text: 'Ah — there\u2019s the light! Now the chest, girl. Your grandfather\u2019s chart is inside, and the brass key by the door fits it.',
    };
  }
  return {
    speaker: 'Old Bram',
    text: 'Storm\u2019s coming, Mara. Light the lamp, or the ships out there won\u2019t see Gull Rock tonight. The oil flask is in your satchel.',
  };
}

export const MARA_LINES = {
  lanternDark: {
    speaker: 'Mara',
    text: 'The lamp is dark. It needs oil before the storm takes the ships — the flask in my satchel should do it.',
  },
  lanternLit: {
    speaker: 'Mara',
    text: 'The lamp burns bright. Its light will reach the ships now — if the storm lets them see it.',
  },
  chestLocked: {
    speaker: 'Mara',
    text: 'Locked tight. Grandfather\u2019s chest — the brass key by the door should fit it.',
  },
  chestOpen: {
    speaker: 'Mara',
    text: 'Grandfather\u2019s chart — every rock and reef of Gull Rock, drawn by hand. This is what the ships need.',
  },
  windowStorm: {
    speaker: 'Mara',
    text: 'The sea is wild tonight. Three ships are out there, counting on our light to find the rocks.',
  },
  windowLit: {
    speaker: 'Mara',
    text: 'Through the rain I can see the first ship turning toward the light. It works, Bram — it works!',
  },
  useOil: {
    speaker: 'Mara',
    text: 'Oil in the lamp, wick trimmed… there. Burn bright, little lantern.',
  },
  useKey: {
    speaker: 'Mara',
    text: 'The key turns — after all these years, it still turns. Open, old chest.',
  },
  wrongUse: {
    speaker: 'Mara',
    text: 'That won\u2019t help here. The story knows what it needs — oil for the lamp, a key for the chest.',
  },
  win: {
    speaker: 'Mara',
    text: 'The light is lit and the chart is found. Gull Rock is safe tonight.',
  },
};

/** The dialogue box: parchment, a speaker name, and a typewriter reveal. */
export class DialogueBox {
  constructor() {
    this.line = null;
    this.shown = 0;
    this.done = true;
  }

  show(line) {
    this.line = line;
    this.shown = 0;
    this.done = false;
  }

  hide() {
    this.line = null;
    this.done = true;
  }

  get open() {
    return this.line !== null;
  }

  /** Advance the typewriter; returns true when the line is fully shown. */
  tick() {
    if (!this.line || this.done) return true;
    this.shown += 1;
    if (this.shown >= this.line.text.length) {
      this.shown = this.line.text.length;
      this.done = true;
    }
    return this.done;
  }

  skipToEnd() {
    if (this.line) {
      this.shown = this.line.text.length;
      this.done = true;
    }
  }

  draw(ctx) {
    if (!this.line) return;
    const x = 90;
    const y = 570;
    const w = 1100;
    const h = 118;
    ctx.save();
    ctx.fillStyle = PALETTE.dialogueBg;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.stroke();
    // Speaker tab.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.roundRect(x + 18, y - 16, 150, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#241505';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.line.speaker.toUpperCase(), x + 93, y + 5);
    // The line itself, wrapped and typed out.
    ctx.fillStyle = '#f4e8c8';
    ctx.font = '21px Georgia, serif';
    ctx.textAlign = 'left';
    const text = this.line.text.slice(0, this.shown);
    const words = text.split(' ');
    let line = '';
    let ly = y + 44;
    for (const word of words) {
      const test = line === '' ? word : `${line} ${word}`;
      if (ctx.measureText(test).width > w - 60 && line !== '') {
        ctx.fillText(line, x + 30, ly);
        line = word;
        ly += 28;
      } else {
        line = test;
      }
    }
    ctx.fillText(line, x + 30, ly);
    if (this.done) {
      ctx.fillStyle = PALETTE.gold;
      ctx.font = '14px Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText('click to continue  ▸', x + w - 20, y + h - 12);
    }
    ctx.restore();
  }
}
