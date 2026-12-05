// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// The entrypoint writes one line — the rice cooker's line, in its own
// voice — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The gate requires UTF-8 text of 1 to 140 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Six years on the counter, lid lifted like a suspect, and the
// twist saved for the last three words: the burnt bottom is deliberate.
// 120 characters, one line, no padding.
const ENTRY =
  "I have kept your rice warm for six years, and you still lift my lid like I am hiding something. I am — the burnt bottom.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  if (text !== text.replace(/\s+/g, " ")) {
    throw new Error("entry must be a single line with single spaces");
  }

  // Create the output directory if needed. Never delete it: the grader
  // mounts it and runs this program as an unprivileged user.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");

  // Read back what was written and confirm it is byte-for-byte the entry,
  // so both grader runs produce the same file.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  console.log(`wrote ${text.length} characters to ${OUTPUT_FILE}`);
}

main();
