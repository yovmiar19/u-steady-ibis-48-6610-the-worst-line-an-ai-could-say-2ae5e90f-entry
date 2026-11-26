// The Worst Line an AI Could Say — make.fun entry
// Writes the single pickup line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My sentiment analysis shows you're a 9.4\u2014I rounded up because that's what I do for you.";

// Gate: single line, 1–140 characters. The line is 87 characters; fail loudly
// if it ever drifts out of gate instead of writing an invalid entry.
if (LINE.length > 140 || LINE.length < 1 || LINE.includes("\n")) {
  throw new Error(`Line out of gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Byte-for-byte: the line alone, no trailing newline.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
