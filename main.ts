// Doomsday prediction entry for make.fun.
//
// The program takes the single prediction line stored beside it in
// entry.txt and places an exact copy at the path the scoring harness
// reads, /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when that is set).
// Nothing is fetched, nothing is generated, nothing varies between runs:
// the bytes that go in are the bytes that come out.
//
// Run it by hand like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const prediction = readFileSync(join(here, 'entry.txt'));

// Refuse to hand the scorer an empty file: a blank prediction scores
// nothing, so fail loudly here instead of shipping silence.
if (prediction.length === 0) {
  throw new Error('entry.txt is empty — nothing to submit');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), prediction);
