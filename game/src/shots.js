// The four staged screenshots (?shot=cover|play|solved|storm): each one sets the
// game to a real state the rules can reach, freezes the storm at a fixed moment,
// and paints it twice so a screenshot is the same frame every time.
//   cover  — the storm closing in, Bram's opening line, lamp still dark.
//   play   — the lamp lit, Mara at the lantern, Bram remembering the light.
//   solved — lamp lit, chest open, chart in hand, the ships turning home.
//   storm  — lightning whites the window while Bram warns of the gale.
import { createPuzzleState } from './puzzle.js';

const SHOT_NAMES = ['cover', 'play', 'solved', 'storm'];

/** The fixed clock each staged frame is painted at, so nothing flickers. */
export const SHOT_TIME = {
  cover: 6.0,
  play: 11.5,
  solved: 18.0,
  storm: 3.2,
};

/** The lightning flash (0..1) frozen into each staged frame. */
export const SHOT_FLASH = {
  cover: 0,
  play: 0,
  solved: 0,
  storm: 0.85,
};

/**
 * Put `game` into the named scene. Returns the info the screenshot runner logs:
 * which dialogue line is showing and what the puzzle state is.
 */
export function stageShot(name, game) {
  const scene = SHOT_NAMES.includes(name) ? name : 'cover';
  game.reset();
  if (scene === 'cover') {
    game.dialogue.say('Old Bram', 'The lamp’s dark, Mara. Ships out there are steering blind in this storm — and your grandfather’s chart is the only thing that can bring them home.');
    game.dialogue.shown = game.dialogue.line.text.length;
  } else if (scene === 'play') {
    game.puzzle.lanternLit = true;
    game.maraX = 730;
    game.dialogue.say('Old Bram', 'There’s the light! Your grandfather would be proud, girl. Now — his chart, in the old sea chest.');
    game.dialogue.shown = game.dialogue.line.text.length;
  } else if (scene === 'solved') {
    game.puzzle.lanternLit = true;
    game.puzzle.chestOpen = true;
    game.puzzle.chartFound = true;
    game.puzzle.won = true;
    game.inventory.add('chart');
    game.maraX = 295;
    game.dialogue.say('Mara', 'The lamp burns, the chart is true — the ships are turning for home!');
    game.dialogue.shown = game.dialogue.line.text.length;
  } else {
    game.dialogue.say('Old Bram', 'Listen to that wind! The gale’s coming straight off the sea — hold fast, girl, and mind the lamp.');
    game.dialogue.shown = game.dialogue.line.text.length;
  }
  return {
    shot: scene,
    lanternLit: game.puzzle.lanternLit,
    chestOpen: game.puzzle.chestOpen,
    chartFound: game.puzzle.chartFound,
    won: game.puzzle.won,
    speaker: game.dialogue.line ? game.dialogue.line.speaker : null,
  };
}
