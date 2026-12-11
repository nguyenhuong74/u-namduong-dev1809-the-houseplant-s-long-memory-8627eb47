// The Houseplant's Long Memory — writes the plant's one-line note to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The note: polite on the surface, cutting underneath, one concrete detail.
const NOTE =
  "Oh, don't fuss — my leaves have only been drooping since Tuesday, and Tuesday was three weeks ago.";

// The gate requires 1-200 characters of non-whitespace text, no trailing
// newline, so validate before writing anything.
function validateNote(note: string): void {
  if (note.length < 1 || note.length > 200) {
    throw new Error(`note must be 1-200 characters, got ${note.length}`);
  }
  if (note.trim().length === 0) {
    throw new Error("note must not be only whitespace");
  }
  if (note.includes("\n")) {
    throw new Error("note must be a single line");
  }
}

function writeEntry(): void {
  validateNote(NOTE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), NOTE, "utf8");
}

writeEntry();
