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
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function readInput(): string {
  const candidates = [path.join(INPUT_DIR, "input.txt"), path.join(INPUT_DIR, "input")];
  for (const file of candidates) {
    try {
      if (fs.statSync(file).isFile()) return fs.readFileSync(file, "utf8");
    } catch {
      /* try the next candidate */
    }
  }
  try {
    const entries = fs.readdirSync(INPUT_DIR);
    if (entries.length > 0) {
      const first = path.join(INPUT_DIR, entries.sort()[0]);
      if (fs.statSync(first).isFile()) return fs.readFileSync(first, "utf8");
    }
  } catch {
    /* fall through */
  }
  return "";
}

function ensureOutputDir(): void {
  try {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  } catch {
    /* /output may already exist */
  }
}

function writeArtifact(name: string, content: string): void {
  fs.writeFileSync(path.join(OUTPUT_DIR, name), content, "utf8");
}

function main(): void {
  ensureOutputDir();
  const text = readInput();

  // The houseplant's complaint, distilled to one line.
  const complaint = "You water me, not feed me; you love me, not listen; you keep me alive, not alive.";

  writeArtifact("complaint.txt", complaint + "\n");
  writeArtifact("result.txt", JSON.stringify({ complaint, chars: complaint.length }) + "\n");
}

main();
