// Fails the build if a /work URL appears anywhere in src/. The section moved
// to /projects with no redirects (nothing was deployed under /work yet), so a
// /work link would point at a page that doesn't exist.
//
// A URL here is "/work" at the start of a path: after a quote, backtick,
// "(", "=", whitespace or line start, and followed by "/", "?", "#", a quote,
// ")" , whitespace or the end of the line. Module paths such as
// '../data/work' and folders such as src/content/work/ are not URLs and are
// not matched, because a letter or dot comes right before their "/work".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = ['src'];
const TEXT = /\.(astro|md|mdx|ts|js|mjs|json|css|html|ya?ml)$/i;
const URL = /(?<=^|["'`(=\s])\/work(?=[/?#"'`)\s]|$)/g;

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
    const rel = path.relative(root, file).split(path.sep).join('/');
    fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
      for (const m of line.matchAll(URL)) hits.push(`${rel}:${i + 1}:${m.index + 1}  ${line.trim().slice(0, 90)}`);
    });
  }
}

if (hits.length) {
  console.error(`check-urls: ${hits.length} link(s) to /work found. That section lives at /projects now and /work has no redirects.\n`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log(`check-urls: no /work URLs in ${DIRS.join(', ')}.`);
