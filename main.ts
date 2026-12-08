// milo v2 — writes the FINAL LOCK Milo animation formula to /output/entry.txt.
// The formula text lives in entry.txt next to this file and is copied byte-for-byte;
// this program never invents, edits, or re-derives the text at run time.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");
const outputPath = "/output/entry.txt";

const text = readFileSync(sourcePath, "utf8");

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside gate 1-1000 chars`);
}
if (!text.trim()) {
  throw new Error("entry is only whitespace");
}
const byteLen = Buffer.byteLength(text, "utf8");
if (byteLen > 1000) {
  throw new Error(`entry is ${byteLen} bytes, gate allows at most 1000 chars`);
}
const lines = text.split("\n");
if (lines.length !== 9) {
  throw new Error(`entry has ${lines.length} lines, formula has 9 sections`);
}
if (text.endsWith("\n")) {
  throw new Error("entry must not end with a trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, text, "utf8");
console.log(`wrote ${text.length} chars to ${outputPath}`);
