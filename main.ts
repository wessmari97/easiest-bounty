// The Easiest Bounty in the World — make.fun bounty
// u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7.
//
// The entry is a single word: the strangest, funniest, most surprising word
// that could plausibly win a contest about being a word. The word below is
// "Bamboozled" — the word itself is a small ambush: it sounds like a joke,
// it means being fooled, and entering it in a contest for the easiest
// bounty in the world is exactly the trick it describes.
//
// This program writes the word to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text ever stops being one word within 80 chars.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = 'Bamboozled';

if (WORD.length < 1 || WORD.length > 80 || /\s/.test(WORD)) {
  console.error(`entry refusal: "${WORD}" is not a single word within the gate's 1..80 cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), WORD);
console.log(`entry.txt delivered: "${WORD}" (${WORD.length} characters)`);
