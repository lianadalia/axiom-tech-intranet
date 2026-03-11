import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, 'prototype');
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript' };

http.createServer((req, res) => {
  let urlPath = req.url === '/' ? '/index-nav.html' : req.url;
  const fp = path.join(dir, urlPath);
  if (!fs.existsSync(fp)) {
    res.writeHead(404);
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': mime[path.extname(fp)] || 'text/plain' });
  fs.createReadStream(fp).pipe(res);
}).listen(8090, () => console.log('Server on http://localhost:8090'));
