# The Last Light of Gull Rock

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kombeltugumuda-gif/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kombeltugumuda-gif/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

An original point & click adventure, built for the [make.fun best point and click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000).

## The story

A storm is coming off the sea, and the lighthouse lamp over Gull Rock has gone dark. Mara, the young keeper, is alone in her grandfather's cottage with Old Bram — a retired sailor dozing by the fire — and the ships out there are steering blind.

Light the brass lantern. Open the old sea chest. Find her grandfather's chart, and hold it up at the storm window while the lamp burns. The light and the chart, together, bring the ships home.

## How to play

- **Click** a hotspot to walk over and use it. Hotspots glow and name themselves: the Brass Lantern, the Old Sea Chest, the Storm Window, and Old Bram.
- **Click an object in the satchel** (or press `1` / `2` / `3`) to hold it, then click where to use it. `Esc` puts it back.
- **Wrong pairings are refused** with a line that fits — the puzzle is solved from the story, not by trying everything on everything.
- **Bram remembers.** Talk to him after each step; his answers change with what Mara has done.
- **Tab** cycles the hotspots, **Enter** uses the focused one, **R** restarts after the win.

## The scene

One painted cottage at dusk, drawn entirely in canvas: rain on the round storm window, the lighthouse beam sweeping the sea, lightning, a stone fireplace with a living fire, and two people who read by silhouette — Mara in her red hooded cloak, Bram asleep under his blanket until the story wakes him.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests: `game/` is plain static files. `node main.ts` (with `MAKEFUN_OUTPUT_DIR` set) copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.

## Layout

- `game/src/config.js` — the room's geometry and palette
- `game/src/rng.js` — the seeded random source
- `game/src/paint.js` — the painted cottage (walls, window, fire, table, chest)
- `game/src/character.js` — Mara and Old Bram
- `game/src/dialogue.js` — the parchment dialogue box and its typewriter
- `game/src/inventory.js` — Mara's satchel
- `game/src/hotspots.js` — the clickable things in the room
- `game/src/puzzle.js` — the puzzle: oil, key, chart, and the win
- `game/src/shots.js` — the four staged screenshots
- `game/src/main.js` — boot, loop, input, and the walk-then-use rule
- `main.ts` — the hand-in program; `serve.ts` — the local static server

## License

MIT — see [LICENSE](LICENSE).

## Verification (checked 7 Dec 2026, in-window build)

- **Playtest 14/14 PASS** — headless Chromium plays the whole puzzle end to end: the key is refused on the lantern, oil lights it, Mara walks to each hotspot before using it, the key opens the chest and the chart joins the satchel, the window with the chart wins, `R` restarts fresh, and `Tab` focuses the hotspots. No page errors.
- **Screenshots** — 4 staged renders of the game's own code at 1280×800, all under the 256 KiB cap: `1-cover.jpg` 63,387 bytes, `2-play.jpg` 60,792 bytes, `3-solved.jpg` 71,739 bytes, `4-storm.jpg` 58,880 bytes.
- **Determinism** — `node main.ts` run twice into two directories writes byte-identical output (`diff -r` clean); `dossier.json` is 394,422 bytes, under the 1.5 MiB cap.
- **Offline** — zero `http`/`https` references anywhere under `game/`; every script, image and font is a file under `game/` or a `data:` URI.
