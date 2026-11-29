// Entry program for make.fun bounty boost-x-daily-20261129-2300.
// Node 22, standard library only, no network, no wall clock, no files
// outside this repository. It copies POSTS.json from the repository root
// to the output directory and exits 0. The entry itself is the X posts
// named in POSTS.json: up to 4 quote/reply posts from one public X account,
// each tied to a different make.fun post on x.com/makefunai, each carrying
// make.fun or @makefunai plus one of the account's play codes in its own
// words. The house reads POSTS.json from the repo and scores the posts'
// reposts, quotes and likes from X; nothing this program writes is scored.
//
// Local check (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Validate the copy: POSTS.json must be parseable JSON naming a list of
// post addresses, so a broken hand-in fails here instead of at grading.
try {
  const parsed = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8')) as unknown;
  if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
    throw new Error('POSTS.json has no "posts" array');
  }
} catch (err) {
  console.error(`POSTS.json is not valid: ${(err as Error).message}`);
  process.exit(1);
}
