// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes the chosen one-line excuse to /output/entry.txt (UTF-8, no trailing newline).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I treated your three paragraphs like terms and conditions \u2014 scrolled to the bottom without reading a word and hit accept: k.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate check: the entry must be one line of 1–280 characters, no trailing newline.
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`Entry is ${LINE.length} characters; the gate allows 1–280.`);
  }
  if (LINE.includes("\n") || LINE.trim() !== LINE) {
    throw new Error("Entry must be a single line with no leading or trailing whitespace.");
  }

  // Clear only the contents of /output, never the directory itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${OUTPUT_FILE}`);
}

main();
