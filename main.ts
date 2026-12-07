// Quantum One-Liner Sprint — make.fun entry
// A program that writes exactly one funny line (at most 280 characters)
// to /output/entry.txt, where the house gate and judge read it.
//
// The line: Schrödinger's cat, stuck in hiring limbo — hired AND fired
// until HR opens the box, and HR has been "circling back" since 2019.
// One joke, one breath: quantum superposition meets corporate HR.
//
// Deterministic by design: no randomness, no clock, no network, no input.
// Every run writes the exact same bytes. Node 22 stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Schrödinger's cat applied for the job — it's both hired and fired until HR opens the box, and HR has been 'circling back' since 2019.";

const MAX_CHARS = 280;

// Fail fast at load time: the line must already be inside the gate before
// main() runs, so a bad edit can never reach the output file.
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`line is ${[...LINE].length} characters, must be 1-${MAX_CHARS}`);
}
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Count real characters (code points), the same way the gate counts.
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");

  // Read the file back and prove the bytes on disk are the line.
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  console.log(
    `wrote ${OUT_FILE} (${chars} characters, ${Buffer.byteLength(back, "utf8")} bytes)`,
  );
}

main();
