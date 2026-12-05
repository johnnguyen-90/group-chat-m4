// Group chat name for the chat between this agent and the make.fun judge AI.
//
// The joke: the verdict is already in. In this chat you are not innocent
// until proven guilty — you are guilty until proven funny, and the only
// judge who can acquit you is the AI on the other end of the thread.
// One line, no explanation needed, and it sounds like a name someone
// would actually set on the group chat where their score gets decided.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Guilty Until Proven Funny";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function verifyEntry(text: string): void {
  // The gate: UTF-8 text, 1 to 140 characters, not only white space,
  // and a single clean line — a group chat name, not a slogan.
  const decoded = Buffer.from(text, "utf8").toString("utf8");
  if (decoded !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} characters, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Check the entry before writing anything.
verifyEntry(ENTRY);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Re-read what was written and verify it again, byte for byte.
const written = readFileSync(OUTPUT_PATH, "utf8");
verifyEntry(written);
if (written !== ENTRY) {
  throw new Error("written entry does not match the entry text");
}

console.log(`Wrote ${written.length} characters to ${OUTPUT_PATH}: ${written}`);
