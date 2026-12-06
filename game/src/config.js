// The Last Light of Gull Rock — shared constants.
// One painted cottage scene on a 1280x800 canvas: a round storm window, a stone
// fireplace with Old Bram dozing beside it, a table with a brass lantern, and an
// old sea chest. The floor line is where Mara walks; the strip along the bottom
// is her satchel; the parchment box above it is where the story is told.
export const CANVAS_W = 1280;
export const CANVAS_H = 800;

// The floor Mara walks on — high enough that she stands clear of the dialogue box.
export const FLOOR_Y = 548;
export const WALK_SPEED = 300;

// Storm window: a round porthole of glass in the plank wall.
export const WINDOW = { x: 295, y: 205, r: 98 };

// The stone fireplace and the armchair where Bram dozes.
export const FIREPLACE = { x: 985, y: 150, w: 230, h: 398 };
export const FIRE = { x: 1100, y: 470 };
export const BRAM = { x: 985, y: 505, w: 170, h: 200 };

// The table and the brass lantern standing on it.
export const TABLE = { x: 590, y: 400, w: 280, h: 148 };
export const LANTERN = { x: 730, y: 358, w: 84, h: 92 };

// The old sea chest on the floorboards.
export const CHEST = { x: 140, y: 418, w: 250, h: 130 };

// The satchel strip along the bottom of the screen.
export const SATCHEL = { y: 706, h: 94 };
export const SLOT_SIZE = 60;
export const SLOT_Y = 744;
export const SLOT_X = { oil: 480, key: 580, chart: 680 };

// The parchment dialogue box that opens over the lower scene.
export const DIALOGUE_BOX = { x: 120, y: 560, w: 1040, h: 140 };

// Typewriter speed: characters per second.
export const TYPE_SPEED = 42;

// Dusk palette for the cottage: cold blue-grey outside, warm amber inside.
export const PALETTE = {
  wallTop: '#3a3f52',
  wallBottom: '#232634',
  plankDark: '#1c1e2b',
  floorTop: '#4a3626',
  floorBottom: '#2c1e12',
  wood: '#6b4a2c',
  woodDark: '#4a2f1a',
  brass: '#c9973f',
  brassBright: '#f2c96a',
  fireCore: '#ffd76a',
  fireMid: '#ff8c2e',
  fireEdge: '#c33d12',
  seaDark: '#0d2036',
  seaLight: '#274b6d',
  rain: '#9db8cc',
  parchment: '#efe0b8',
  parchmentEdge: '#8a6d3b',
  ink: '#2e2118',
  winGold: '#ffd76a',
};

export const SHOT_NAMES = ['cover', 'play', 'solved', 'storm'];
