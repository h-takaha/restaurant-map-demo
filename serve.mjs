import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/data.json', ['data.json', 'application/json; charset=utf-8']],
  ['/screenshot-desktop.jpg', ['screenshot-desktop.jpg', 'image/jpeg']],
  ['/screenshot-mobile.jpg', ['screenshot-mobile.jpg', 'image/jpeg']],
]);
createServer(async (req, res) => {
  const entry = files.get(new URL(req.url, 'http://127.0.0.1').pathname);
  if (!entry || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end('Not found'); return;
  }
  try {
    const bytes = await readFile(join(root, entry[0]));
    res.writeHead(200, { 'Content-Type': entry[1], 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin' });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch { res.writeHead(404).end('Not found'); }
}).listen(8032, '127.0.0.1', () => console.log('Public sample: http://127.0.0.1:8032/'));
