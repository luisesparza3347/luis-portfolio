// Fails the build if a typed arrow (U+2190 to U+2193) appears anywhere in
// src/ outside Arrow.astro, so new folders are covered automatically. The
// self-hosted Plex files are Latin-1 subsets with no arrow glyphs, so a typed
// arrow would render in the fallback font. Use <Arrow direction="right|left|down" /> instead.
// Also catches the HTML entity and escape spellings of the same characters.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = ['src'];
const ALLOWED = new Set([path.join('src', 'components', 'Arrow.astro')]);
const TEXT = /\.(astro|md|mdx|ts|js|mjs|json|css|html|ya?ml)$/i;
const ARROW = /[\u2190-\u2193]|&(?:l|u|r|d)arr;|&#(?:8592|8593|8594|8595);|&#x0*219[0-3];|\\u219[0-3]|\\u\{219[0-3]\}/gi;

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (TEXT.test(entry.name)) yield p;
  }
}

const hits = [];
for (const dir of DIRS) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of walk(abs)) {
    const rel = path.relative(root, file);
    if (ALLOWED.has(rel)) continue;
    fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
      for (const m of line.matchAll(ARROW)) hits.push(`${rel.split(path.sep).join('/')}:${i + 1}:${m.index + 1}  ${JSON.stringify(m[0])}  ${line.trim().slice(0, 80)}`);
    });
  }
}

if (hits.length) {
  console.error(`check-arrows: ${hits.length} typed arrow(s) found. The site fonts have no arrow glyphs, so these would render in the fallback font.`);
  console.error('Use <Arrow direction="right|left|down" /> from src/components/Arrow.astro instead.\n');
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log(`check-arrows: no typed arrows in ${DIRS.join(', ')}.`);
