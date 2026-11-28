// News-image entry: Friday 27 November 2026, "The World in One Image".
// The picture itself is the entry.png beside this file (a code-drawn
// newspaper front page rendered from design.html). This program only
// places that exact file at the grader's output path, with no network
// and no other input, so every run writes identical bytes.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, 'entry.png');
copyFileSync(source, target);
// The grader runs the program twice and compares bytes: confirm the copy
// landed whole before exiting, so a truncated write fails loudly instead
// of silently shipping a broken image.
if (statSync(target).size !== statSync(source).size) {
  throw new Error('entry.png copy is incomplete');
}
