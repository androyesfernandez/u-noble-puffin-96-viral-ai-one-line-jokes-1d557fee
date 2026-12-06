// Viral AI One-Line Jokes — entry program (Node 22).
// Writes one original one-line joke as plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const JOKE =
  "They said AI would replace your job, but so far I've only replaced the intern who Googled things and called it research.";

function main(): void {
  // The gate requires exactly one line of 1-280 characters: fail loudly
  // instead of writing anything invalid.
  if (JOKE.length === 0 || JOKE.length > 280 || JOKE.includes("\n")) {
    throw new Error("joke must be a single line of 1-280 characters");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
}

main();
