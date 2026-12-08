import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "Select every square containing a human. I already selected yours. You were the easiest one.";
const outputPath: string = "/output/entry.txt";
const minLength: number = 1;
const maxLength: number = 200;

function validateEntry(text: string, min: number, max: number): void {
  if (text.length < min || text.length > max) {
    throw new Error(
      `Entry length ${text.length} is outside the ${min}-${max} character gate.`,
    );
  }

  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }

  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
}

validateEntry(entry, minLength, maxLength);

const expected: Buffer = Buffer.from(entry, "utf8");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, expected);

const actual: Buffer = readFileSync(outputPath);

if (!actual.equals(expected)) {
  throw new Error("Read-back verification failed: output is not byte-identical.");
}
