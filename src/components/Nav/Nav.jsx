import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ROUTES } from '../../routes.js';
import './Nav.css';

// Índice de una ruta en el menú (para saber si vamos "hacia abajo" o "hacia arriba").
const indexOf = path => ROUTES.findIndex(r => r.path === path);

// Menú vertical. NavLink pone aria-current="page" en la ruta activa,
// que es lo que el CSS usa para subrayarla.
// En celular, fuera del inicio, el menú se esconde detrás de un botón de 3 rayas.
export default function Nav() {
  const { pathname } = useLocation();
  const colapsable = pathname !== '/';
  const [abierto, setAbierto] = useState(false);

  // Al cambiar de página el menú se cierra
  useEffect(() => { setAbierto(false); }, [pathname]);

  // Con el menú abierto: Escape lo cierra y la página de atrás no scrollea
  useEffect(() => {
    if (!abierto) return;
    const onKey = e => { if (e.key === 'Escape') setAbierto(false); };
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [abierto]);

  // Antes de navegar marcamos la dirección: la página nueva entra desde
  // la derecha si bajás en el menú y desde la izquierda si subís.
  const onLinkClick = to => {
    const dir = indexOf(to) >= indexOf(pathname) ? 'forward' : 'back';
    document.documentElement.dataset.navDir = dir;
    setAbierto(false);
  };

  const clases = ['nav-lateral', colapsable && 'nav-lateral--colapsable', abierto && 'is-abierto']
    .filter(Boolean).join(' ');

  return (
    <>
      {colapsable && (
        <button
          type="button"
          className={`nav-toggle${abierto ? ' is-abierto' : ''}`}
          aria-expanded={abierto}
          aria-controls="nav-principal"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto(a => !a)}
        >
          <span /><span /><span />
        </button>
      )}

      <nav id="nav-principal" className={clases} aria-label="Navegación">
        {ROUTES.map((r, i) => (
          <NavLink
            key={r.path}
            to={r.path}
            end={r.path === '/'}
            viewTransition
            onClick={() => onLinkClick(r.path)}
            style={{ '--i': i }}
          >
            {r.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
