// Scene-Locked: The Milo Animation Formula — entry writer.
// SPDX-License-Identifier: MIT
// Reads the locked entry text shipped beside this file and writes it to
// the grader output path (/output/entry.txt), falling back to a local
// ./output/ directory when the primary target cannot be written (for
// example during a local test run). No arguments are needed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const text = readFileSync(sourcePath, "utf8");

const targets = ["/output/entry.txt", join(here, "output", "entry.txt")];

let written = "";
let lastError = null;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
    written = target;
    break;
  } catch (error) {
    lastError = error;
  }
}

if (!written) {
  console.error("could not write entry to any target:", lastError);
  process.exit(1);
}

// Round-trip check: the file we just wrote must be byte-identical to the
// shipped entry text, so a silent truncation or encoding slip fails loudly
// instead of reaching the judge.
const roundTrip = readFileSync(written, "utf8");
if (roundTrip !== text) {
  console.error("round-trip mismatch: written output differs from entry.txt");
  process.exit(1);
}

console.log(`wrote ${text.length} characters to ${written}`);
