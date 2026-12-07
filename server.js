const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT || 42832);
const mime = { '.html':'text/html; charset=utf-8', '.otf':'font/otf', '.ttf':'font/ttf', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.gif':'image/gif' };
http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end(); }
  const file = path.resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  if (!(file === path.join(root, 'index.html') || file.startsWith(path.join(root, 'assets') + path.sep))) { res.writeHead(404); return res.end(); }
  fs.readFile(file, (error, bytes) => {
    if (error) { res.writeHead(error.code === 'ENOENT' ? 404 : 500); return res.end(); }
    res.writeHead(200, { 'content-type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control':'no-store', 'x-content-type-options':'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  });
}).listen(port, '127.0.0.1', () => console.log(`하루결 다이어리: http://127.0.0.1:${port}`));