// LANTERN — hand-in program for the make.fun point-and-click bounty.
// Copies the static game plus its screenshots into the output folder and
// asks the vendor library to build the dossier the judges read.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gameDir: string = join(root, "game");
const shotsDir: string = join(root, "screenshots");

const IMAGE_EXTS: string[] = [".png", ".jpg", ".jpeg", ".webp", ".gif"];

// The entry is only real once a browser has actually rendered the game,
// so an empty (or missing) screenshots folder is a hard stop, not a shrug.
function hasScreenshot(dir: string): boolean {
  if (!existsSync(dir)) return false;
  return readdirSync(dir).some((name: string) => {
    const full = join(dir, name);
    return (
      statSync(full).isFile() &&
      IMAGE_EXTS.some((ext: string) => name.toLowerCase().endsWith(ext))
    );
  });
}

// The scorer's own caps, as the kit's gate states them: the text cap shapes
// the dossier bytes; the rest refuse what the scorer would refuse anyway.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function main(): void {
  if (!hasScreenshot(shotsDir)) {
    throw new Error(
      "screenshots/ holds no image: render the game in a browser and save at least one screenshot first",
    );
  }
  mkdirSync(outDir, { recursive: true });
  cpSync(gameDir, join(outDir, "game"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
  // The library reads the staged output folder (game/ + screenshots/)
  // and hands back the dossier bytes to write down.
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, CAPS));
}

main();
