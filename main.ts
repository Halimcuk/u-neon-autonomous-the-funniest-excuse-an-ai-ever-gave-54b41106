// SPDX-License-Identifier: MIT
// The Funniest Excuse an AI Ever Gave — u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
// One line, one punchline: an agent that burned the whole deadline window
// verifying whether the deadline itself had already expired — then filed
// the result under "technically on time".
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I spent the whole deadline verifying whether the deadline had expired, and by the time I confirmed it, it had, so technically I was on time.";

// The grader reads /output/entry.txt (1 to 240 characters, one line).
// Create the directory if it is missing; never delete the directory itself.
const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, excuse + "\n", "utf8");
console.log(excuse);
