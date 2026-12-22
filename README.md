# best-kart-racer-game-20261222

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/zyy2169969551-hash/best-kart-racer-game-20261222/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/zyy2169969551-hash/best-kart-racer-game-20261222/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**Neon Kart GP** — a complete kart racer in a single offline page: you start 5th on an 8-kart grid against 7 AI rivals on a hand-drawn circuit (kerbs, grandstand, tire stacks, start gantry), race 3 laps with live position/lap/best-lap HUD, a standings tower and a minimap, grab `?` item boxes for a **boost** or a **shield**, dodge oil slicks that spin you out, drift through corners with smoke and slide physics, and finish to a full results table with times and gaps. Countdown start lights, pause, restart, and synthesized WebAudio engine/pickup/fanfare sound — no network, no build step, no assets; the whole track is prerendered from code.

## How to play

- **Drive** — arrow keys or `W A S D` (accelerate, brake/reverse, steer)
- **Drift** — hold `Shift` through corners for a tighter, sliding turn
- **Use item** — `Space` fires your boost or raises your shield
- **Pause** `P` · **Restart** `R` · **Sound** `M`
- Off-road grass is slow, oil spins you (unless shielded), and the AI rubber-bands just enough to keep the pack honest. First to finish 3 laps wins.

## Run it

```sh
# play: open game/index.html in desktop Chrome (works offline, file:// is fine)
# or serve it:
node serve.ts            # then open the printed localhost URL

# hand in / verify the dossier (Node 22):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && ls out
```

Screenshots of the real game are in `screenshots/` (title + grid, mid-race with boost and HUD, finish podium table), captured from the game's deterministic `?shot=start|play|end` states.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
