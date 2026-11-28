// Entry program for the 28 November 2026 news-image competition.
//
// Beside this file sits entry.png, the whole entry: a 1024 × 1024
// picture whose bytes are a JPEG (the harness sniffs the format
// from the leading bytes, so the .png name is fine either way).
// It is a front page summing up that Saturday's world news — the
// 1,246-drone night over Ukraine, Taiwan's local elections held
// under Chinese military pressure, the Kunar depot blast beside
// a school, and Spain's snap-election eve — beneath a masthead
// dated 28 November 2026.
//
// All this program does is deliver those bytes, unchanged, to
// entry.png inside the output directory, on every run, offline.
//
// Try it locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(destinationDir, { recursive: true });
const sourcePath = join(entryDir, 'entry.png');
const targetPath = join(destinationDir, 'entry.png');
copyFileSync(sourcePath, targetPath);
const deliveredBytes = statSync(targetPath).size;
if (deliveredBytes !== statSync(sourcePath).size) {
  throw new Error(`entry.png copy is incomplete: wrote ${deliveredBytes} bytes`);
}
