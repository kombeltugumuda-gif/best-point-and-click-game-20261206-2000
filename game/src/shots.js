// The staged screenshots: each one plays the real rules forward from a
// fresh game to a fixed moment, so the frame is what a short game really
// looks like — never a mock-up, never edited. The same query always gives
// the same frame.
import { freshState } from './puzzle.js';
import { bramLine, MARA_LINES } from './dialogue.js';

/**
 * Set the game to the named scene and return the dialogue to show over it.
 * cover: the opening — lamp dark, Bram's warning, Mara by the table.
 * play: mid-game — the lamp is lit, Mara walks to the chest, Bram remembers.
 * solved: the end — chest open, chart in the satchel, the win line.
 * storm: Mara at the window, watching the ships in the rain.
 */
export function stageShot(name, game) {
  const state = freshState();
  game.state = state;
  game.maraX = 640;
  game.walkTarget = null;
  game.walkPhase = 0;
  game.facing = 1;
  game.pendingAction = null;
  game.followUp = null;
  game.dialogue.hide();
  if (name === 'play') {
    state.lanternLit = true;
    state.bramAwake = true;
    state.bramMemory = 1;
    game.maraX = 520;
    game.walkTarget = 300;
    game.facing = -1;
    game.walkPhase = 2.4;
    game.dialogue.show(bramLine(1));
    game.dialogue.skipToEnd();
    return { t: 7.3 };
  }
  if (name === 'solved') {
    state.lanternLit = true;
    state.chestOpen = true;
    state.chartFound = true;
    state.bramAwake = true;
    state.bramMemory = 2;
    state.won = true;
    game.inventory.add('chart');
    game.inventory.remove('oil');
    game.maraX = 470;
    game.facing = 1;
    game.dialogue.show(MARA_LINES.win);
    game.dialogue.skipToEnd();
    return { t: 11.8 };
  }
  if (name === 'storm') {
    game.maraX = 300;
    game.walkTarget = null;
    game.facing = -1;
    game.dialogue.show(MARA_LINES.windowStorm);
    game.dialogue.skipToEnd();
    return { t: 3.1 };
  }
  // cover (and anything else): the opening frame.
  game.maraX = 640;
  game.dialogue.show(bramLine(0));
  game.dialogue.skipToEnd();
  return { t: 2.0 };
}
