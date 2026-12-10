// Pruebas del guardado y los agregados. Uso: node --test server/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizarEvento } from './analitica.js';

test('normalizarEvento descarta tipos desconocidos y campos vacíos', () => {
  assert.equal(normalizarEvento({ tipo: 'otro', visitante: 'a', sesion: 'b' }), null);
  assert.equal(normalizarEvento({ tipo: 'busqueda', visitante: 'a', sesion: 'b', termino: '  ' }), null);
  assert.equal(normalizarEvento({ tipo: 'page_view', sesion: 'b' }), null);
});

test('normalizarEvento recorta textos y normaliza búsquedas', () => {
  const e = normalizarEvento({ tipo: 'busqueda', visitante: 'v', sesion: 's', termino: ' RFx ', resultados: 0 });
  assert.equal(e.termino, 'rfx');
  assert.equal(e.resultados, 0);
  const d = normalizarEvento({ tipo: 'descarga', visitante: 'v', sesion: 's', nombre: 'x'.repeat(500) });
  assert.equal(d.nombre.length, 200);
});
