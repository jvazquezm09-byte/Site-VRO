import { useState } from 'react';
import Analitica from './Analitica.jsx';

// Chequeo de cadena en el cliente. No es seguridad real: el valor queda en el bundle del sitio.
const CLAVE = 'vro-analitica';

export default function AccesoAnalitica() {
  const [desbloqueado, setDesbloqueado] = useState(false);
  const [valor, setValor] = useState('');
  const [error, setError] = useState(false);

  if (desbloqueado) return <Analitica />;

  const entrar = (e) => {
    e.preventDefault();
    if (valor === CLAVE) setDesbloqueado(true);
    else setError(true);
  };

  return (
    <section className="panel an-acceso">
      <span className="eyebrow"><span className="material-symbols-outlined">lock</span> Acceso restringido</span>
      <h2>Analítica del Site VRO</h2>
      <form onSubmit={entrar} className="an-acceso-form">
        <label>
          Clave de acceso
          <input
            type="password"
            value={valor}
            onChange={(e) => { setValor(e.target.value); setError(false); }}
            autoComplete="off"
          />
        </label>
        {error && <p className="an-acceso-error">Clave incorrecta.</p>}
        <button type="submit" className="an-btn-export">Entrar</button>
      </form>
    </section>
  );
}
