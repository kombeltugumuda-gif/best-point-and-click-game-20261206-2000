// The Last Light of Gull Rock — the game loop, input and wiring.
// Mara walks to what you click, then uses it; the cursor always says
// what answers back; Tab cycles the hotspots for keyboard players.
import { FLOOR_Y, HOTSPOTS, INVENTORY_TOP, PALETTE, STAGE_HEIGHT, STAGE_WIDTH, WALK_MAX_X, WALK_MIN_X } from './config.js';
import { drawRoom } from './paint.js';
import { drawBram, drawMara } from './character.js';
import { DialogueBox, bramLine } from './dialogue.js';
import { Inventory } from './inventory.js';
import { HOTSPOT_LIST, drawHotspotGlow, drawHotspotHints, hotspotAt } from './hotspots.js';
import { actOnHotspot, freshState, objectiveLine } from './puzzle.js';
import { stageShot } from './shots.js';

const WALK_SPEED = 260; // stage px per second
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
let lastObjective = '';

/** Keep the screen-reader status line in step with the current objective. */
function updateStatus() {
  const line = objectiveLine(game.state);
  if (line !== lastObjective) {
    lastObjective = line;
    statusEl.textContent = `The Last Light of Gull Rock. ${line}`;
  }
}

export const game = {
  state: freshState(),
  inventory: new Inventory(),
  dialogue: new DialogueBox(),
  maraX: 640,
  walkTarget: null,
  walkPhase: 0,
  facing: 1,
  pendingAction: null, // { hotspotId, useItem } run when Mara arrives
  followUp: null, // a second line shown after the first is dismissed
  hover: null,
  focusIndex: -1, // keyboard-focused hotspot, -1 = none
  mouse: { x: 0, y: 0, inside: false },
  t: 0,
  shotMode: null,
  shotT: 0,
  wonBannerT: 0,
};

function fitCanvas() {
  const scale = Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT);
  canvas.width = Math.floor(STAGE_WIDTH * scale);
  canvas.height = Math.floor(STAGE_HEIGHT * scale);
  canvas.style.width = `${canvas.width}px`;
  canvas.style.height = `${canvas.height}px`;
}

function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * STAGE_HEIGHT,
  };
}

function startWalkTo(spot, useItem) {
  game.pendingAction = { hotspotId: spot.id, useItem };
  game.walkTarget = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, spot.standX));
  game.facing = game.walkTarget >= game.maraX ? 1 : -1;
  game.dialogue.hide();
}

function runPendingAction() {
  const action = game.pendingAction;
  game.pendingAction = null;
  if (!action) return;
  const result = actOnHotspot(game.state, action.hotspotId, action.useItem);
  if (result.addItem) game.inventory.add(result.addItem);
  if (result.win) game.wonBannerT = game.t;
  game.followUp = result.followUp ?? null;
  game.inventory.selected = null;
  game.dialogue.show(result.line);
}

function dismissDialogue() {
  if (game.dialogue.open && !game.dialogue.done) {
    game.dialogue.skipToEnd();
    return;
  }
  if (game.followUp) {
    const next = game.followUp;
    game.followUp = null;
    game.dialogue.show(next);
    return;
  }
  game.dialogue.hide();
}

canvas.addEventListener('mousemove', (event) => {
  const p = toStage(event);
  game.mouse = { x: p.x, y: p.y, inside: true };
  game.hover = hotspotAt(p.x, p.y);
  game.focusIndex = -1;
  canvas.style.cursor = game.hover ? 'pointer' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  game.mouse.inside = false;
  game.hover = null;
  canvas.style.cursor = 'default';
});

canvas.addEventListener('click', (event) => {
  const p = toStage(event);
  if (game.dialogue.open) {
    dismissDialogue();
    return;
  }
  const item = game.inventory.hitTest(p.x, p.y);
  if (item) {
    game.inventory.selected = game.inventory.selected === item.id ? null : item.id;
    return;
  }
  const spot = hotspotAt(p.x, p.y);
  if (spot) {
    startWalkTo(spot, game.inventory.selected);
    return;
  }
  if (p.y > INVENTORY_TOP) return;
  // Clicking the floor: Mara walks there, nothing more.
  game.walkTarget = Math.max(WALK_MIN_X, Math.min(WALK_MAX_X, p.x));
  game.facing = game.walkTarget >= game.maraX ? 1 : -1;
  game.pendingAction = null;
});

canvas.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  game.inventory.selected = null;
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    game.inventory.selected = null;
    if (game.dialogue.open) dismissDialogue();
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    game.focusIndex = (game.focusIndex + 1) % HOTSPOT_LIST.length;
    game.hover = HOTSPOT_LIST[game.focusIndex];
    return;
  }
  if (event.key === 'Enter' && game.focusIndex >= 0) {
    startWalkTo(HOTSPOT_LIST[game.focusIndex], game.inventory.selected);
    return;
  }
  if (event.key === ' ') {
    if (game.dialogue.open) {
      event.preventDefault();
      dismissDialogue();
    }
    return;
  }
  if (event.key === '1' || event.key === '2' || event.key === '3') {
    const slot = game.inventory.items[Number(event.key) - 1];
    if (slot) game.inventory.selected = game.inventory.selected === slot.id ? null : slot.id;
    return;
  }
  if ((event.key === 'r' || event.key === 'R') && game.state.won) restart();
});

function restart() {
  game.state = freshState();
  game.inventory = new Inventory();
  game.dialogue = new DialogueBox();
  game.maraX = 640;
  game.walkTarget = null;
  game.walkPhase = 0;
  game.facing = 1;
  game.pendingAction = null;
  game.followUp = null;
  game.wonBannerT = 0;
  game.dialogue.show(bramLine(0));
}

function drawTitleBar() {
  ctx.save();
  ctx.fillStyle = 'rgba(12,8,5,0.85)';
  ctx.fillRect(0, 0, STAGE_WIDTH, 46);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE LAST LIGHT OF GULL ROCK', 24, 30);
  ctx.fillStyle = '#d8c9a0';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(objectiveLine(game.state), 1256, 29);
  ctx.restore();
}

function drawWinBanner() {
  if (!game.state.won) return;
  const age = game.t - game.wonBannerT;
  const alpha = Math.min(1, age * 2);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = 'rgba(12,8,5,0.72)';
  ctx.fillRect(0, 250, STAGE_WIDTH, 150);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 250, STAGE_WIDTH, 150);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS LIT', 640, 312);
  ctx.fillStyle = '#f4e8c8';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('Gull Rock is safe tonight.  —  press R to play again', 640, 356);
  ctx.restore();
}

function drawFrame() {
  const t = game.shotMode ? game.shotT : game.t;
  ctx.save();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const scale = canvas.width / STAGE_WIDTH;
  ctx.scale(scale, scale);
  drawRoom(ctx, game.state, t);
  drawHotspotHints(ctx, game.state, t);
  drawBram(ctx, game.state, t);
  drawMara(ctx, game.maraX, game.walkPhase, game.facing, t);
  const focus = game.focusIndex >= 0 ? HOTSPOT_LIST[game.focusIndex] : game.hover;
  if (focus) drawHotspotGlow(ctx, focus, t, game.focusIndex >= 0);
  drawTitleBar();
  game.dialogue.draw(ctx);
  game.inventory.draw(ctx);
  drawWinBanner();
  // A whisper of the controls, for first-time players.
  if (!game.state.lanternLit && game.state.moves === 0 && !game.dialogue.open) {
    ctx.fillStyle = 'rgba(244,232,200,0.85)';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Click the lantern, the chest, the window — or old Bram. Tab cycles, Enter uses.', 640, 552);
  }
  ctx.restore();
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.shotMode) {
    game.t += dt;
    if (game.walkTarget !== null) {
      const dx = game.walkTarget - game.maraX;
      const step = WALK_SPEED * dt;
      if (Math.abs(dx) <= step) {
        game.maraX = game.walkTarget;
        game.walkTarget = null;
        runPendingAction();
      } else {
        game.maraX += Math.sign(dx) * step;
        game.walkPhase += dt * 9;
      }
    }
    if (game.dialogue.open && !game.dialogue.done && (now | 0) % 2 === 0) game.dialogue.tick();
  }
  updateStatus();
  drawFrame();
  requestAnimationFrame(loop);
}

function boot() {
  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    game.shotMode = shot;
    const staged = stageShot(shot, game);
    game.shotT = staged.t;
    game.t = staged.t;
    drawFrame();
    window.__shotReady = true;
    window.__shotInfo = { shot, lanternLit: game.state.lanternLit, chestOpen: game.state.chestOpen, won: game.state.won };
    return;
  }
  game.dialogue.show(bramLine(0));
  window.__game = game; // for play-testing: read state, never part of the game
  requestAnimationFrame(loop);
}

boot();
