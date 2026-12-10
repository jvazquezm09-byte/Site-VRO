import { useState } from 'react';
import Analitica from './Analitica.jsx';

// El token lo valida el servidor (ANALITICA_TOKEN). Se guarda solo en esta pestaña.
const CLAVE = 'vro-analitica-token';
const leerToken = () => {
  try {
    return sessionStorage.getItem(CLAVE) ?? '';
  } catch {
    return '';
  }
};
const guardarToken = (t) => {
  try {
    if (t) sessionStorage.setItem(CLAVE, t);
    else sessionStorage.removeItem(CLAVE);
  } catch {
    // Sin almacenamiento: el token se pide de nuevo al recargar.
  }
};

export default function AccesoAnalitica() {
  const [token, setToken] = useState(leerToken);
  const [valor, setValor] = useState('');
  const [aviso, setAviso] = useState('');

  const noAutorizado = () => {
    guardarToken('');
    setToken('');
    setValor('');
    setAviso('Token incorrecto.');
  };

  if (token) return <Analitica token={token} onNoAutorizado={noAutorizado} />;

  const entrar = (e) => {
    e.preventDefault();
    if (!valor.trim()) return;
    guardarToken(valor.trim());
    setAviso('');
    setToken(valor.trim());
  };

  return (
    <section className="panel an-acceso">
      <span className="eyebrow"><span className="material-symbols-outlined">lock</span> Acceso restringido</span>
      <h2>Analítica del Site VRO</h2>
      <form onSubmit={entrar} className="an-acceso-form">
        <label>
          Token de acceso
          <input
            type="password"
            value={valor}
            onChange={(e) => { setValor(e.target.value); setAviso(''); }}
            autoComplete="off"
          />
        </label>
        {aviso && <p className="an-acceso-error">{aviso}</p>}
        <button type="submit" className="an-btn-export">Entrar</button>
      </form>
    </section>
  );
}
