// News Image, 28 November 2026 — the entry program.
//
// The entry is the picture beside this file: entry.png holds a
// JPEG (the gate tells PNG from JPEG by the first bytes; the
// name stays entry.png either way), 1024 × 1024, drawn to sum up
// the day's world news — the night of the 1,246 drones over
// Ukraine, Taiwan voting under China's shadow, the blast beside
// a school in Kunar and Spain's snap-election eve, under one
// dated masthead. This program's whole job is to put those exact
// bytes at /output/entry.png, identically on every run, with no
// network.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const source = join(here, 'entry.png');
const target = join(outDir, 'entry.png');
copyFileSync(source, target);
if (statSync(target).size !== statSync(source).size) { throw new Error('entry.png copy is incomplete'); }
