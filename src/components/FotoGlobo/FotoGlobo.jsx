import { useEffect, useRef, useState } from 'react';
import './FotoGlobo.css';

// Dibujitos ASCII que van rotando, cada uno en su propia píldora
const DIBUJOS = [
  '(^_^)',
  '\\(^o^)/',
  '(>o.o)>',
  '<(o.o<)',
  '=^.^=',
  '[o_o]',
  'd(^_^)b',
  '(o_o)?',
  '</>',
  '<3',
  '(-_-) zzz',
  '\\o/',
];

const CADA_MS = 1300; // cada cuánto se abre una píldora nueva

/**
 * Foto con píldoras que siguen al puntero: cada tanto se abre una nueva con otro
 * dibujito ASCII y la anterior se cierra.
 * El encuadre y el acercamiento se ajustan con --encuadre y --zoom en CSS.
 * En pantallas táctiles las píldoras quedan abajo a la izquierda y rotan solas.
 */
export default function FotoGlobo({ src, alt, dibujos = DIBUJOS }) {
  const ref = useRef(null);
  const [activo, setActivo] = useState(false);
  const [n, setN] = useState(0); // contador de píldoras abiertas (nunca vuelve atrás)

  // En táctil no hay hover: las píldoras se ven siempre, así que rotan siempre
  useEffect(() => {
    if (matchMedia('(hover: none)').matches) setActivo(true);
  }, []);

  useEffect(() => {
    if (!activo) return;
    const t = setInterval(() => setN(x => x + 1), CADA_MS);
    return () => clearInterval(t);
  }, [activo]);

  // Movemos las píldoras con variables CSS: no hace falta re-renderizar.
  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--gx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--gy', `${e.clientY - r.top}px`);
    // En la mitad derecha se abren hacia la izquierda, para no cortarse
    ref.current.classList.toggle('foto-globo--izq', e.clientX - r.left > r.width * 0.5);
  };

  const onEnter = e => {
    onMove(e);
    if (e.pointerType !== 'mouse') return;
    setN(x => x + 1); // al entrar se abre una píldora nueva
    setActivo(true);
  };
  const onLeave = e => { if (e.pointerType === 'mouse') setActivo(false); };

  // La píldora actual y la anterior (que se está cerrando). Al cambiar n,
  // la que era actual pasa a "sale" (misma key, así su animación de cierre arranca sola).
  const pildoras = [n - 1, n].filter(k => k >= 0);

  return (
    <figure
      className="foto-globo"
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      <img src={src} alt={alt} draggable="false" />
      <span className="foto-globo__globo" aria-hidden="true">
        {pildoras.map(k => (
          <span
            key={k}
            className={`foto-globo__pildora${k < n ? ' foto-globo__pildora--sale' : ''}`}
          >
            {dibujos[k % dibujos.length]}
          </span>
        ))}
      </span>
    </figure>
  );
}
