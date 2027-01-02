import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Beasties from 'beasties';

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');

// Inline the CSS each prerendered page needs for first paint, and load the
// full stylesheet without blocking that paint. The stylesheet file itself is
// left intact so later client-side navigation still has every rule.
const beasties = new Beasties({
  path: distDir,
  publicPath: '/',
  preload: 'swap',
  pruneSource: false,
  reduceInlineStyles: false,
  mergeStylesheets: false,
  inlineFonts: false,
  preloadFonts: false,
  logLevel: 'warn',
});

const files = [];
const walk = async (dir) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'elearning-portfolio') continue;
      await walk(full);
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
};

await walk(distDir);
let processed = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  if (!html.includes('rel="stylesheet"') || html.includes('<style>')) continue;
  await writeFile(file, await beasties.process(html));
  processed += 1;
}
console.log('inlined critical CSS in', processed, 'HTML files');
