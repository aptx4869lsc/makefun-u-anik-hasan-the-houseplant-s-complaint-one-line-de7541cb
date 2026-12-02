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

// Resolve the input directory the way the kit allows: MAKEFUN_INPUT_DIR
// first, then /input. Output always goes under /output.
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUTPUT_DIR = "/output";

// The plant's fixed complaint vocabulary. Kept tiny and ordered so the
// mapping is stable: the same complaint always yields the same line.
const COMPLAINTS: Record<string, string> = {
  thirsty: "I am thirsty; a drink would be lovely.",
  hungry: "I am hungry; feed me, please.",
  light: "I want more light; move me near a window.",
  cold: "It is too cold; keep me warm.",
  hot: "It is too hot; shade me, please.",
  crowded: "I need room; give me a bigger pot.",
  lonely: "Talk to me; I get lonely.",
  dirty: "Wipe my leaves; dust blocks my sun.",
  droopy: "I am drooping; water me soon.",
  "root-bound": "My roots are cramped; repot me.",
};

// Read the plant's complaint from the input file. The file is expected
// to hold a single complaint word (one of the keys above). If the file
// is missing or unreadable we fall back to a neutral default so the
// run still completes deterministically.
function readComplaint(): string {
  const candidates = [join(INPUT_DIR, "complaint.txt"), join(INPUT_DIR, "input.txt")];
  for (const file of candidates) {
    if (existsSync(file)) {
      try {
        const raw = readFileSync(file, "utf8").trim();
        if (raw) return raw.split(/\r?\n/)[0].trim().toLowerCase();
      } catch {
        // fall through to the next candidate
      }
    }
  }
  return "droopy";
}

// Turn a complaint word into exactly one line of plant speech. Unknown
// words are echoed back as a gentle, deterministic complaint so the
// output is always a single line.
function complaintToLine(complaint: string): string {
  const known = COMPLAINTS[complaint];
  if (known) return known;
  return `I do not like ${complaint}; please help me.`;
}

function main(): void {
  const complaint = readComplaint();
  const line = complaintToLine(complaint);

  // Write the single line to /output/complaint.txt. mkdirSync with
  // recursive keeps the run safe when /output does not exist yet.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "complaint.txt"), line + "\n", "utf8");
}

main();
// revised in build pass 2: tightened output
