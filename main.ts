// Funniest CAPTCHA One-Liner — make.fun bounty entry.
// Writes one line, spoken by a CAPTCHA challenge to a human proving
// they are not a robot, to /output/entry.txt, then validates the gate
// (1-200 characters, not whitespace-only, a single line) and verifies
// the read-back byte for byte. Node 22 stdlib only: no network, no
// input, no randomness, no clock. Fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Select every square containing a human. I already selected yours. You were the easiest one.";

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate checks on the line itself, before anything is written.
if (LINE.length < 1 || LINE.length > 200) {
  fail(`line is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  fail("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: what the grader will read must be exactly this.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  fail("read-back mismatch");
}

console.log(`wrote ${LINE.length} characters to ${OUT}`);
