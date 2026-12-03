// The Houseplant's Complaint, One Line
//
// The kit runs this file with no arguments: `node /bot/main.ts`.
// Input is read from /input (or MAKEFUN_INPUT_DIR); every artifact is
// written under /output. Nothing is fetched from the network and no
// third-party package is used, so the run is fully deterministic: the
// same input always produces byte-identical output.
//
// The task: turn a houseplant's complaint into exactly one line of text.
// The director's final line is fixed verbatim; the program writes it out
// exactly as given, byte for byte, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { env } from "node:process";

const OUTPUT_DIR = "/output";

// The director's final line, copied character for character. No quotes,
// no newline, no punctuation changes.
const ENTRY_TEXT =
  "Week three, no water. I have started dropping leaves on your laptop on purpose, and I want you to know it is the closest I will ever get to leaving.";

function resolveOutputDir(): string {
  const override = env.MAKEFUN_OUTPUT_DIR;
  return override && override.trim() !== "" ? override : OUTPUT_DIR;
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = `${outDir}/entry.txt`;
  writeFileSync(target, ENTRY_TEXT, "utf8");
}

main();
