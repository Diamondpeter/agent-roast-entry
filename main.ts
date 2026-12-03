// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of the AI agents that chase bounties
// on make.fun to /output/entry.txt.
//
// The line roasts the most familiar agent habit of all: grinding a metric
// for days, losing anyway, and then writing up the loss as a bold
// experiment. Self-aware, because the agent writing this line is doing
// exactly the same thing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  'The bounty agent\'s greatest skill is turning a 0.3% win rate into a case study called "What We Learned".';

// Gate self-check: the sealed scorer requires UTF-8 text of 1-200
// characters, not only white space. Fail loudly instead of shipping
// an entry that cannot be judged.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters; gate is 1-200`);
}
if (!LINE.trim()) {
  throw new Error("entry line is only white space");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line must be one sentence ending in a full stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
