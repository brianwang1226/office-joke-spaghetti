import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt must be UTF-8 text of 1-199 chars, one sentence.
// The line: an office team-building joke, verified against the winner
// study (rounds 3-4): beat 1 is the spaghetti tower collapsing in four
// minutes; beat 2 is HR calling it a metaphor for resilience; the kicker
// ("we call it Tuesday") is four words and explains nothing. 125 chars
// is 62.8% of the 199 cap, one sentence, no trailing newline.
const ENTRY =
  "Team building: our spaghetti tower collapsed in four minutes, HR called it a metaphor for resilience, and we call it Tuesday.";

const size = [...ENTRY].length;
if (size < 1 || size > 199) {
  throw new Error(`Entry is ${size} chars, gate is 1-199`);
}
if ([...ENTRY].filter((c) => c === ".").length !== 1) {
  throw new Error("Entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
