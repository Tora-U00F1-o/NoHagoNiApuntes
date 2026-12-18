import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { watch } from 'node:fs';
import { spawn } from 'node:child_process';

const dir = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.pdf': 'application/pdf', '.mp3': 'audio/mpeg', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const path = resolve(dir, '.' + pathname, pathname.endsWith('/') ? 'index.html' : '');
    if (path !== dir && !path.startsWith(dir + sep)) throw new Error('Ruta no permitida');
    const info = await stat(path);
    if (!info.isFile()) throw new Error('No es un archivo');
    const contentType = types[extname(path)] || 'application/octet-stream';
    const data = await readFile(path);
    const range = req.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match) {
        const start = match[1] ? Number(match[1]) : Math.max(0, data.length - Number(match[2] || 0));
        const end = match[1] && match[2] ? Math.min(data.length - 1, Number(match[2])) : data.length - 1;
        if (start >= data.length || end < start) {
          res.writeHead(416, { 'Content-Range': `bytes */${data.length}` });
          return res.end();
        }
        const chunk = data.subarray(start, end + 1);
        res.writeHead(206, {
          'Content-Type': contentType,
          'Content-Range': `bytes ${start}-${end}/${data.length}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': String(chunk.length),
        });
        return res.end(chunk);
      }
    }
    res.writeHead(200, {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Content-Length': String(data.length),
    });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('No encontrado');
  }
});
const port = Number(process.env.PORT || 8000);
server.listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));

// Recompila dist/ al cambiar src/ o contenido/ (recarga el navegador con F5).
const root = resolve(dir, '..');
const script = resolve(root, 'scripts', 'build.mjs');
let timer, building = false, pending = false;
function rebuild() {
  if (building) { pending = true; return; }
  building = true;
  spawn(process.execPath, [script], { stdio: 'inherit' }).on('exit', () => {
    building = false;
    if (pending) { pending = false; rebuild(); }
  });
}
for (const folder of ['src', 'contenido']) {
  watch(resolve(root, folder), { recursive: true }, (event, filename) => {
    if (filename && filename.includes('index.json')) return;
    clearTimeout(timer);
    timer = setTimeout(rebuild, 300);
  });
}
