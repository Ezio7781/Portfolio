import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const serverDirectory = new URL('../dist/prerender/', import.meta.url);
const htmlPath = new URL('../dist/index.html', import.meta.url);

try {
  const { render } = await import(new URL('../dist/prerender/entry-server.js', import.meta.url));
  const html = await readFile(htmlPath, 'utf8');

  if (!html.includes('<!--app-html-->')) {
    throw new Error('Could not find the prerender root marker in dist/index.html.');
  }

  await writeFile(htmlPath, html.replace('<!--app-html-->', render()), 'utf8');
} finally {
  await rm(fileURLToPath(serverDirectory), { recursive: true, force: true });
}
