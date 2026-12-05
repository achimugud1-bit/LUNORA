import { readdir, readFile, access } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../frontend/dist');
let checked = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = resolve(dir, entry.name);
    if (entry.isDirectory()) { await walk(file); continue; }
    if (extname(file) !== '.html') continue;
    const html = await readFile(file, 'utf8');
    for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
      const url = match[1].split(/[?#]/)[0];
      if (/^(?:[a-z]+:|\/\/)/i.test(url) || !/\.(?:js|css)$/.test(url)) continue;
      const target = url.startsWith('/') ? resolve(root, `.${url}`) : resolve(dirname(file), url);
      await access(target).catch(() => { throw new Error(`${file} references missing asset ${url}`); });
      checked++;
    }
  }
}
await walk(root);
console.log(`Verified ${checked} JavaScript/CSS references across all generated HTML files.`);
