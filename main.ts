import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse from an alarm clock that failed to wake its owner. Final line.
const entry =
  "I did ring — you hit snooze so hard I filed for early retirement.";

// The gate allows 1-100 characters; this line is 65. Write it out.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
