// The puzzle of Gull Rock, solved from the story, not by trying everything on
// everything: oil belongs in the lantern, the key belongs in the chest, and the
// chart belongs at the storm window — but only once the lamp burns, so the ships
// can see the light the chart was drawn for. Wrong pairings are refused with a
// line that fits, never with silence.
export function createPuzzleState() {
  return {
    lanternLit: false,
    chestOpen: false,
    chartFound: false,
    won: false,
  };
}

/**
 * What Mara says when she simply looks at (clicks) a hotspot with empty hands.
 * Bram's lines change with what she has already done — he remembers.
 */
export function inspectLine(spotId, state) {
  switch (spotId) {
    case 'lantern':
      return state.lanternLit
        ? { speaker: 'Mara', text: 'The lamp burns steady and gold. The ships will see us now.' }
        : { speaker: 'Mara', text: 'The brass lantern is cold and dark. It needs lamp oil before it will burn.' };
    case 'chest':
      if (state.chestOpen) return { speaker: 'Mara', text: 'The chest stands open, empty now but for the smell of salt and rope.' };
      return { speaker: 'Mara', text: 'Locked fast. Grandfather’s sea chest — the brass key should fit it, if I hold the key in my hand.' };
    case 'window':
      if (state.won) return { speaker: 'Mara', text: 'Out there, through the rain — the ships are turning for home.' };
      if (!state.chartFound) return { speaker: 'Mara', text: 'Through the storm glass I can see the rocks — but without Grandfather’s chart I cannot read a safe course.' };
      if (!state.lanternLit) return { speaker: 'Old Bram', text: 'The chart’s no use in the dark, girl. Light the lamp first — then the ships will see us.' };
      return { speaker: 'Mara', text: 'The chart is in my hand and the lamp is lit. Time to hold it up to the window.' };
    case 'bram':
      if (state.won) return { speaker: 'Old Bram', text: 'They’re turning! I told you — the light and the chart, together, always bring them home.' };
      if (state.chartFound) return { speaker: 'Old Bram', text: 'That chart’s older than you are, Mara. It knows every rock between here and the mainland.' };
      if (state.lanternLit) return { speaker: 'Old Bram', text: 'Ha! There she burns. Your grandfather kept that wick trimmed like a ship’s rigging.' };
      return { speaker: 'Old Bram', text: 'Sixty years I sailed past this rock, and never once did the lamp go dark. Not on my watch — and not on yours.' };
    default:
      return { speaker: 'Mara', text: 'Nothing here but dust and draughts.' };
  }
}

/**
 * Using a held object on a hotspot. Returns { ok, line, followUp } — `ok`
 * when the use works, `line` for the parchment box, and an optional `followUp`
 * line that opens once the first is dismissed. Wrong pairings refuse politely.
 */
export function useItemOn(itemId, spotId, state) {
  const refuse = (text) => ({ ok: false, line: { speaker: 'Mara', text } });
  if (spotId === 'lantern') {
    if (itemId === 'oil') {
      if (state.lanternLit) return refuse('The lantern is already burning bright. No more oil needed.');
      state.lanternLit = true;
      return {
        ok: true,
        line: { speaker: 'Mara', text: 'There — the wick catches! The lamp burns gold again.' },
        followUp: { speaker: 'Old Bram', text: 'There’s the light! Your grandfather would be proud, girl. Now — his chart, in the old sea chest.' },
      };
    }
    if (itemId === 'key') return refuse('A key won’t light a lantern. The oil flask is what I need.');
    return refuse('The chart belongs at the window, not in the lamplight.');
  }
  if (spotId === 'chest') {
    if (itemId === 'key') {
      if (state.chestOpen) return refuse('The chest is already open. The chart is safe in my satchel.');
      state.chestOpen = true;
      state.chartFound = true;
      return {
        ok: true,
        line: { speaker: 'Mara', text: 'It opens! Grandfather’s chart — the safe passage through the rocks, drawn in his own hand.' },
        followUp: { speaker: 'Old Bram', text: 'The chart! Take it to the storm window, Mara — hold it up where the light can find it.' },
      };
    }
    if (itemId === 'oil') return refuse('Oil on a locked chest? That would only make the lid slippery.');
    return refuse('The chart is already mine. It goes to the window, not back in the chest.');
  }
  if (spotId === 'window') {
    if (itemId === 'key') return refuse('The window doesn’t need unlocking — it needs the chart held up to the light.');
    if (itemId === 'oil') return refuse('Pouring oil on the window won’t help the ships.');
    // The chart at the window: the win, if the lamp is lit.
    if (!state.lanternLit) {
      return {
        ok: false,
        line: { speaker: 'Old Bram', text: 'Not yet, girl. Light the lamp first — a chart’s no good in the dark.' },
      };
    }
    state.won = true;
    return {
      ok: true,
      line: { speaker: 'Mara', text: 'The lamp burns, the chart is true — the ships are turning for home!' },
    };
  }
  // Bram takes no objects; he takes conversation.
  return refuse('Bram only laughs. “Keep your trinkets, girl — talk to me instead.”');
}

/** Clicking the window with the chart in the satchel (no object held). */
export function useWindowByHand(state) {
  if (!state.chartFound) return inspectLine('window', state);
  if (!state.lanternLit) return inspectLine('window', state);
  state.won = true;
  return { speaker: 'Mara', text: 'The lamp burns, the chart is true — the ships are turning for home!' };
}
