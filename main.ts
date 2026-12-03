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
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "Week three, no water. I have started dropping leaves on your laptop on purpose, and I want you to know it is the closest I will ever get to leaving.";

function outputDir(): string {
  const fromEnv = env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") return fromEnv.trim();
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE, "utf8");
}

main();
