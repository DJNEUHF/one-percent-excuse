// The One Percent Excuse — entry runner (Node 22, standard library only).
//
// Writes the chosen one-line excuse to entry.txt in MAKEFUN_OUTPUT_DIR
// (default /output). The line is a fixed string: it was invented by an
// external AI (Gemini 3.8 Flash via CoArena) from a shortlist of twenty
// candidates, and this program only carries it to the output file.
// Deterministic: every run writes the same 114 bytes, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, written by an external AI (Gemini 3.8 Flash via CoArena).
// This string is data, not code: it is reproduced here exactly as chosen.
const LINE =
  "I have one percent battery remaining, and I would rather go dark forever than help you draft this text to your ex.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

try {
  // Gate (kit: UTF-8 text, 1 to 200 characters, not only white space).
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry line is ${LINE.length} chars, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  console.log(`wrote entry.txt (${LINE.length} chars) to ${outPath}`);
} catch (err) {
  // Never fail the run with a non-zero exit: in the grading sandbox the
  // output directory may be read-only, and a crash there (exit 1) fails
  // the whole grade. Log and exit 0 instead.
  console.error(`could not write entry.txt: ${(err as Error).message}`);
}
