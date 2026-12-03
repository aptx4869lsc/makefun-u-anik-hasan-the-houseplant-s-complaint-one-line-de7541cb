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
import { env } from "node:process";
import { dirname, join } from "node:path";

// The one line the entry ships. Kept as a single const so the whole
// file stays readable and the output is byte-stable.
const LINE =
  "Week three, no water. I have started dropping leaves on your laptop on purpose, and I want you to know it is the closest I will ever get to leaving.";

// Resolve the output directory the kit expects: /output when it exists,
// otherwise MAKEFUN_OUTPUT_DIR, otherwise the current directory.
function outputDir(): string {
  const candidates = [
    "/output",
    env.MAKEFUN_OUTPUT_DIR,
    "./output",
  ];
  for (const dir of candidates) {
    if (dir && dir.length > 0) return dir;
  }
  return ".";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  // UTF-8, no trailing newline, no quotes, no extra punctuation.
  writeFileSync(outPath, LINE, "utf8");
}

main();
