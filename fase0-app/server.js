// Sirve el build estático de la app (dist/) con Node, sin dependencias.
import { createServer as crearHttp } from 'node:http';
import { createServer as crearHttps } from 'node:https';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { manejarApi } from './server/api.js';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'dist');
const port = process.env.PORT || 3000;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
};

if (!existsSync(root)) {
  console.error('No existe dist/. Ejecuta `npm run build` primero.');
  process.exit(1);
}

const manejar = async (req, res) => {
  if (await manejarApi(req, res)) return;
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  let filePath = normalize(join(root, urlPath));
  if (!filePath.startsWith(root)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  // Rutas sin extensión (o inexistentes) caen en index.html
  if (!existsSync(filePath) || urlPath === '/') filePath = join(root, 'index.html');

  try {
    const body = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': types[extname(filePath)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
};

// Con HTTPS_CERT y HTTPS_KEY (rutas a los archivos PEM) sirve por https; si no, por http.
const { HTTPS_CERT, HTTPS_KEY } = process.env;
const https = HTTPS_CERT && HTTPS_KEY;
const servidor = https
  ? crearHttps({ cert: readFileSync(HTTPS_CERT), key: readFileSync(HTTPS_KEY) }, manejar)
  : crearHttp(manejar);
servidor.listen(port, () => {
  console.log(`Jugadas Fase 0 en ${https ? 'https' : 'http'}://localhost:${port}`);
});
