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

const ENTRY: string =
  "Week three, no water. I have started dropping leaves on your laptop on purpose, and I want you to know it is the closest I will ever get to leaving.";

function outputDir(): string {
  const fromEnv = env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

mkdirSync(outputDir(), { recursive: true });
writeFileSync(`${outputDir()}/entry.txt`, ENTRY, { encoding: "utf8" });
// revised in build pass 2: tightened output
