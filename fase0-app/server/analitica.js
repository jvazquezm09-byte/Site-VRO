// Guarda eventos de uso en data/eventos.jsonl (una línea por evento) y calcula los agregados de la página de analítica.
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ARCHIVO = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'eventos.jsonl');
const TIPOS = ['page_view', 'jugada_view', 'descarga', 'busqueda'];
const DIA = 86400000;

const texto = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Valida y recorta el evento del cliente. El servidor pone la hora; no se guarda IP.
export function normalizarEvento(e) {
  if (!e || !TIPOS.includes(e.tipo)) return null;
  const visitante = texto(e.visitante, 64);
  const sesion = texto(e.sesion, 64);
  if (!visitante || !sesion) return null;
  const evento = { tipo: e.tipo, visitante, sesion, ts: Date.now() };
  if (e.tipo === 'jugada_view') evento.jugada = texto(e.jugada, 40);
  if (e.tipo === 'page_view') evento.ruta = texto(e.ruta, 40);
  if (e.tipo === 'descarga') evento.nombre = texto(e.nombre, 200);
  if (e.tipo === 'busqueda') {
    evento.termino = texto(e.termino, 100).toLowerCase();
    evento.resultados = Number.isInteger(e.resultados) ? e.resultados : 0;
    if (!evento.termino) return null;
  }
  return evento;
}

export async function guardarEvento(evento) {
  await mkdir(dirname(ARCHIVO), { recursive: true });
  await appendFile(ARCHIVO, JSON.stringify(evento) + '\n');
}

async function leerEventos() {
  try {
    const lineas = (await readFile(ARCHIVO, 'utf8')).split('\n').filter(Boolean);
    return lineas.map((l) => JSON.parse(l));
  } catch {
    return [];
  }
}

const contar = (lista, clave) => lista.reduce((m, e) => ((m[clave(e)] = (m[clave(e)] ?? 0) + 1), m), {});
const top = (obj, n) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(([nombre, total]) => ({ nombre, total }));

// Agregados del periodo de `dias` días que termina ahora. Compara visitantes con el periodo anterior.
export async function resumenAnalitica(dias = 30, ahora = Date.now()) {
  const todos = await leerEventos();
  const inicio = ahora - dias * DIA;
  const eventos = todos.filter((e) => e.ts >= inicio && e.ts <= ahora);
  const previos = todos.filter((e) => e.ts >= inicio - dias * DIA && e.ts < inicio);
  const visitantes = new Set(eventos.map((e) => e.visitante)).size;
  const visitantesPrevios = new Set(previos.map((e) => e.visitante)).size;

  const vistas = eventos.filter((e) => e.tipo === 'jugada_view');
  const descargas = eventos.filter((e) => e.tipo === 'descarga');
  const busquedas = eventos.filter((e) => e.tipo === 'busqueda');
  const sinHallazgo = busquedas.filter((e) => e.resultados === 0);

  // Serie diaria para la gráfica: visitantes y descargas por día.
  const serie = [];
  for (let i = dias - 1; i >= 0; i--) {
    const d0 = new Date(ahora - i * DIA);
    const fecha = d0.toISOString().slice(0, 10);
    const del = eventos.filter((e) => new Date(e.ts).toISOString().slice(0, 10) === fecha);
    serie.push({
      fecha,
      visitantes: new Set(del.map((e) => e.visitante)).size,
      sesiones: new Set(del.map((e) => e.sesion)).size,
      descargas: del.filter((e) => e.tipo === 'descarga').length,
    });
  }

  // Visitantes anónimos: sesiones, última jugada vista y última visita.
  const porVisitante = {};
  for (const e of eventos) {
    const v = (porVisitante[e.visitante] ??= { id: e.visitante, sesiones: new Set(), ultimaJugada: null, ultimaVisita: 0 });
    v.sesiones.add(e.sesion);
    if (e.ts >= v.ultimaVisita) v.ultimaVisita = e.ts;
    if (e.tipo === 'jugada_view' && e.ts >= (v.tsJugada ?? 0)) {
      v.ultimaJugada = e.jugada;
      v.tsJugada = e.ts;
    }
  }
  const directorio = Object.values(porVisitante)
    .map((v) => ({ id: v.id, sesiones: v.sesiones.size, ultimaJugada: v.ultimaJugada, ultimaVisita: v.ultimaVisita }))
    .sort((a, b) => b.ultimaVisita - a.ultimaVisita);

  return {
    dias,
    generado: ahora,
    visitantes,
    visitantesPrevios,
    sesiones: new Set(eventos.map((e) => e.sesion)).size,
    eventos: eventos.length,
    vistasJugada: contar(vistas, (e) => e.jugada),
    descargas: descargas.length,
    descargasPorNombre: top(contar(descargas, (e) => e.nombre), 10),
    busquedas: busquedas.length,
    sinHallazgo: sinHallazgo.length,
    terminosSinHallazgo: top(contar(sinHallazgo, (e) => e.termino), 10),
    serie,
    directorio: directorio.slice(0, 50),
  };
}
