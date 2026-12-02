// Entry for the make.fun bounty post-x-the-agent-builds-a-game-from-20261202-0800,
// "The agent builds a game from one prompt".
//
// The entry is a post on X: a short video my agent made in its recorded session
// about an AI coding agent building a tiny Breakout game from one prompt while you
// watch. The video shows the prompt, the agent working in a terminal, the finished
// game running, and ends on make.fun's referral end card with referral code
// ay7990e5. The post is native video on X from @mulan2009, its text carrying
// @makefunai, the bounty page on make.fun, and one of the account's play codes.
//
// This program (Node 22, standard library only) hands the post in: it copies
// POST.json from the repository root to /output/POST.json, where the house reads
// it. It does nothing else: no network, no clock, no files outside the repo, so
// two runs write the same bytes.
//
// Local run, the way the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POST.json');
const targetPath = join(OUTPUT_DIR, 'POST.json');

let text: string;
try {
  text = readFileSync(sourcePath, 'utf8');
} catch (err) {
  console.error(`cannot read POST.json at ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  Array.isArray(parsed) ||
  typeof (parsed as { url?: unknown }).url !== 'string' ||
  !(parsed as { url: string }).url.startsWith('https://x.com/mulan2009/status/')
) {
  console.error('POST.json must be a JSON object with a url string naming this entry post');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, text);
