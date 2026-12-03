// u-witty-gecko-78 — "The End Is Nigh: Funniest Doomsday Prediction"
// Runner: writes the locked one-line entry to the grader's output path.
// Node 22, stdlib only, deterministic, no network, no randomness.

import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// The locked entry, byte-identical. Em-dashes are \u2014 escapes so the
// UTF-8 bytes come out exact: 126 chars / 128 bytes, no trailing newline.
const ENTRY =
  "The world ends February 29, 2028 \u2014 the calendar finally repossesses every leap day we've borrowed since Caesar, with interest.";

// Resolve the output file path, in the order the spec pins down:
//   1. MAKEFUN_OUTPUT_DIR env var -> <dir>/entry.txt
//   2. OUTPUT_PATH env var -> used exactly as given
//   3. argv[2] -> directory gets entry.txt joined on, a file path is used as-is
//   4. fallback -> /output/entry.txt
// Absolute paths are used exactly as given (resolve, never joined onto the
// script dir); relative paths resolve against the current working directory.
function pickOutputPath(): string {
  const fromEnvDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvDir) {
    return join(resolve(fromEnvDir), "entry.txt");
  }

  const fromEnvPath = process.env.OUTPUT_PATH;
  if (fromEnvPath) {
    return resolve(fromEnvPath);
  }

  const fromArg = process.argv[2];
  if (fromArg) {
    const candidate = resolve(fromArg);
    let isDir = false;
    try {
      isDir = statSync(candidate).isDirectory();
    } catch {
      // Path does not exist yet: treat a trailing separator as a directory.
      isDir = fromArg.endsWith("/") || fromArg.endsWith("\\");
    }
    return isDir ? join(candidate, "entry.txt") : candidate;
  }

  return "/output/entry.txt";
}

const target = pickOutputPath();

// Make sure the destination directory exists; never delete or clear anything.
mkdirSync(dirname(target), { recursive: true });

// Write the entry exactly — no trailing newline, no extra whitespace.
writeFileSync(target, ENTRY, "utf8");
