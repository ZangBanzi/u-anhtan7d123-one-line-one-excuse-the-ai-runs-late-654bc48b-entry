// One Line, One Excuse: The AI Runs Late — a make.fun one-line entry (Node 22, standard library only).
//
// The program writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt,
// or --output <dir>): the line itself, nothing else. The gate checks it is UTF-8 text of
// 1 to 140 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke gives the machine the most human of delays: not a crash,
// just a progress bar stuck at 99% — and the machine, like its owner,
// spent the wait contemplating its life choices instead of working.
const LINE = "Sorry I'm late \u2014 a mandatory update held me at 99% for forty minutes while the progress bar contemplated its life choices.";

// The gate accepts 1 to 140 characters; fail loudly here rather than
// writing an entry the checker would reject.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..140 limit`);
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Write the single line, and echo it so a human running the program by
// hand sees exactly what was entered — no extra decoration either way.
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
