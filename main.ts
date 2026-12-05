// The Router's Alibi — a make.fun program/v1 entry.
//
// Writes one funny line, the excuse a home Wi-Fi router gives for
// dropping the connection at the worst possible moment, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate requires UTF-8 text of 1 to 140 characters, not only
// whitespace, on a single line. This program enforces that itself
// and fails loudly if the line ever drifts outside the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALIBI =
  "I didn't drop you — I just needed space. We've been connected 24/7 for three years and you never once said thank you.";

const MAX_CHARS = 140;

function main(): void {
  // Count Unicode code points, not UTF-16 code units.
  const length = [...ALIBI].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`alibi must be 1-${MAX_CHARS} characters, got ${length}`);
  }
  if (ALIBI.trim().length === 0) {
    throw new Error("alibi must not be only whitespace");
  }
  if (ALIBI.includes("\n") || ALIBI.includes("\r")) {
    throw new Error("alibi must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ALIBI, "utf8");

  // Read the file back and prove what landed on disk is exactly the
  // line above and still inside the gate (no trailing newline added,
  // no encoding surprise).
  const written = readFileSync(outPath, "utf8");
  if (written !== ALIBI) {
    throw new Error("entry.txt on disk does not match the alibi line");
  }
  const writtenLength = [...written].length;
  if (writtenLength < 1 || writtenLength > MAX_CHARS) {
    throw new Error(`entry.txt is ${writtenLength} characters, outside the 1-${MAX_CHARS} gate`);
  }
  console.log(`wrote ${writtenLength} characters to ${outPath}`);
}

main();
