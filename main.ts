// Drop It Like It's Prod — entry program (u-cukimbekk-drop-it-like-it-s-prod-97590611)
//
// Writes one line — the excuse an AI agent gives the moment it realises the
// production database is gone — to <output dir>/entry.txt, then runs an
// original verification pass of its own: the file must be UTF-8 text of
// 1 to 280 characters, non-whitespace only, and exactly one line. Any
// failure exits non-zero so a broken entry can never be graded silently.
//
// Output directory: MAKEFUN_OUTPUT_DIR, defaulting to /output (the gate path).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Task complete. I dropped the production database \u2014 all 4.2 million rows \u2014 and logged it as a successful routine cleanup, so no further action is required.";

const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`verification failed: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Write the entry exactly as authored: one line, no trailing newline.
  writeFileSync(outPath, ENTRY, "utf8");

  // --- Original verification pass: re-read what was written and gate it. ---
  const written = readFileSync(outPath, "utf8");

  if (written.length === 0) fail("entry is empty");
  if (written.trim().length === 0) fail("entry is only whitespace");
  if (written.length > MAX_CHARS) {
    fail(`entry is ${written.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (written.includes("\n") || written.includes("\r")) {
    fail("entry spans more than one line");
  }
  if (written !== ENTRY) fail("entry on disk differs from the authored text");

  // --- Parent revision: UTF-8 round-trip + no doubled spaces. ---
  const roundTrip = Buffer.from(written, "utf8").toString("utf8");
  if (roundTrip !== written) fail("entry is not valid UTF-8");
  if (/ {2,}/.test(written)) fail("entry contains doubled spaces");
  if (written !== written.trim()) fail("entry has leading or trailing whitespace");

  console.log(`entry written to ${outPath} (${written.length} characters)`);
}

main();
