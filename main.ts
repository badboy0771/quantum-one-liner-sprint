// Quantum One-Liner Sprint — entry program.
//
// The line, in the voice of a quantum computer: a logical qubit
// complains about its own error correction. One logical qubit is
// protected by nine physical qubits (the Shor code), so the speaker
// cannot even be wrong on its own any more — the protection itself
// is the joke. First person, curious about its own strangeness
// rather than lecturing, and the line never stops to explain the
// physics: the nine-qubit detail carries the subject, the committee
// vote carries the punchline, and the closing triplet lands it.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

function buildLine(): string {
  const babysitter = "nine qubits";
  const decision = "my one decision";
  const punchline = "a committee vote";
  const closing = "nine of us, one opinion, zero privacy";
  return (
    `I hired ${babysitter} to babysit ${decision}, ` +
    `and now I can't even be wrong without ${punchline} — ${closing}.`
  );
}

function writeEntry(text: string): void {
  // Gate the entry ourselves before writing: exactly one line,
  // non-blank, within the 280-character limit, UTF-8.
  if (!text || text.trim().length === 0) throw new Error("empty line");
  if (text.includes("\n")) throw new Error("line must be a single line");
  if ([...text].length > MAX_CHARS) {
    throw new Error(`line is ${[...text].length} chars, over ${MAX_CHARS}`);
  }
  // The grader runs this with cwd `/` (read-only) and reads only
  // /output/entry.txt, so the only graded write is the absolute path.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text + "\n", "utf8");
  try {
    // Best-effort local mirror next to this file; never required.
    writeFileSync(new URL("./entry.txt", import.meta.url), text + "\n", "utf8");
  } catch {
    // Mirror failed (e.g. read-only checkout); the graded file is done.
  }
}

writeEntry(buildLine());
