#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const required = [
  'index.html',
  'mockups/mockup-A.html',
  'mockups/mockup-B.html',
];

for (const rel of required) {
  const path = join(root, rel);
  if (!existsSync(path)) {
    console.error(`build: missing ${rel}`);
    process.exit(1);
  }
}

for (const rel of ['mockups/mockup-A.html', 'mockups/mockup-B.html']) {
  const html = readFileSync(join(root, rel), 'utf8');
  if (
    !html.includes('footer__strip') ||
    !html.includes('footer__links') ||
    !html.includes('footer__item')
  ) {
    console.error(`build: compact footer markup not found in ${rel}`);
    process.exit(1);
  }
}

console.log('build: ok');