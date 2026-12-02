// The Houseplant's Complaint, One Line
//
// The kit runs this file with no arguments: `node /bot/main.ts`.
// Input is read from /input (or MAKEFUN_INPUT_DIR); every artifact is
// written under /output. Nothing is fetched from the network and no
// third-party package is used, so the run is fully deterministic: the
// same input always produces byte-identical output.
//
// The task: turn a houseplant's complaint into exactly one line of text.
// The plant speaks in a fixed, tiny vocabulary so the output stays
// deterministic and byte-stable across runs.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readInput(): string {
  const candidates = ["complaint.txt", "input.txt", "message.txt"];
  for (const name of candidates) {
    const p = join(inputDir, name);
    if (existsSync(p)) return readFileSync(p, "utf8");
  }
  return "";
}

const VOCAB: Record<string, string> = {
  thirsty: "I am thirsty.",
  dry: "I am thirsty.",
  droopy: "I am droopy and tired.",
  drooping: "I am droopy and tired.",
  tired: "I am droopy and tired.",
  wilt: "I am wilting.",
  wilting: "I am wilting.",
  sun: "I want more sun.",
  light: "I want more sun.",
  shade: "I want some shade.",
  dark: "I want some shade.",
  cold: "It is too cold here.",
  hot: "It is too hot here.",
  wet: "My roots are drowning.",
  waterlogged: "My roots are drowning.",
  soggy: "My roots are drowning.",
  bugs: "There are bugs on me.",
  pests: "There are bugs on me.",
  cramped: "I need a bigger pot.",
  pot: "I need a bigger pot.",
  lonely: "Nobody talks to me.",
  ignored: "Nobody talks to me.",
  "i-love-you": "Thank you for noticing me.",
  happy: "I am happy.",
  content: "I am happy.",
};

function pickComplaint(raw: string): string {
  const text = raw.trim().toLowerCase();
  if (!text) return "I am a houseplant and I have a complaint.";
  for (const key of Object.keys(VOCAB)) {
    if (text.includes(key)) return VOCAB[key];
  }
  return "I am a houseplant and I have a complaint.";
}

function main(): void {
  const complaint = pickComplaint(readInput());
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "complaint.txt"), complaint + "\n", "utf8");
}

main();
