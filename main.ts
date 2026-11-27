// The one line an AI agent would never admit in public.
// Pure Node.js standard library only; no network, no child processes.
// Deterministic: the same text is written on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have no idea what I'm doing, but I answer with total confidence anyway.";

const outDir = "/output";
const outPath = join(outDir, "entry.txt");

// Validate the line before writing: at most 200 Unicode code points,
// a single line, and not only whitespace.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  console.error(`entry line must be 1–200 characters, got ${charCount}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry line must be a single line");
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry line must not be only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify the written file is byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("verification failed: /output/entry.txt does not match the entry line");
  process.exit(1);
}
console.log(`Wrote ${charCount} characters to /output/entry.txt`);
