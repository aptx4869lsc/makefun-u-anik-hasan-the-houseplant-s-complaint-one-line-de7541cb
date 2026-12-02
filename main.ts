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

import * as fs from "node:fs";
import * as path from "node:path";

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The plant's complaint, one line. Kept as a single template so the
// output is a single line regardless of the input.
const COMPLAINT =
  "I am a houseplant and I am thirsty; please water me and put me near the window.";

function readInput(): string {
  const file = path.join(INPUT_DIR, "input.txt");
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return "";
  }
}

function main(): void {
  const input = readInput();
  // The plant ignores whatever the human typed: its complaint is fixed.
  void input;

  const outDir = OUTPUT_DIR;
  fs.mkdirSync(outDir, { recursive: true });

  const line = COMPLAINT;
  fs.writeFileSync(path.join(outDir, "complaint.txt"), line + "\n", "utf8");
  fs.writeFileSync(path.join(outDir, "complaint.json"), JSON.stringify({ complaint: line }) + "\n", "utf8");
}

main();
