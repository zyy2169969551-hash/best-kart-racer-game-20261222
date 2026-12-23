# Neon Kart GP

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/zyy2169969551-hash/best-kart-racer-game-20261222/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/zyy2169969551-hash/best-kart-racer-game-20261222/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

A single-file pseudo-3D kart racer in the browser. Eight racers, three laps,
one winding hill circuit — drift through the bends to charge a mini-turbo,
smash through item boxes for nitro, shields, banana peels and star power,
and out-drive seven AI rivals who brake for corners, fight for the racing
line, dodge your bananas and rubber-band just enough to keep you honest.

No build step, no dependencies, no external assets: the road, karts,
scenery and sound are all drawn procedurally on a `<canvas>`.

## Play

Open [`game/index.html`](game/index.html) in any modern browser and press
**Enter**. That is the whole install.

| Key | Action |
| --- | --- |
| `↑` / `W` | Accelerate |
| `↓` / `S` | Brake |
| `←` `→` / `A` `D` | Steer |
| `Shift` + steer | Drift — hold to charge, release for a boost |
| `E` / `Space` | Use item |
| `P` | Pause |
| `R` | Restart race |

Touch controls appear automatically on coarse-pointer devices.

## Features

- **8 racers, 3 laps** — you start at the back of a staggered grid against
  7 named AI opponents with individual pace, corner braking, traffic
  avoidance and mild rubber-banding.
- **Pseudo-3D road** — segment-projected circuit with hills, sweepers, an
  S-bend, rumble strips, distance fog and parallax scenery.
- **Drifting** — hold Shift while steering to slide and charge the drift
  meter; release past halfway for a mini-turbo.
- **Items** — `?` boxes grant nitro, shield, banana peel or star power,
  with catch-up weighting for racers at the back. Bananas spin out whoever
  runs over them; shields block them and punt rivals.
- **Race HUD** — live position, lap counter, race clock, best lap, speed,
  drift charge and held item, plus a full results table at the flag.
- **Procedural everything** — karts, trees, signs, clouds and beeps are
  generated in code; the game works offline from a single HTML file.

## Validate

```sh
bun run main.ts
```

`main.ts` checks that `game/index.html` exists, contains no external
network references, and carries every gameplay marker (canvas, 8 racers,
3 laps, drift, items, AI, keyboard controls), then prints a summary.

## Layout

```
main.ts            entrypoint validator
game/index.html    the complete game (HTML + CSS + JS, one file)
LICENSE            MIT
.makefun/owner.json
```

## License

MIT — see [LICENSE](LICENSE).
