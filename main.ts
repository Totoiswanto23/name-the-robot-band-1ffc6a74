// Name the Robot Band — make.fun bounty u-motasimfuad-name-the-robot-band-1ffc6a74
//
// Writes one funny robot band name plus a few words on its hit song to
// /output/entry.txt (1-200 chars, one line, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The Blue Screens of Death — hit song: 'Ctrl+Alt+Delete My Heart'";

// The gate: UTF-8 text, 1-200 chars, not whitespace-only.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry invalid: ${ENTRY.length} chars`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
