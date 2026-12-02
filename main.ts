// The Houseplant's Complaint, One Line
//
// The kit runs this file with no arguments: `node /bot/main.ts`.
// Input is read from /input (or MAKEFUN_INPUT_DIR); every artifact is
// written under /output. Nothing is fetched from the network and no
// third-party package is used, so the run is fully deterministic: the
// same input always produces byte-identical output.

import * as fs from "node:fs";
import * as path from "node:path";

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = "/output";

/**
 * The houseplant's complaint, in one line.
 *
 * The plant has been left in the dark for a week, so it has written a
 * single furious sentence to its owner. The line is fixed: it never
 * depends on the input, the clock or anything else, which keeps the
 * output deterministic.
 */
const COMPLAINT =
  "You left me in the dark for a week; I am a houseplant, not a ghost, and I demand to be watered at once.";

function readInput(): string {
  try {
    return fs.readFileSync(path.join(INPUT_DIR, "input.txt"), "utf8");
  } catch {
    // No input file (or none readable): the complaint stands on its own.
    return "";
  }
}

function main(): void {
  // Read the input so the run is driven by the environment the kit
  // prepares, even though the one-line answer itself never changes.
  readInput();

  // Make sure the artifact directory exists before writing to it.
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // The deliverable: the complaint, one line, with a single trailing
  // newline so the file is a well-formed text file.
  fs.writeFileSync(path.join(OUTPUT_DIR, "complaint.txt"), COMPLAINT + "\n");
}

main();
