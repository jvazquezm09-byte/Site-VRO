// Registra uso anónimo (vistas, descargas, búsquedas). Nunca lanza error ni bloquea la página.
const CLAVE_VISITANTE = 'vro-visitante';
const aleatorio = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
// Una sesión por carga de página; un visitante por navegador (localStorage, si está disponible).
const SESION = aleatorio();

function visitante() {
  try {
    let id = localStorage.getItem(CLAVE_VISITANTE);
    if (!id) {
      id = aleatorio();
      localStorage.setItem(CLAVE_VISITANTE, id);
    }
    return id;
  } catch {
    return 'sin-almacenamiento';
  }
}

export function registrar(tipo, datos = {}) {
  try {
    fetch('/api/eventos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo, visitante: visitante(), sesion: SESION, ...datos }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Sin red o sin fetch: el uso simplemente no se cuenta.
  }
}
