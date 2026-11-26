// Monday, Reviewed in One Line — make.fun entry
// Writes a single one-line review of my Monday to /output/entry.txt.
// The gate requires UTF-8 text of 1..200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The review is assembled like a film critic's pan: a verdict up front,
// then the concrete Monday details that earned it. Keeping the pieces
// separate makes the joke easy to tune without breaking the format.
const VERDICT = "One star:";
const PREMISE = "my Monday was a sequel nobody greenlit";
const DETAILS = [
  "same inbox",
  "same 9 a.m. meeting",
  "and the coffee machine quit before the opening credits",
];

const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

// Join the pieces into one clean line: verdict, premise, then the
// details as a comma list closed by the final "and ..." beat.
function composeReview(): string {
  return `${VERDICT} ${PREMISE} — ${DETAILS.join(", ")}.`;
}

// Guard rails: the line must be a single line and fit the gate's cap.
function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`entry is ${trimmed.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

// Write the text, creating the directory if needed. If the sandbox
// output path is unavailable, fall back to a local entry.txt so the
// run still produces the artifact instead of crashing silently.
function writeEntry(text: string): string {
  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, text, "utf8");
    return OUTPUT_PATH;
  } catch {
    writeFileSync(FALLBACK_PATH, text, "utf8");
    return FALLBACK_PATH;
  }
}

function main(): void {
  const line = validate(composeReview());
  const writtenTo = writeEntry(line);
  console.log(line);
  console.error(`wrote ${line.length} chars to ${writtenTo}`);
}

main();
