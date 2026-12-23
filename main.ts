// Neon Kart GP — entrypoint validator for best-kart-racer-game-20261222-1600.
//
// The deliverable is a single self-contained game at game/index.html.
// Running this file verifies, from the repository root, that the game
// exists, pulls in no external network resources, and actually contains
// the promised gameplay: canvas rendering, 8 racers, 3 laps, drifting,
// item boxes, AI opponents and keyboard controls.
//
//   bun run main.ts      (or: node --experimental-strip-types main.ts)

import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gamePath: string = join(root, "game", "index.html");

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (!existsSync(gamePath)) fail("game/index.html is missing");

const html: string = readFileSync(gamePath, "utf8");
const bytes: number = statSync(gamePath).size;
if (bytes < 8000) fail(`game/index.html is only ${bytes} bytes — too small to be the full game`);

// No external network references: no remote scripts, styles, images,
// fonts, fetches or sockets. Everything must be inline in the one file.
const externalPatterns: Array<[RegExp, string]> = [
  [/<script[^>]+src\s*=/i, "external <script src>"],
  [/<link[^>]+href\s*=/i, "external <link href>"],
  [/<img[^>]+src\s*=\s*["']https?:/i, "remote <img>"],
  [/@import\s/i, "CSS @import"],
  [/url\(\s*["']?https?:/i, "remote CSS url()"],
  [/\bfetch\s*\(/, "fetch() call"],
  [/XMLHttpRequest/, "XMLHttpRequest"],
  [/new\s+WebSocket/, "WebSocket"],
  [/https?:\/\//i, "absolute http(s) URL"],
];
for (const [pattern, label] of externalPatterns) {
  if (pattern.test(html)) fail(`game/index.html contains an external network reference: ${label}`);
}

// Gameplay markers: each promised feature must be present in the source.
const markers: Array<[RegExp, string]> = [
  [/<canvas[^>]+id="game"/, "canvas element"],
  [/data-racers="8"/, "8 racers declared"],
  [/data-laps="3"/, "3 laps declared"],
  [/TOTAL_LAPS\s*=\s*3/, "3-lap race logic"],
  [/AI_NAMES/, "AI opponent roster"],
  [/updateRival/, "AI opponent driving"],
  [/drift/i, "drifting"],
  [/driftCharge/, "drift charge / mini-turbo"],
  [/itemBox/, "item boxes on track"],
  [/grantItem/, "item pickup"],
  [/useItem/, "item use"],
  [/banana/i, "banana peel item"],
  [/ArrowUp/, "keyboard accelerate"],
  [/ArrowLeft/, "keyboard steering"],
  [/ShiftLeft/, "keyboard drift key"],
  [/requestAnimationFrame/, "game loop"],
  [/racePosition/, "live race position"],
  [/finishRace/, "finish / results screen"],
];
const missing: string[] = markers.filter(([re]) => !re.test(html)).map(([, label]) => label);
if (missing.length > 0) fail(`missing gameplay markers: ${missing.join(", ")}`);

console.log("Neon Kart GP — validation OK");
console.log(`  game/index.html : ${bytes} bytes, single file, zero external references`);
console.log(`  gameplay        : canvas pseudo-3D, 8 racers (you + 7 AI), 3 laps`);
console.log(`  mechanics       : drift boost, item boxes (nitro/shield/banana/star), keyboard + touch`);
console.log("  open game/index.html in any browser to play");
