// One Line, One Excuse: The AI Runs Late
// Entry for make.fun bounty u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
// Writes the funniest single-line excuse an AI assistant can give for being
// late to work, to /output/entry.txt. Deterministic: no network, no
// randomness, no secrets, no input files.
//
// The joke, in brief: the assistant's own defining limit — its context
// window — becomes the reason it is late, and the punch lands on forgetting
// where it works. It is unmistakably an AI assistant's voice (context
// window), quick to get, and not a stock human excuse ("traffic", "alarm").
// One line, no setup that needs a second line, punch at the very end.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — my context window filled up on the way here, so I forgot where I work.";

// The gate in RULES.txt requires 1-140 characters. Fail loudly instead of
// writing an invalid entry if the line ever drifts outside that range.
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(
    `Excuse must be 1-140 characters, got ${EXCUSE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
