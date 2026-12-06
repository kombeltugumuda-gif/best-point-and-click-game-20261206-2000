// The Last Light of Gull Rock — layout, palette and hotspot geometry.
// One scene, one room: a lighthouse keeper's cottage at dusk, the storm
// outside, the lamp unlit. Every number here is in the game's own 1280x800
// stage, scaled to the window at run time.

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 800;

// The floor line Mara walks on; the inventory strip sits below it.
export const FLOOR_Y = 540;
export const INVENTORY_TOP = 706;

// Mara's walkable range along the floor.
export const WALK_MIN_X = 180;
export const WALK_MAX_X = 1080;

// The room's painted palette: cold storm blue against warm lamp amber.
export const PALETTE = {
  wallDeep: '#2b2118',
  wallLight: '#4a3626',
  floorDeep: '#241a12',
  floorLight: '#5a4128',
  brass: '#c9a227',
  brassDark: '#8a6d1f',
  brassLight: '#f0d060',
  stormSky: '#1d2f45',
  stormSea: '#14273a',
  lanternGlass: '#ffd98a',
  parchment: '#efe3c2',
  parchmentEdge: '#8a6d3b',
  ink: '#2e2118',
  cloakRed: '#a33327',
  cloakDark: '#7c241b',
  navyCoat: '#2c3e55',
  dialogueBg: 'rgba(24, 16, 10, 0.92)',
  inventoryBg: '#1c130c',
  gold: '#e8b64c',
};

// Hotspot rectangles, in stage coordinates. The three the bounty asks for
// (lantern, chest, window) plus Bram, the NPC who remembers what you did.
export const HOTSPOTS = {
  lantern: { id: 'lantern', label: 'Brass Lantern', x: 618, y: 286, w: 168, h: 178, standX: 700 },
  chest: { id: 'chest', label: 'Old Sea Chest', x: 132, y: 430, w: 300, h: 115, standX: 300 },
  window: { id: 'window', label: 'Storm Window', x: 148, y: 96, w: 304, h: 304, standX: 300 },
  bram: { id: 'bram', label: 'Old Bram', x: 1050, y: 318, w: 220, h: 240, standX: 1140 },
};

// Where the big set pieces sit, so paint.js and character.js agree.
export const SET = {
  window: { cx: 300, cy: 240, r: 140 },
  fireplace: { x: 962, y: 150, w: 272, h: 390 },
  table: { x: 520, y: 420, w: 380, h: 26 },
  chest: { x: 150, y: 440, w: 264, h: 100 },
  rug: { cx: 640, cy: 556, rx: 330, ry: 26 },
  armchair: { x: 986, y: 380, w: 170, h: 150 },
};
