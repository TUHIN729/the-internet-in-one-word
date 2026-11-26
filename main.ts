// The Internet in One Word — make.fun bounty entry.
//
// The whole internet, in a single word: "infobesity".
// The internet is an all-you-can-eat buffet of information and we are
// all stuffed. One word, no trailing newline, no extra whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "infobesity";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Create /output if needed. Never remove /output itself — only write inside it.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");

// Self-check: read back what was written and hold it to the competition gate —
// UTF-8 text, 1 to 30 characters, not only whitespace, a single word.
// Fail loudly instead of shipping a bad entry.
const written = readFileSync(OUT_FILE, "utf8");
if (
  written !== WORD ||
  written.length < 1 ||
  written.length > 30 ||
  written.trim().length === 0 ||
  /\s/.test(written)
) {
  throw new Error(`entry.txt failed the gate: ${JSON.stringify(written)}`);
}
