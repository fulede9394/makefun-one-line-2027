// One Line, 2027 — entry generator.
// Writes a single bold prediction about Bitcoin in 2027 to entry.txt
// inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The prediction and its limits live in one config object, so the line,
// its character cap and the output name are easy to audit together.
const prediction2027 = {
  // One claim, no hedge: Bitcoin at $150,000 in 2027, and the quantum
  // scare that halved it from $59,000 to $41,000 in December 2026 turns
  // out to be the discount of the decade.
  line:
    "Bitcoin hits $150,000 in 2027, and the quantum panic that halved it turns out to be the best Black Friday sale in financial history.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 200,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid prediction is non-blank, within the character cap, and exactly
// one line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < prediction2027.minChars) return false;
  if (countChars(text) > prediction2027.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // A hedge would still pass the length check, so the boldness has to live in the line itself, not in this guard.
  return true;
}

async function buildPrediction(): Promise<string> {
  const line = prediction2027.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildPrediction();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, prediction2027.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
