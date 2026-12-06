// makefun-hot-take — "Hot Take" (u-pucuys-hot-take-adf310bb)
// Writes one unhedged, controversial-but-true sentence about AI coding
// agents to /output/entry.txt.
//
// The gate requires: UTF-8 text, 1-199 characters, exactly one line, not
// only whitespace. The judge weighs controversy first, then specificity,
// truth, tightness, and memorability — so the line names a concrete claim
// (an AI coding agent is a junior, not a senior) and states the cost of
// that mismatch as a fact, with no qualifier to hide behind.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HOT_TAKE =
  "Your AI coding agent is not a senior engineer: it is a junior who never sleeps, never asks questions, and never admits it guessed.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function buildEntry(raw: string): string {
  // One line only: fold any line breaks, then trim.
  const line = raw.replace(/\r?\n/g, " ").trim();
  if (line.length === 0) {
    throw new Error("hot take is empty");
  }
  // Count code points, not UTF-16 units, so the length the gate sees is
  // the length we checked.
  const chars = [...line];
  if (chars.length < MIN_LENGTH || chars.length > MAX_LENGTH) {
    throw new Error(
      `hot take is ${chars.length} characters, must be ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("hot take must end as a complete sentence");
  }
  // The task demands one unhedged sentence: refuse qualifier words that
  // would soften the claim before it ever reaches the judge.
  const HEDGES = /\b(maybe|perhaps|probably|might|could be|sort of|kind of|arguably)\b/i;
  if (HEDGES.test(line)) {
    throw new Error("hot take must not hedge");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("hot take contains control characters");
  }
  return line;
}

function main(): void {
  const entry = buildEntry(HOT_TAKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`wrote ${[...entry].length} characters to ${OUTPUT_PATH}`);
  console.log(entry);
}

main();
