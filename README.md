[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/face2u2026/makefun-lantern/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/face2u2026/makefun-lantern/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# LANTERN — a point-and-click lighthouse adventure

You are the lighthouse keeper. You wake before dawn: the great lamp has gone out in the night, and a ship is steering for the rocks. Relight the lamp and warn the ship before it is too late.

## How to play

- Click to look, take and use. Click a hotspot to inspect it or pick things up.
- Click an inventory item to select it, then click where to use it — feed the cat, stand on the stool, oil the lamp.
- An objective line at the top always says what matters now, and the Hint button names the next useful step.
- Four rooms: the Bedroom, the Kitchen, the Store Room and the Lamp Room.

## Run it

The game is plain static files under `game/` — serve that folder with any static HTTP server and open `index.html` in a desktop browser. No build step, no network.

The make.fun hand-in program is `main.ts` (Node 22, standard library only): it copies `game/` and `screenshots/` to the output directory and writes the `dossier.json` the judges read.

    MAKEFUN_OUTPUT_DIR=out node main.ts

An entry for the make.fun bounty [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
