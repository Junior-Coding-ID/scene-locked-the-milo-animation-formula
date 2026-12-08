// test-gate.ts — checks the Milo v2 entry against the bounty gate:
// /output/entry.txt must be UTF-8 text of 1-1000 characters, not only whitespace.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./entry.txt", import.meta.url));
const text = raw.toString("utf8");

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, detail = ""): void {
  if (ok) {
    pass++;
    console.log(`PASS  ${name}${detail ? ` (${detail})` : ""}`);
  } else {
    fail++;
    console.log(`FAIL  ${name}${detail ? ` (${detail})` : ""}`);
  }
}

check("UTF-8 decodable", text === raw.toString("utf8"));
check("1-1000 chars", text.length >= 1 && text.length <= 1000, `got ${text.length}`);
check("not only whitespace", text.trim().length > 0);
check("exactly 9 lines", text.split("\n").length === 9, `got ${text.split("\n").length}`);
check("no trailing newline", !text.endsWith("\n"));
check("has all 9 sections", ["STYLE:", "CAT:", "LANTERN:", "LOCK:", "NEG:", "SCENES:", "AUDIO:", "CHAIN:", "QC:"].every((s) => text.includes(s)));
check("mentions Milo", text.includes("Milo"));
check("output matches source", (() => {
  const out = readFileSync("/output/entry.txt");
  return out.equals(raw);
})());

console.log(`\n${pass}/${pass + fail} checks passed`);
if (fail > 0) process.exit(1);
