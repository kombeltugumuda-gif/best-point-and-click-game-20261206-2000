[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kombeltugumuda-gif/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kombeltugumuda-gif/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# The Last Light of Gull Rock

A complete point and click adventure for make.fun's **best-point-and-click-game-20261206-2000** bounty. It runs in a desktop browser from static files, with no network request and no build step.

## The game

A storm is coming to Gull Rock, and the lighthouse lamp is dark. You are **Mara**, the young keeper, in her grandfather's cottage — with **Old Bram**, a retired sailor dozing by the fire, to guide you.

- **Painted scene**: a plank-walled cottage at dusk — a round storm window with rain, a sweeping lighthouse beam and lightning; a stone fireplace; a table with a brass lantern; an old sea chest.
- **Three hotspots that look usable**: the **Brass Lantern**, the **Old Sea Chest**, and the **Storm Window** — plus Bram himself, an NPC who remembers what you have done and answers differently after each step.
- **Dialogue**: every click opens a line — Mara's thoughts, Bram's warnings and memories, typed out in a parchment box.
- **Inventory strip**: an **Oil Flask** and a **Brass Key** (the old chart joins them once the chest is opened). Click an object to hold it, then click where to use it.
- **The puzzle, solved from the story**: oil lights the lamp, the key opens the chest, the chart and the light together bring the ships home. Mara walks to what you click before she uses it; Tab cycles the hotspots, Enter uses the focused one, 1/2/3 selects inventory, Esc puts an item back, R restarts after the win.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

## Layout

- `game/index.html` — the page, a full-stage canvas
- `game/src/config.js` — layout, palette, hotspot geometry
- `game/src/rng.js` — deterministic random source for the painted texture
- `game/src/paint.js` — the painted room: walls, storm window, fireplace, table, lantern, chest
- `game/src/character.js` — Mara and Old Bram, drawn by silhouette
- `game/src/dialogue.js` — every line, Bram's memory, and the dialogue box
- `game/src/inventory.js` — the inventory strip and its items
- `game/src/hotspots.js` — hotspot hit-testing, glow and labels
- `game/src/puzzle.js` — the three-step story puzzle and the win condition
- `game/src/shots.js` — the staged screenshots, played forward from the real rules
- `game/src/main.js` — the game loop, input and wiring
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to `/output`, writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — 4 real renders of the game's own code (cover, play, solved, storm)

## License

MIT — see `LICENSE`.

## Verified (in-window rebuild, 7 Dec 2026)

Rebuilt fresh in a session started after the competition opened, from the
design in the pre-open build notes — every entry file written in that
session, `vendor/makefun-game.ts` copied unchanged from the kit starter.

- Playtest: 14/14 PASS — full puzzle end to end (wrong use refused, oil
  lights the lamp, key opens the chest, chart joins the satchel, window
  with chart wins, R restarts, Tab focuses hotspots), no page errors.
- Screenshots: 4 at 1280x800, 109–119 KB each, all under the 256 KiB cap.
- Determinism: `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice produces
  byte-identical output (`diff -r` clean); `dossier.json` is 659,290 bytes,
  under the 1.5 MiB cap.
- No `http` references anywhere in `game/` — the game makes no network
  request.
