// Boot and the one loop: Mara walks where you click, the storm moves outside,
// the fire flickers, and every click opens a line in the parchment box.
// ?seed=N fixes the storm's pattern. ?shot=cover|play|solved|storm (with
// &seed=N) stages that scene instead of running the loop, paints it twice, and
// sets window.__shotReady for a screenshot.
import {
  CANVAS_W, CANVAS_H, FLOOR_Y, WALK_SPEED, WINDOW, SATCHEL,
  DIALOGUE_BOX, PALETTE,
} from './config.js';
import { createRandom } from './rng.js';
import {
  paintWall, paintFloor, paintWindow, paintFireplace, paintTableLantern,
  paintChest, paintArmchair, paintVignette,
} from './paint.js';
import { drawMara, drawBram } from './character.js';
import { createDialogue, drawDialogue } from './dialogue.js';
import { createInventory, drawInventory, slotAt, ITEM_DEFS } from './inventory.js';
import { HOTSPOTS, hotspotAt, drawHotspotGlow, drawHoverLabel } from './hotspots.js';
import { createPuzzleState, inspectLine, useItemOn, useWindowByHand } from './puzzle.js';
import { stageShot, SHOT_TIME, SHOT_FLASH } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const INTRO = 'The lamp’s dark, Mara. Ships out there are steering blind in this storm — and your grandfather’s chart is the only thing that can bring them home.';

const game = {
  puzzle: createPuzzleState(),
  dialogue: createDialogue(),
  inventory: createInventory(),
  rng: createRandom(seed),
  maraX: 620,
  maraDir: -1,
  walkTarget: null,
  walkPhase: 0,
  pending: null,
  hover: null,
  focusIndex: -1,
  mouse: { x: 0, y: 0, inside: false },
  time: 0,
  flash: 0,
  nextFlashIn: 5,
  beamAngle: 0,
  reset() {
    this.puzzle = createPuzzleState();
    this.dialogue = createDialogue();
    this.inventory = createInventory();
    this.maraX = 620;
    this.maraDir = -1;
    this.walkTarget = null;
    this.walkPhase = 0;
    this.pending = null;
    this.hover = null;
    this.focusIndex = -1;
    this.flash = 0;
    this.nextFlashIn = 5;
  },
};

/** Mara sets off toward a hotspot; when she arrives, the pending use happens. */
function walkToUse(spot) {
  game.walkTarget = spot.walkTo;
  game.pending = { spot, item: game.inventory.selected };
}

/** The walk is done: inspect with empty hands, or use the held object. */
function arrive() {
  const { spot, item } = game.pending;
  game.pending = null;
  let line;
  let followUp = null;
  if (item) {
    const result = useItemOn(item, spot.id, game.puzzle);
    line = result.line;
    followUp = result.followUp ?? null;
    if (result.ok && spot.id === 'chest') game.inventory.add('chart');
    if (result.ok) game.inventory.deselect();
  } else if (spot.id === 'window') {
    line = useWindowByHand(game.puzzle);
  } else {
    line = inspectLine(spot.id, game.puzzle);
  }
  game.dialogue.say(line.speaker, line.text);
  if (followUp) game.dialogue.say(followUp.speaker, followUp.text);
  announce(`${line.speaker}: ${line.text}`);
  if (game.puzzle.won) announce('The ships are coming home. Press R to play again.');
}

function announce(message) {
  status.textContent = message;
}

/** One frame of the living room: storm, fire, walking, typing. */
function update(dt) {
  game.time += dt;
  game.dialogue.update(dt);
  // The lighthouse beam sweeps slowly across the sea.
  game.beamAngle = -0.85 + ((Math.sin(game.time * 0.22) + 1) / 2) * 1.7;
  // Lightning: a strike every few seconds, fading fast.
  game.nextFlashIn -= dt;
  if (game.nextFlashIn <= 0) {
    game.flash = 1;
    game.nextFlashIn = 4 + game.rng.range(0, 7);
  }
  game.flash = Math.max(0, game.flash - dt * 5);
  // Mara walks toward her target, then does what she came to do.
  if (game.walkTarget !== null) {
    const dx = game.walkTarget - game.maraX;
    if (Math.abs(dx) < 3) {
      game.maraX = game.walkTarget;
      game.walkTarget = null;
      game.walkPhase = 0;
      if (game.pending) arrive();
    } else {
      game.maraDir = dx > 0 ? 1 : -1;
      game.maraX += Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
      game.walkPhase += dt * 9;
    }
  }
}

/** Paint the whole room at time `t` with lightning `flash`. */
function render(t, flash) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  paintWall(ctx);
  paintWindow(ctx, t, flash, game.beamAngle);
  paintFireplace(ctx, t, true);
  paintFloor(ctx, t);
  paintArmchair(ctx);
  paintChest(ctx, game.puzzle.chestOpen);
  paintTableLantern(ctx, t, game.puzzle.lanternLit);
  const walking = game.walkTarget !== null;
  drawMara(ctx, game.maraX, game.maraDir, walking ? game.walkPhase : 0, game.puzzle.lanternLit);
  const bramAwake = game.dialogue.open && game.dialogue.line !== null && game.dialogue.line.speaker === 'Old Bram';
  drawBram(ctx, 985, 505, bramAwake, t);
  // The hovered or Tab-focused hotspot glows, and the cursor says its name.
  const lit = game.hover;
  if (lit) drawHotspotGlow(ctx, lit, t);
  if (lit && game.mouse.inside && !game.dialogue.open) drawHoverLabel(ctx, lit, game.mouse.x, game.mouse.y);
  drawInventory(ctx, game.inventory);
  drawDialogue(ctx, game.dialogue);
  if (game.puzzle.won) {
    ctx.save();
    ctx.fillStyle = 'rgba(20,14,6,0.82)';
    ctx.beginPath();
    ctx.roundRect(280, 36, 720, 64, 12);
    ctx.fill();
    ctx.strokeStyle = PALETTE.winGold;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.winGold;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('THE SHIPS ARE COMING HOME', CANVAS_W / 2, 78);
    ctx.restore();
    ctx.save();
    ctx.fillStyle = 'rgba(240,220,170,0.9)';
    ctx.font = 'italic 17px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Press R to play again', CANVAS_W / 2, 128);
    ctx.restore();
  }
  paintVignette(ctx);
}

/** Canvas pixels from a mouse event's client pixels. */
function toCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CANVAS_W,
    y: ((event.clientY - rect.top) / rect.height) * CANVAS_H,
  };
}

function onClick(event) {
  const { x, y } = toCanvas(event);
  // While a line is showing, a click belongs to the parchment box.
  if (game.dialogue.open) {
    game.dialogue.click();
    return;
  }
  if (game.puzzle.won) return;
  // The satchel strip: pick an object up or put it back.
  if (y >= SATCHEL.y) {
    const slot = slotAt(game.inventory, x, y);
    if (slot >= 0) {
      const id = game.inventory.items[slot];
      game.inventory.select(id);
      announce(game.inventory.selected ? `Holding the ${ITEM_DEFS[id].name}.` : `Put the ${ITEM_DEFS[id].name} back.`);
    }
    return;
  }
  const spot = hotspotAt(x, y);
  if (spot) {
    walkToUse(spot);
    return;
  }
  // Bare floor: Mara just walks there.
  if (y > FLOOR_Y - 40 && y < SATCHEL.y) {
    game.walkTarget = Math.max(60, Math.min(CANVAS_W - 60, x));
    game.pending = null;
  }
}

function onMove(event) {
  const { x, y } = toCanvas(event);
  game.mouse = { x, y, inside: true };
  if (game.dialogue.open || game.puzzle.won) {
    game.hover = null;
    return;
  }
  game.hover = hotspotAt(x, y);
  game.focusIndex = -1;
  canvas.style.cursor = game.hover ? 'pointer' : 'default';
}

function onKey(event) {
  if (event.key === 'Tab') {
    event.preventDefault();
    game.focusIndex = (game.focusIndex + 1) % HOTSPOTS.length;
    game.hover = HOTSPOTS[game.focusIndex];
    canvas.style.cursor = 'pointer';
    announce(`Focused: ${game.hover.label}. Press Enter to use it.`);
    return;
  }
  if (event.key === 'Enter' && game.focusIndex >= 0 && !game.dialogue.open && !game.puzzle.won) {
    walkToUse(HOTSPOTS[game.focusIndex]);
    return;
  }
  if (event.key === 'Escape') {
    game.inventory.deselect();
    game.focusIndex = -1;
    return;
  }
  if (event.key === 'r' || event.key === 'R') {
    if (game.puzzle.won) {
      game.reset();
      game.dialogue.say('Old Bram', INTRO);
      announce('A new night at Gull Rock. The lamp is dark again.');
    }
    return;
  }
  if (event.key >= '1' && event.key <= '3') {
    const index = Number(event.key) - 1;
    const id = game.inventory.items[index];
    if (id) {
      game.inventory.select(id);
      announce(game.inventory.selected ? `Holding the ${ITEM_DEFS[id].name}.` : `Put the ${ITEM_DEFS[id].name} back.`);
    }
  }
}

function runShot(name) {
  const info = stageShot(name, game);
  game.beamAngle = -0.35;
  const t = SHOT_TIME[info.shot];
  const flash = SHOT_FLASH[info.shot];
  let painted = 0;
  function paint() {
    render(t, flash);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else {
      window.__shotReady = true;
      window.__shotInfo = info;
    }
  }
  requestAnimationFrame(paint);
}

function runGame() {
  game.dialogue.say('Old Bram', INTRO);
  announce('The Last Light of Gull Rock. Old Bram is speaking — click to continue.');
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    render(game.time, game.flash);
  }
  requestAnimationFrame(frame);
}

// The debug handle the playtest reads: puzzle state, dialogue, satchel, Mara.
window.__game = {
  get state() { return game.puzzle; },
  get dialogue() { return game.dialogue; },
  get inventory() { return game.inventory; },
  get maraX() { return game.maraX; },
  get hover() { return game.hover; },
  get won() { return game.puzzle.won; },
};

canvas.addEventListener('click', onClick);
canvas.addEventListener('mousemove', onMove);
canvas.addEventListener('mouseleave', () => {
  game.mouse.inside = false;
  game.hover = null;
});
window.addEventListener('keydown', onKey);

if (shot) runShot(shot);
else runGame();
