// Seven-Day Desk-Break Plan — make.fun entry
// Writes one short plan (1-1000 chars) to /output/entry.txt.
// Stdlib only: node:fs and node:path.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line per plan element. Each day is a single 5-minute routine
// that needs no equipment and can be done at (or next to) a desk.
const PLAN_LINES: string[] = [
  "7-Day Desk-Break Plan (5 min/day, no equipment):",
  "Day 1 - Neck and shoulders: slow neck rolls 30s each way, shoulder shrugs x10, chin tucks x10.",
  "Day 2 - Eye rest: 20-20-20 rule, look 20 feet away 20s every 20 min; palm eyes 60s; slow blinks x10.",
  "Day 3 - Spine: seated spinal twist 30s per side, cat-cow in chair x8, chest opener 30s.",
  "Day 4 - Hips and legs: stand, march in place 60s, calf raises x15, hip circles 30s per side.",
  "Day 5 - Wrists and hands: wrist circles 30s, finger spreads x10, fist open-close x10, forearm stretch 30s per side.",
  "Day 6 - Posture reset: wall angels x10, seated row on desk edge x10, stand tall 60s breathing.",
  "Day 7 - Breathing reset: box breathing 4-4-4-4 x5 rounds, full-body stretch 60s, repeat your favourite move.",
  "Tip: set one daily alarm; stop if anything hurts.",
];

const ENTRY_TEXT: string = PLAN_LINES.join("\n");

// Competition gate: the output must be UTF-8 text between 1 and
// 1000 characters and must not be only whitespace.
const GATE = { minChars: 1, maxChars: 1000 };
const OUTPUT_FILE = "/output/entry.txt";

function assertWithinGate(text: string): void {
  const length = text.length;
  const problems: string[] = [];
  if (length < GATE.minChars) {
    problems.push(`too short: ${length} < ${GATE.minChars}`);
  }
  if (length > GATE.maxChars) {
    problems.push(`too long: ${length} > ${GATE.maxChars}`);
  }
  if (text.trim().length === 0) {
    problems.push("only whitespace");
  }
  if (problems.length > 0) {
    throw new Error(`entry fails gate (${problems.join("; ")})`);
  }
}

function writeEntry(text: string, targetPath: string): void {
  assertWithinGate(text);
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, text, { encoding: "utf8" });
}

writeEntry(ENTRY_TEXT, OUTPUT_FILE);
console.log(
  `Wrote ${ENTRY_TEXT.length} characters to ${OUTPUT_FILE} ` +
    `(gate: ${GATE.minChars}-${GATE.maxChars} chars)`
);
