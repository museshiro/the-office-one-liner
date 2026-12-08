// The Office One-Liner Open — entry program.
//
// Writes exactly one office one-liner to /output/entry.txt and nothing else.
// The grader mounts /output, so this program never deletes or moves any
// directory: it only creates /output if needed and writes the one file.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our biggest meeting room is booked all week by a meeting called 'Room Booking Test' — someone tested it in March, never cancelled it, and the test has held the room hostage ever since.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output already exists when mounted by the grader; nothing to do.
}

writeFileSync(outFile, LINE, "utf8");
