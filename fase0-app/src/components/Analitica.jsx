import { useEffect, useState } from 'react';
import { etapas, jugadas } from '../data';

// Métricas reales: cada cifra sale de /api/analitica (eventos guardados por el sitio).
const periodos = [
  { dias: 7, texto: '7 días' },
  { dias: 30, texto: '30 días' },
  { dias: 90, texto: 'Trimestre' },
  { dias: 365, texto: 'Año móvil' },
];

const fmt = (n) => n.toLocaleString('es-MX');
const fechaCorta = (f) => new Date(`${f}T00:00:00`).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
const fechaHora = (ts) => new Date(ts).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' });
const nombreEtapa = (id) => etapas.find((e) => e.id === id)?.label ?? id;
const nombreJugada = (id) => jugadas.find((j) => j.id === id)?.titulo ?? id ?? '—';

// Gráfica de líneas con área opcional. `series` = [{ clave, color }]; la primera lleva área.
function Grafica({ serie, series, etiqueta }) {
  const n = serie.length;
  const max = Math.max(1, ...serie.flatMap((p) => series.map((s) => p[s.clave])));
  const x = (i) => 90 + (n > 1 ? (i * 720) / (n - 1) : 0);
  const y = (v) => 280 - (v / max) * 260;
  const puntos = (clave) => serie.map((p, i) => `${x(i)},${y(p[clave])}`).join(' ');
  const paso = Math.max(1, Math.ceil(n / 6));
  return (
    <svg viewBox="0 0 900 300" role="img" aria-label={etiqueta}>
      <defs>
        <linearGradient id="an-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#802973" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#802973" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((f) => {
        const v = Math.round(max * f);
        return (
          <g key={f}>
            <line x1="60" x2="840" y1={y(max * f)} y2={y(max * f)} className="an-grid" />
            <text x="36" y={y(max * f) + 4} className="an-eje">{fmt(v)}</text>
          </g>
        );
      })}
      {n > 0 && (
        <polygon points={`${x(0)},280 ${puntos(series[0].clave)} ${x(n - 1)},280`} fill="url(#an-area)" />
      )}
      {series.map((s) => (
        <polyline key={s.clave} points={puntos(s.clave)} fill="none" stroke={s.color} strokeWidth="3" strokeLinejoin="round" />
      ))}
      {serie.map((p, i) => i % paso === 0 && (
        <text key={p.fecha} x={x(i)} y="298" textAnchor="middle" className="an-eje-x">{fechaCorta(p.fecha)}</text>
      ))}
    </svg>
  );
}

export default function Analitica({ token, onNoAutorizado }) {
  const [dias, setDias] = useState(30);
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(false);
  const [buscar, setBuscar] = useState('');

  useEffect(() => {
    let vigente = true;
    setError(false);
    fetch(`/api/analitica?dias=${dias}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => {
        if (r.status === 401) return onNoAutorizado();
        if (!r.ok) throw new Error(String(r.status));
        return r.json().then((d) => vigente && setDatos(d));
      })
      .catch(() => vigente && setError(true));
    return () => { vigente = false; };
  }, [dias, token]);

  if (error) return <section className="panel an-acceso"><p>No se pudieron cargar las métricas. Intenta de nuevo más tarde.</p></section>;
  if (!datos) return <section className="panel an-acceso"><p className="muted">Cargando métricas…</p></section>;

  const totalVistas = Object.values(datos.vistasJugada).reduce((a, b) => a + b, 0);
  const porJugada = jugadas.map((j) => ({ id: j.id, titulo: j.titulo, etapa: j.etapa, total: datos.vistasJugada[j.id] ?? 0 }));
  const top5 = [...porJugada].sort((a, b) => b.total - a.total).slice(0, 5);
  const top5Total = top5.reduce((a, b) => a + b.total, 0);
  const puntosCiegos = [...porJugada].sort((a, b) => a.total - b.total).slice(0, 3);
  const cambio = datos.visitantesPrevios
    ? `${datos.visitantes >= datos.visitantesPrevios ? '+' : ''}${Math.round(((datos.visitantes - datos.visitantesPrevios) / datos.visitantesPrevios) * 100)}% vs periodo anterior`
    : 'Sin periodo anterior para comparar';
  const directorio = datos.directorio.filter((v) => v.id.toLowerCase().includes(buscar.trim().toLowerCase()));
  const periodoTexto = periodos.find((p) => p.dias === dias)?.texto.toLowerCase() ?? `${dias} días`;

  const kpis = [
    { label: 'Visitantes únicos', icono: 'group', valor: fmt(datos.visitantes), extra: <span className="an-up"><span className="material-symbols-outlined">trending_up</span> {cambio}</span>, pie: `${fmt(datos.sesiones)} ${datos.sesiones === 1 ? 'sesión' : 'sesiones'} en ${periodoTexto}` },
    { label: 'Tasa de utilidad', icono: 'verified_user', valor: '—', valorClase: 'an-kpi-rosa', extra: <span className="an-kpi-sub"><span className="material-symbols-outlined">star</span> Sin calificación en el sitio</span>, pie: 'Pendiente: el sitio aún no tiene calificación de jugadas' },
    { label: 'Descargas de artefactos', icono: 'cloud_download', valor: fmt(datos.descargas), extra: <span className="an-kpi-sub"><span className="material-symbols-outlined">sync</span> {datos.descargasPorNombre[0] ? `Lidera: ${datos.descargasPorNombre[0].nombre}` : 'Sin descargas aún'}</span>, pie: `Clics en plantillas y recursos (${periodoTexto})` },
    { label: 'Búsquedas sin hallazgo', icono: 'manage_search', valor: fmt(datos.sinHallazgo), valorClase: 'an-kpi-cafe', extra: <span className="an-kpi-alerta"><span className="material-symbols-outlined">priority_high</span> {datos.terminosSinHallazgo[0] ? `Más buscada: "${datos.terminosSinHallazgo[0].nombre}"` : 'Sin búsquedas sin resultado'}</span>, pie: `De ${fmt(datos.busquedas)} ${datos.busquedas === 1 ? 'búsqueda' : 'búsquedas'} en el glosario` },
  ];

  return (
    <section className="analitica anim-fade-up" id="analitica">
      {/* Encabezado */}
      <header className="an-head">
        <div>
          <span className="an-tag"><span className="dot" /> Telemetría de uso</span>
          <h2>Analítica de Utilidad & Telemetría del Site VRO</h2>
          <p className="an-lead">Uso anónimo registrado por el propio sitio: vistas de jugadas, descargas, búsquedas y visitantes.</p>
        </div>
        <div className="an-head-acciones">
          <div className="an-segmentado" role="group" aria-label="Periodo">
            {periodos.map((p) => (
              <span
                key={p.dias}
                role="button"
                tabIndex={0}
                aria-pressed={p.dias === dias}
                className={p.dias === dias ? 'active' : undefined}
                onClick={() => setDias(p.dias)}
                onKeyDown={(e) => e.key === 'Enter' && setDias(p.dias)}
              >
                {p.texto}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* KPIs */}
      <div className="an-kpis">
        {kpis.map((k) => (
          <article key={k.label} className="an-kpi">
            <div className="an-kpi-top">
              <span className="an-kpi-label">{k.label}</span>
              <span className="material-symbols-outlined an-kpi-icono">{k.icono}</span>
            </div>
            <strong className={`an-kpi-valor ${k.valorClase ?? ''}`}>{k.valor}</strong>
            <div className="an-kpi-extra">{k.extra}</div>
            <p className="an-kpi-pie">{k.pie}</p>
          </article>
        ))}
      </div>

      {/* Tendencia temporal */}
      <section className="panel an-panel">
        <div className="an-panel-head">
          <div>
            <h3 className="an-titulo-grande">Tendencia de uso del Site <span className="an-mes">(por día)</span></h3>
            <p className="muted">Visitantes únicos y descargas por día en {periodoTexto}.</p>
          </div>
          <div className="an-leyenda">
            <span><span className="an-punto morado" /> Visitantes</span>
            <span><span className="an-punto naranja" /> Descargas</span>
          </div>
        </div>

        <div className="an-resumen">
          <div><span className="an-punto morado" /><strong>Visitantes únicos</strong> <code>{fmt(datos.visitantes)}</code><p>Navegadores con al menos un evento</p></div>
          <div><span className="an-punto naranja" /><strong>Consultas &amp; Descargas</strong> <code className="naranja">{fmt(totalVistas + datos.descargas + datos.busquedas)} ops</code><p>Vistas de jugadas, descargas y búsquedas</p></div>
          <div><span className="an-punto rosa" /><strong>Sesiones</strong> <code className="rosa">{fmt(datos.sesiones)}</code><p>Cargas de página en el periodo</p></div>
        </div>

        <div className="an-chart">
          <Grafica
            serie={datos.serie}
            series={[{ clave: 'visitantes', color: '#802973' }, { clave: 'descargas', color: '#fd6f21' }]}
            etiqueta={`Visitantes y descargas por día en ${periodoTexto}`}
          />
        </div>

        <div className="an-conclusion">
          <p><span className="material-symbols-outlined">monitoring</span> <span><strong>Resumen:</strong> en {periodoTexto} hubo {fmt(datos.visitantes)} visitantes únicos, {fmt(datos.descargas)} descargas y {fmt(datos.sinHallazgo)} búsquedas sin hallazgo{top5[0]?.total ? <>. La jugada más consultada fue <strong>{top5[0].titulo}</strong></> : null}.</span></p>
        </div>
      </section>

      {/* Frecuencia diaria */}
      <section className="panel an-panel">
        <div className="an-panel-head">
          <div>
            <span className="an-seccion-eyebrow">Frecuencia diaria</span>
            <h3 className="an-subtitulo">Sesiones y descargas por día</h3>
          </div>
          <div className="an-leyenda">
            <span><span className="an-punto morado" /> Sesiones</span>
            <span><span className="an-punto naranja" /> Descargas</span>
          </div>
        </div>
        <div className="an-chart an-chart-corto">
          <Grafica
            serie={datos.serie}
            series={[{ clave: 'sesiones', color: '#802973' }, { clave: 'descargas', color: '#fd6f21' }]}
            etiqueta={`Sesiones y descargas por día en ${periodoTexto}`}
          />
        </div>
      </section>

      {/* Directorio de visitantes anónimos */}
      <section className="panel an-panel">
        <div className="an-panel-head">
          <div>
            <h3 className="an-subtitulo"><span className="an-bullet" /> ¿Quién Visita el Site VRO? (Visitantes anónimos)</h3>
            <p className="muted">Navegadores que visitaron el sitio en el periodo. No se guarda nombre ni IP.</p>
          </div>
          <div className="an-filtros">
            <label className="an-buscar">
              <span className="material-symbols-outlined">search</span>
              <input type="search" value={buscar} onChange={(e) => setBuscar(e.target.value)} placeholder="Buscar visitante..." aria-label="Buscar visitante" />
            </label>
          </div>
        </div>
        <div className="an-tabla-wrap">
          <table className="an-tabla">
            <thead>
              <tr>
                <th>Visitante</th><th>Sesiones</th><th>Última jugada vista</th><th className="der">Última visita</th>
              </tr>
            </thead>
            <tbody>
              {directorio.map((v) => (
                <tr key={v.id}>
                  <td><code className="an-frec">{v.id.slice(0, 8)}</code></td>
                  <td>{v.sesiones}</td>
                  <td>{nombreJugada(v.ultimaJugada)}</td>
                  <td className="der">{fechaHora(v.ultimaVisita)}</td>
                </tr>
              ))}
              {directorio.length === 0 && (
                <tr><td colSpan={4} className="muted">Sin visitas registradas en este periodo.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Búsquedas sin hallazgo */}
      <section className="an-bloque">
        <div className="an-panel-head">
          <div>
            <h3 className="an-subtitulo"><span className="an-bullet naranja" /> Búsquedas Sin Hallazgo &amp; Oportunidades de Enriquecimiento</h3>
            <p className="muted">Términos buscados en el glosario que no devolvieron ningún recurso.</p>
          </div>
          <span className="an-etiqueta-alerta">Demanda oculta detectada</span>
        </div>
        <div className="an-hallazgos">
          {datos.terminosSinHallazgo.map((h) => (
            <article key={h.nombre} className="an-hallazgo">
              <div className="an-hallazgo-top">
                <span className="an-pill-naranja">{h.total} {h.total === 1 ? 'búsqueda' : 'búsquedas'}</span>
              </div>
              <h4>&ldquo;{h.nombre}&rdquo;</h4>
            </article>
          ))}
          {datos.terminosSinHallazgo.length === 0 && <p className="muted">Sin búsquedas sin resultado en este periodo.</p>}
        </div>
      </section>

      {/* Top consultado / puntos ciegos */}
      <div className="an-dos-col">
        <section className="panel an-panel">
          <div className="an-panel-head">
            <h3 className="an-subtitulo an-morado"><span className="an-bullet" /> Top 5: Lo Más Consultado</h3>
            <span className="an-pill-morado">Alta tracción</span>
          </div>
          <ol className="an-ranking">
            {top5.map((r, i) => (
              <li key={r.id}>
                <span className="an-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="an-rank-texto"><strong>{r.titulo}</strong><span className="muted">{nombreEtapa(r.etapa)}</span></div>
                <div className="an-rank-valor"><strong>{fmt(r.total)}</strong><span className="muted">vistas</span></div>
              </li>
            ))}
          </ol>
          <div className="an-pie-ranking">
            <span className="muted">Concentran el <strong>{totalVistas ? Math.round((top5Total / totalVistas) * 100) : 0}%</strong> de las vistas de jugadas</span>
            <a href="#/playbook" className="an-ver">Ver en Playbook →</a>
          </div>
        </section>

        <section className="panel an-panel">
          <div className="an-panel-head">
            <h3 className="an-subtitulo an-naranja"><span className="an-bullet naranja" /> Top Menos Consultado (Puntos Ciegos)</h3>
            <span className="an-pill-naranja-suave">Requiere difusión</span>
          </div>
          <ol className="an-ranking">
            {puntosCiegos.map((r, i) => (
              <li key={r.id}>
                <span className="an-num naranja">{String(i + 1).padStart(2, '0')}</span>
                <div className="an-rank-texto"><strong>{r.titulo}</strong><span className="muted">{nombreEtapa(r.etapa)}</span></div>
                <div className="an-rank-valor"><strong className="naranja">{fmt(r.total)}</strong><span className="muted">vistas</span></div>
              </li>
            ))}
          </ol>
          <div className="an-plan">
            <span className="material-symbols-outlined">campaign</span>
            <p>Plan de Acción: Reforzar talleres de Fase 5 con líderes de producto en Marzo.</p>
            <button type="button" className="an-btn-programar">Programar</button>
          </div>
        </section>
      </div>
    </section>
  );
}
