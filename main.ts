// Entry for make.fun — The Office One-Liner Open.
// Writes the judged artifact to /output/entry.txt.
// One joke: a 30-minute meeting that runs an hour and hands its only
// action item to a man who left the company in March.
// Voice: deadpan coworker, break-room dry.
// Deterministic: no network, no randomness, no clock. Same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "The meeting was scheduled for 30 minutes, so naturally it took an hour, produced one action item, and assigned it to a man who left the company in March.";
// Gate guard: the entry must be 1–280 chars of non-blank UTF-8 text.
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error("entry text fails the 1-280 char gate: " + TEXT.length + " chars");
}
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
