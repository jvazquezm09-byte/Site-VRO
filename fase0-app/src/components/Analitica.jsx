// Diseño estático de la página de analítica. Datos de muestra; sin lógica todavía.

const kpis = [
  { label: 'Colaboradores únicos', icono: 'group', valor: '1,428', extra: <span className="an-up"><span className="material-symbols-outlined">trending_up</span> +24% vs mes anterior</span>, pie: <>18 tribus activas • Promedio <strong>3.8 visitas/sem</strong></> },
  { label: 'Tasa de utilidad', icono: 'verified_user', valor: '94.2%', valorClase: 'an-kpi-rosa', extra: <span className="an-kpi-sub"><span className="material-symbols-outlined">star</span> Score 4.9/5 en Jugadas</span>, pie: 'Basado en 342 evaluaciones directas' },
  { label: 'Descargas de artefactos', icono: 'cloud_download', valor: '3,890', extra: <span className="an-kpi-sub"><span className="material-symbols-outlined">sync</span> Lidera: Canvas 1-Page (.docx)</span>, pie: '100% de formatos con versión 2026' },
  { label: 'Búsquedas sin hallazgo', icono: 'manage_search', valor: '42', valorClase: 'an-kpi-cafe', extra: <span className="an-kpi-alerta"><span className="material-symbols-outlined">priority_high</span> Demanda metodológica latente</span>, pie: 'Oportunidad inmediata de nuevo contenido' },
];

const colaboradores = [
  { nombre: 'Camila Vargas', iniciales: 'CV', rol: 'Portfolio Lead', area: 'Tecnología', frecuencia: 'Diaria (5x/sem)', ultima: 'Jugada 1.1: Idea Formalizada', nivel: 'Alto', color: '#802973' },
  { nombre: 'Mateo Silva', iniciales: 'MS', rol: 'Product Owner', area: 'Producto', frecuencia: 'Semanal (3x/sem)', ultima: 'Plantilla Canvas 1-Page', nivel: 'Alto', color: '#d63489' },
  { nombre: 'Lucía Benítez', iniciales: 'LB', rol: 'Scrum Master', area: 'Operaciones', frecuencia: 'Semanal (2x/sem)', ultima: 'Matriz RACI & Roles', nivel: 'Medio', color: '#fd6f21' },
  { nombre: 'Esteban Rojas', iniciales: 'ER', rol: 'Business Partner', area: 'Finanzas', frecuencia: 'Quincenal', ultima: 'Gate 1: Decisión Inversión', nivel: 'Medio', color: '#bd4a96' },
  { nombre: 'Sofía Mendoza', iniciales: 'SM', rol: 'Líder Auditoría TI', area: 'Auditoría', frecuencia: 'Recurrente (Auditoría)', ultima: 'Políticas TI & ISO 38500', nivel: 'Recurrente', color: '#e87bba' },
];

const sinHallazgo = [
  { busquedas: '18 búsquedas', rebote: 'Tasa Rebote: 92%', titulo: '"Plantilla Evaluación de Proveedores RFx"', texto: 'Múltiples Product Owners de Canales buscaron criterios homologados de adquisición externa para Gates 1 y 2.', estado: 'Estado: En Desarrollo (CoE)' },
  { busquedas: '14 búsquedas', rebote: 'Tasa Rebote: 88%', titulo: '"Checklist Ciberseguridad Cloud Gate 2"', texto: 'Arquitectos de Software requieren el estándar formal de aprobación antes de habilitar ambientes de nube.', estado: 'Vincular con Ciberseguridad' },
  { busquedas: '10 búsquedas', rebote: 'Tasa Rebote: 75%', titulo: '"Simulador de Scoring Financiero TIR/VAN"', texto: 'Interés recurrente en una versión web interactiva de la macro de Excel para estimar retornos en vivo.', estado: 'En backlog de Finanzas' },
];

const top5 = [
  { titulo: 'Jugada 1.1: Idea Formalizada', sub: 'Fase 0 & Gate 0 Viabilidad', valor: '38%', unidad: 'tráfico total' },
  { titulo: 'Plantilla Canvas 1-Página (.docx)', sub: 'Artefacto de intake oficial', valor: '1,240', unidad: 'descargas' },
  { titulo: 'Matriz RACI & Roles de Decisión', sub: 'Pilar Gobernanza', valor: '890', unidad: 'accesos' },
  { titulo: 'Proceso Fase 0 & Políticas TI (ISO 38500)', sub: 'Guías de cumplimiento', valor: '745', unidad: 'visitas' },
  { titulo: 'Diagrama Circular de 5 Dimensiones', sub: 'Big Picture general', valor: '610', unidad: 'vistas' },
];

const puntosCiegos = [
  { titulo: 'Hoja de Ruta & Curva de Beneficios Fase 5', sub: 'Alerta de madurez en captura de valor real', valor: '4%', unidad: 'de consultas' },
  { titulo: 'Certificación de Entrega de Valor', sub: 'Checklist post-implementación', valor: '6%', unidad: 'de tráfico' },
  { titulo: 'Guía Didáctica: OKRs vs KPIs de Portafolio', sub: 'Herramienta conceptual de alineamiento', valor: '9%', unidad: 'de interacciones' },
];

const periodos = ['7 días', '30 días', 'Trimestre', 'Año móvil'];

export default function Analitica() {
  return (
    <section className="analitica anim-fade-up" id="analitica">
      {/* Encabezado */}
      <header className="an-head">
        <div>
          <span className="an-tag"><span className="dot" /> Telemetría de uso & utilidad metodológica</span>
          <h2>Analítica de Utilidad & Telemetría del Site VRO</h2>
          <p className="an-lead">Métricas de adopción en tiempo real, trazabilidad de usuarios y oportunidades de enriquecimiento del ecosistema metodológico.</p>
        </div>
        <div className="an-head-acciones">
          <div className="an-segmentado" role="group" aria-label="Periodo">
            {periodos.map((p) => (
              <span key={p} className={p === '30 días' ? 'active' : undefined}>{p}</span>
            ))}
          </div>
          <button type="button" className="an-btn-export">
            <span className="material-symbols-outlined">download</span> Exportar Reporte (.csv/.pdf)
          </button>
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
            <h3 className="an-titulo-grande">Tendencia Temporal de Adopción y Uso del Site <span className="an-mes">(Mes a Mes)</span></h3>
            <p className="muted">Evolución histórica de usuarios activos únicos, volumen consultivo y madurez metodológica corporativa con hitos de habilitación.</p>
          </div>
          <div className="an-segmentado an-segmentado-tres">
            <span className="active">Últimos 6 Meses</span>
            <span>Año en Curso (2026)</span>
            <span>Histórico 12 Meses</span>
          </div>
        </div>

        <div className="an-resumen">
          <div><span className="an-punto morado" /><strong>Usuarios Activos Únicos</strong> <code>648 / mes</code><p>Colaboradores con sesión autenticada</p></div>
          <div><span className="an-punto naranja" /><strong>Consultas &amp; Descargas</strong> <code className="naranja">3,180 ops</code><p>Interacción con jugadas y plantillas</p></div>
          <div><span className="an-punto rosa" /><strong>Tasa de Adopción Metodológica</strong> <code className="rosa">92% iniciativas</code><p>Proyectos bajo gobernanza VRO oficial</p></div>
        </div>

        <div className="an-chart">
          <svg viewBox="0 0 900 300" role="img" aria-label="Tendencia de usuarios, consultas y adopción de octubre a marzo">
            <defs>
              <linearGradient id="an-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#802973" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#802973" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 85, 150, 215, 280].map((y) => (
              <line key={y} x1="60" x2="840" y1={y} y2={y} className="an-grid" />
            ))}
            {['700', '525', '350', '175', '0'].map((t, i) => (
              <text key={t} x="36" y={[24, 89, 154, 219, 284][i]} className="an-eje">{t}</text>
            ))}
            {['100%', '75%', '50%', '25%', '0%'].map((t, i) => (
              <text key={t} x="852" y={[24, 89, 154, 219, 284][i]} className="an-eje">{t}</text>
            ))}
            <polygon points="90,220.6 234,202 378,172.3 522,137 666,87 810,36.7 810,280 90,280" fill="url(#an-area)" />
            <line x1="378" x2="378" y1="40" y2="280" className="an-hito-linea" />
            <line x1="666" x2="666" y1="60" y2="280" className="an-hito-linea naranja" />
            <polyline points="90,170.8 234,131.8 378,100.6 522,72 666,51.2 810,35.6" className="an-linea rosa-trazo" />
            <polyline points="90,235.4 234,213.1 378,181.6 522,142.6 666,87 810,23.7" className="an-linea naranja-trazo" />
            <polyline points="90,220.6 234,202 378,172.3 522,137 666,87 810,36.7" className="an-linea morado-trazo" />
            {[[90, 220.6], [234, 202], [378, 172.3], [522, 137], [666, 87], [810, 36.7]].map(([x, y]) => (
              <circle key={`m${x}`} cx={x} cy={y} r="5" className="an-nodo morado" />
            ))}
            {[[90, 235.4], [234, 213.1], [378, 181.6], [522, 142.6], [666, 87], [810, 23.7]].map(([x, y]) => (
              <circle key={`n${x}`} cx={x} cy={y} r="5" className="an-nodo naranja" />
            ))}
            <rect x="290" y="6" width="176" height="24" rx="6" className="an-badge morado-fondo" />
            <text x="378" y="22" textAnchor="middle" className="an-badge-texto">★ Lanzamiento Playbook v2.0</text>
            <rect x="570" y="40" width="192" height="24" rx="6" className="an-badge naranja-fondo" />
            <text x="666" y="56" textAnchor="middle" className="an-badge-texto">★ Capacitación Product Owners</text>
            {['Oct 25', 'Nov 25', 'Dic 25', 'Ene 26', 'Feb 26', 'Mar 26 • Hoy'].map((m, i) => (
              <text key={m} x={90 + i * 144} y="298" textAnchor="middle" className="an-eje-x">{m}</text>
            ))}
          </svg>
        </div>

        <div className="an-conclusion">
          <p><span className="material-symbols-outlined">monitoring</span> <span><strong>Conclusión Ejecutiva:</strong> Crecimiento sostenido del <strong>+362%</strong> en usuarios activos desde el lanzamiento en Octubre. La tribu de <strong>Producto &amp; Canales</strong> lidera el engagement con 33% del consumo.</span></p>
          <button type="button" className="an-btn-suave"><span className="material-symbols-outlined">download</span> Exportar Serie Histórica</button>
        </div>
      </section>

      {/* Frecuencia semanal */}
      <section className="panel an-panel">
        <div className="an-panel-head">
          <div>
            <span className="an-seccion-eyebrow">Frecuencia semanal &amp; adopción por tribu</span>
            <h3 className="an-subtitulo">Interacciones y Sesiones en el Ecosistema VRO</h3>
          </div>
          <div className="an-leyenda">
            <span><span className="an-punto morado" /> Sesiones Consultivas</span>
            <span><span className="an-punto naranja" /> Descargas de Plantillas</span>
          </div>
        </div>
        <div className="an-chart an-chart-corto">
          <svg viewBox="0 0 1000 200" role="img" aria-label="Sesiones consultivas y descargas por semana">
            <line x1="20" x2="980" y1="60" y2="60" className="an-grid" />
            <line x1="20" x2="980" y1="120" y2="120" className="an-grid" />
            <line x1="20" x2="980" y1="180" y2="180" className="an-grid" />
            <path d="M60,150 C200,120 300,110 380,100 S640,80 760,72 S900,62 980,58 L980,180 L60,180 Z" className="an-area-morado" />
            <path d="M60,170 C200,162 300,150 500,130 S800,110 980,98 L980,180 L60,180 Z" className="an-area-naranja" />
            <path d="M60,150 C200,120 300,110 380,100 S640,80 760,72 S900,62 980,58" className="an-linea morado-trazo" />
            <path d="M60,170 C200,162 300,150 500,130 S800,110 980,98" className="an-linea naranja-trazo" />
            {[[380, 100], [660, 84], [980, 58]].map(([x, y]) => (
              <circle key={`s${x}`} cx={x} cy={y} r="5" className="an-nodo morado" />
            ))}
            {[[500, 130], [980, 98]].map(([x, y]) => (
              <circle key={`d${x}`} cx={x} cy={y} r="5" className="an-nodo naranja" />
            ))}
          </svg>
          <div className="an-semanas">
            <span>Semana 1 (Ene)</span><span>Semana 2 (Ene)</span><span>Semana 3 (Feb)</span><span>Semana 4 (Feb)</span><span>Semana Actual (En vivo)</span>
          </div>
        </div>
      </section>

      {/* Directorio de adopción */}
      <section className="panel an-panel">
        <div className="an-panel-head">
          <div>
            <h3 className="an-subtitulo"><span className="an-bullet" /> ¿Quién Visita el Site VRO? (Directorio de Adopción)</h3>
            <p className="muted">Trazabilidad de interacción por colaborador, rol funcional y frecuencia de consumo.</p>
          </div>
          <div className="an-filtros">
            <label className="an-buscar">
              <span className="material-symbols-outlined">search</span>
              <input type="search" placeholder="Buscar colaborador o rol..." aria-label="Buscar colaborador o rol" />
            </label>
            <select className="an-select" aria-label="Filtrar por área" defaultValue="todas">
              <option value="todas">Todas las Áreas</option>
            </select>
          </div>
        </div>
        <div className="an-tabla-wrap">
          <table className="an-tabla">
            <thead>
              <tr>
                <th>Colaborador</th><th>Rol funcional</th><th>Área / Tribu</th><th>Frecuencia</th><th>Última jugada</th><th className="der">Nivel adopción</th>
              </tr>
            </thead>
            <tbody>
              {colaboradores.map((c) => (
                <tr key={c.nombre}>
                  <td>
                    <span className="an-persona">
                      <span className="an-avatar" style={{ background: c.color }}>{c.iniciales}</span>
                      {c.nombre}
                    </span>
                  </td>
                  <td>{c.rol}</td>
                  <td><span className="an-area">{c.area}</span></td>
                  <td><code className="an-frec">{c.frecuencia}</code></td>
                  <td>{c.ultima}</td>
                  <td className="der"><span className="an-nivel">{c.nivel}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Búsquedas sin hallazgo */}
      <section className="an-bloque">
        <div className="an-panel-head">
          <div>
            <h3 className="an-subtitulo"><span className="an-bullet naranja" /> Búsquedas Sin Hallazgo &amp; Oportunidades de Enriquecimiento</h3>
            <p className="muted">Demanda no satisfecha en la barra de búsqueda unificada. Requerimientos expresos de los usuarios listos para ser priorizados por el CoE VRO.</p>
          </div>
          <span className="an-etiqueta-alerta">Demanda oculta detectada</span>
        </div>
        <div className="an-hallazgos">
          {sinHallazgo.map((h) => (
            <article key={h.titulo} className="an-hallazgo">
              <div className="an-hallazgo-top">
                <span className="an-pill-naranja">{h.busquedas}</span>
                <span className="an-rebote">{h.rebote}</span>
              </div>
              <h4>{h.titulo}</h4>
              <p>{h.texto}</p>
              <div className="an-hallazgo-pie">
                <strong>{h.estado}</strong>
                <span className="an-icono-cta material-symbols-outlined">edit_note</span>
              </div>
            </article>
          ))}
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
              <li key={r.titulo}>
                <span className="an-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="an-rank-texto"><strong>{r.titulo}</strong><span className="muted">{r.sub}</span></div>
                <div className="an-rank-valor"><strong>{r.valor}</strong><span className="muted">{r.unidad}</span></div>
              </li>
            ))}
          </ol>
          <div className="an-pie-ranking">
            <span className="muted">Concentran el <strong>78%</strong> de la demanda metodológica</span>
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
              <li key={r.titulo}>
                <span className="an-num naranja">{String(i + 1).padStart(2, '0')}</span>
                <div className="an-rank-texto"><strong>{r.titulo}</strong><span className="muted">{r.sub}</span></div>
                <div className="an-rank-valor"><strong className="naranja">{r.valor}</strong><span className="muted">{r.unidad}</span></div>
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
