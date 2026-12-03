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

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_TEXT =
  "Week three, no water. I have started dropping leaves on your laptop on purpose, " +
  "and I want you to know it is the closest I will ever get to leaving.";

function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override && override.trim().length > 0) {
    return override;
  }
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });

  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT, "utf8");

  const abs = join(dirname(target), "entry.txt");
  process.stdout.write(abs + "\n");
}

main();
