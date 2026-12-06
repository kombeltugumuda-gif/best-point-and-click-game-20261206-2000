// The parchment dialogue box: every click in the cottage opens a line here,
// typed out letter by letter. A click while a line is typing finishes it at
// once; the next click puts it away — and if a follow-up line is waiting, it
// opens in its place, so Bram can answer what Mara just did.
import { DIALOGUE_BOX, TYPE_SPEED, PALETTE } from './config.js';

/** A line is { speaker, text }. Speakers are 'Mara' or 'Old Bram'. */
export function createDialogue() {
  return {
    open: false,
    line: null,
    shown: 0,
    queue: [],
    /** Open a line now, or queue it behind the one already showing. */
    say(speaker, text) {
      if (this.open) {
        this.queue.push({ speaker, text });
        return;
      }
      this.line = { speaker, text };
      this.shown = 0;
      this.open = true;
    },
    /** Advance the typewriter by `dt` seconds. */
    update(dt) {
      if (!this.open || !this.line) return;
      this.shown = Math.min(this.line.text.length, this.shown + TYPE_SPEED * dt);
    },
    get typing() {
      return this.open && this.line !== null && this.shown < this.line.text.length;
    },
    /** A click on the box: finish the typing, or dismiss and open the next line. */
    click() {
      if (!this.open) return false;
      if (this.typing) {
        this.shown = this.line.text.length;
        return true;
      }
      this.open = false;
      this.line = null;
      const next = this.queue.shift();
      if (next) {
        this.line = next;
        this.shown = 0;
        this.open = true;
      }
      return true;
    },
    /** The text typed so far, for drawing. */
    visibleText() {
      if (!this.line) return '';
      return this.line.text.slice(0, Math.floor(this.shown));
    },
  };
}

/** Wrap a line of dialogue to fit the parchment box, three lines at most. */
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const trial = current === '' ? word : `${current} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && current !== '') {
      lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current !== '') lines.push(current);
  return lines.slice(0, 3);
}

/** Draw the parchment box and the line inside it, with a "click" hint. */
export function drawDialogue(ctx, dialogue) {
  if (!dialogue.open || !dialogue.line) return;
  const box = DIALOGUE_BOX;
  ctx.save();
  ctx.fillStyle = 'rgba(10,8,6,0.55)';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const g = ctx.createLinearGradient(box.x, box.y, box.x, box.y + box.h);
  g.addColorStop(0, PALETTE.parchment);
  g.addColorStop(1, '#d9c48d');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 3;
  ctx.stroke();
  // The speaker's name, in small capitals above the line.
  ctx.fillStyle = '#6d4a1e';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(dialogue.line.speaker.toUpperCase(), box.x + 26, box.y + 30);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '20px Georgia, serif';
  const lines = wrapText(ctx, dialogue.visibleText(), box.w - 52);
  lines.forEach((line, i) => {
    ctx.fillText(line, box.x + 26, box.y + 62 + i * 27);
  });
  // The little hint, so nobody waits wondering what to do.
  ctx.fillStyle = 'rgba(46,33,24,0.55)';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText(dialogue.typing ? 'click to finish…' : 'click to continue…', box.x + box.w - 150, box.y + box.h - 14);
  ctx.restore();
}
