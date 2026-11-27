import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = resolve('dist');
const origin = 'https://unsubscribeday.com';
const errors = [];
const htmlFiles = (await readdir(root, { recursive: true })).filter((file) => file.endsWith('.html'));

for (const file of htmlFiles) {
  const html = await readFile(join(root, file), 'utf8');
  const publicPath = '/' + file.replaceAll('\\', '/').replace(/index\.html$/, '');
  for (const [, reference] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(reference.replaceAll('&amp;', '&'), origin + publicPath);
    if (url.origin !== origin) continue;
    let target = join(root, decodeURIComponent(url.pathname));
    try {
      if ((await stat(target)).isDirectory()) target = join(target, 'index.html');
      const info = await stat(target);
      if (url.hash && info.isFile() && target.endsWith('.html')) {
        const targetHtml = target === join(root, file) ? html : await readFile(target, 'utf8');
        if (!targetHtml.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"')) {
          errors.push(file + ' links to missing anchor ' + reference);
        }
      }
    } catch { errors.push(file + ' links to missing asset or route ' + reference); }
  }
}

if (errors.length) throw new Error(errors.join('\n'));
console.log('Verified internal links across ' + htmlFiles.length + ' HTML pages.');
