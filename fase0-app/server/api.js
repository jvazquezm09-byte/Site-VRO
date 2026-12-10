// Rutas /api/* compartidas por server.js (producción) y el middleware de Vite (desarrollo).
import { timingSafeEqual } from 'node:crypto';
import { guardarEvento, normalizarEvento, resumenAnalitica } from './analitica.js';

const LIMITE_BODY = 4096;

// Por HTTP en la red local el navegador no manda Sec-Fetch-Site; entonces se compara el Referer (o Origin) con el Host.
// shortcut: solo frena navegadores de otros sitios, no a alguien que falsee cabeceras; usar HTTPS para algo más fuerte.
function mismoOrigen(req) {
  const fetchSite = req.headers['sec-fetch-site'];
  if (fetchSite) return fetchSite === 'same-origin';
  const origen = req.headers.origin ?? req.headers.referer;
  if (!origen) return false;
  try {
    return new URL(origen).host === req.headers.host;
  } catch {
    return false;
  }
}

// Token compartido en la variable ANALITICA_TOKEN. Sin variable, la analítica queda cerrada.
function tokenValido(req) {
  const esperado = process.env.ANALITICA_TOKEN ?? '';
  const enviado = (req.headers.authorization ?? '').replace(/^Bearer /, '');
  if (!esperado || !enviado) return false;
  const a = Buffer.from(enviado);
  const b = Buffer.from(esperado);
  return a.length === b.length && timingSafeEqual(a, b);
}

const json = (res, codigo, cuerpo) => {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(cuerpo));
};

// Devuelve true si la petición era de la API y ya fue respondida.
export async function manejarApi(req, res) {
  const url = new URL(req.url, 'http://localhost');
  if (!url.pathname.startsWith('/api/')) return false;
  // Solo acepta peticiones hechas por las páginas del propio sitio. Esto frena a otros sitios web y a curl; no protege contra alguien con acceso a la red que use las herramientas del navegador.
  if (!mismoOrigen(req)) {
    json(res, 403, { error: 'origen no permitido' });
    return true;
  }
  if (url.pathname === '/api/eventos' && req.method === 'POST') {
    let cuerpo = '';
    for await (const trozo of req) {
      cuerpo += trozo;
      if (cuerpo.length > LIMITE_BODY) return json(res, 413, { error: 'demasiado grande' }), true;
    }
    let evento = null;
    try {
      evento = normalizarEvento(JSON.parse(cuerpo));
    } catch {
      evento = null;
    }
    if (!evento) return json(res, 400, { error: 'evento inválido' }), true;
    await guardarEvento(evento);
    json(res, 204, null);
    return true;
  }
  if (url.pathname === '/api/analitica' && req.method === 'GET') {
    if (!process.env.ANALITICA_TOKEN) return json(res, 503, { error: 'ANALITICA_TOKEN no configurado' }), true;
    if (!tokenValido(req)) return json(res, 401, { error: 'token incorrecto' }), true;
    const dias = Math.min(Math.max(parseInt(url.searchParams.get('dias'), 10) || 30, 1), 365);
    json(res, 200, await resumenAnalitica(dias));
    return true;
  }
  return false;
}
