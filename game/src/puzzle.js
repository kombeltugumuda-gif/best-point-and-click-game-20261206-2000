// The puzzle: one small story told in three steps, each solved from the
// story rather than by combining everything with everything. Oil lights
// the lamp, the key opens the chest, the chart and the light together
// save the ships. Bram remembers each step and answers differently.
import { MARA_LINES, bramLine } from './dialogue.js';

/** A fresh game: lamp dark, chest locked, Bram asleep, ships in danger. */
export function freshState() {
  return {
    lanternLit: false,
    chestOpen: false,
    chartFound: false,
    bramAwake: false,
    won: false,
    bramMemory: 0,
    moves: 0,
  };
}

/**
 * What happens when Mara arrives at a hotspot. `useItem` is the id of the
 * inventory item held, or null. Returns the dialogue line to show.
 */
export function actOnHotspot(state, hotspotId, useItem) {
  state.moves += 1;
  if (hotspotId === 'lantern') {
    if (useItem === 'oil' && !state.lanternLit) {
      state.lanternLit = true;
      state.bramAwake = true;
      state.bramMemory = 1;
      return { line: MARA_LINES.useOil, followUp: bramLine(1) };
    }
    if (useItem) return { line: MARA_LINES.wrongUse };
    if (state.lanternLit) {
      if (state.chartFound && !state.won) {
        state.won = true;
        return { line: MARA_LINES.win, win: true };
      }
      return { line: MARA_LINES.lanternLit };
    }
    return { line: MARA_LINES.lanternDark };
  }
  if (hotspotId === 'chest') {
    if (useItem === 'key' && !state.chestOpen) {
      state.chestOpen = true;
      state.chartFound = true;
      state.bramMemory = 2;
      return { line: MARA_LINES.useKey, followUp: MARA_LINES.chestOpen, addItem: 'chart' };
    }
    if (useItem) return { line: MARA_LINES.wrongUse };
    if (state.chestOpen) return { line: MARA_LINES.chestOpen };
    return { line: MARA_LINES.chestLocked };
  }
  if (hotspotId === 'window') {
    if (useItem) return { line: MARA_LINES.wrongUse };
    if (state.chartFound && !state.won) {
      state.won = true;
      return { line: MARA_LINES.win, win: true };
    }
    return { line: state.lanternLit ? MARA_LINES.windowLit : MARA_LINES.windowStorm };
  }
  if (hotspotId === 'bram') {
    if (useItem) return { line: MARA_LINES.wrongUse };
    if (!state.lanternLit) state.bramAwake = true;
    return { line: bramLine(state.bramMemory) };
  }
  return { line: MARA_LINES.windowStorm };
}

/** The objective line in the title bar, so the player always knows the goal. */
export function objectiveLine(state) {
  if (state.won) return 'Gull Rock is safe tonight — the light is lit and the chart is found.';
  if (state.chartFound) return 'The chart is found — light the lamp, or look out at the sea.';
  if (state.lanternLit) return 'The lamp burns! Now open the old sea chest — the brass key fits it.';
  return 'Light the brass lantern before the storm takes the ships.';
}
