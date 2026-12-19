// Ilustraciones hechas en SVG para el caso de Festejá.
// Todas son decorativas o explicativas: el texto importante también está en la página.

/** Íconos de cada módulo interactivo. */
export function IconoModulo({ tipo }) {
  const trazos = {
    confirmacion: <><circle cx="12" cy="12" r="9" /><path d="M7.5 12.5l3 3 6-6.5" /></>,
    galeria: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3M21 14v.01M14 21h.01M17.5 21H21v-3.5" /></>,
    musica: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
    cuenta: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" /></>,
    mapa: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
    calendario: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8.5 15.5l2 2 4-4" /></>,
  };
  return (
    <svg className="icono-modulo" viewBox="0 0 24 24" aria-hidden="true">{trazos[tipo]}</svg>
  );
}

/** Reproductor de música (el módulo no tiene una pantalla propia: es un botón flotante). */
export function Reproductor() {
  const barras = [10, 18, 26, 14, 22, 30, 16, 24, 12, 20, 28, 14, 18, 10];
  return (
    <svg className="ilus ilus--reproductor" viewBox="0 0 300 300" role="img" aria-label="Ilustración: reproductor de música de la invitación">
      <circle cx="150" cy="122" r="74" className="ilus-papel" />
      <circle cx="150" cy="122" r="56" className="ilus-oscuro" />
      <circle cx="150" cy="122" r="40" className="ilus-surco" />
      <circle cx="150" cy="122" r="26" className="ilus-surco" />
      <circle cx="150" cy="122" r="14" className="ilus-acento" />
      <circle cx="150" cy="122" r="3" className="ilus-papel" />
      <g transform="translate(52 222)">
        <rect width="196" height="52" rx="26" className="ilus-papel" />
        <circle cx="26" cy="26" r="17" className="ilus-acento" />
        <rect x="20" y="18" width="4.5" height="16" rx="1.5" className="ilus-blanco" />
        <rect x="28" y="18" width="4.5" height="16" rx="1.5" className="ilus-blanco" />
        {barras.map((h, i) => (
          <rect key={i} x={56 + i * 9.5} y={26 - h / 2} width="4.5" height={h} rx="2.25" className="ilus-acento ilus-barra" style={{ animationDelay: `${i * 0.09}s` }} />
        ))}
      </g>
    </svg>
  );
}

/** QR decorativo (no es un código real). */
export function QrDecorativo({ className = '' }) {
  // Patrón fijo para que no cambie entre renders
  const celdas = [];
  let s = 7;
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      const enEsquina = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      s = (s * 9301 + 49297) % 233280;
      if (!enEsquina && s / 233280 > 0.52) celdas.push([x, y]);
    }
  }
  const ojo = (x, y) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" rx="1.2" className="qr-ojo" />
      <rect x={x + 1} y={y + 1} width="5" height="5" rx=".8" className="qr-fondo" />
      <rect x={x + 2} y={y + 2} width="3" height="3" rx=".5" className="qr-ojo" />
    </g>
  );
  return (
    <svg className={`qr ${className}`} viewBox="-2 -2 25 25" aria-hidden="true">
      <rect x="-2" y="-2" width="25" height="25" rx="3" className="qr-fondo" />
      {celdas.map(([x, y]) => <rect key={`${x}.${y}`} x={x + .08} y={y + .08} width=".84" height=".84" rx=".2" className="qr-ojo" />)}
      {ojo(0, 0)}{ojo(14, 0)}{ojo(0, 14)}
    </svg>
  );
}

/** Pila de documentos de la etapa de planificación. */
export function Documentos() {
  const docs = ['Modelo de negocio', 'Requerimientos (SRS)', 'Flujos de usuario', 'Modelo de datos', 'Diseño de API', 'Arquitectura'];
  return (
    <ul className="documentos" aria-label="Documentación del proyecto">
      {docs.map((d, i) => (
        <li key={d} style={{ '--i': i }}>
          <span className="documentos__num">{String(i + 1).padStart(2, '0')}</span>
          <span className="documentos__titulo">{d}</span>
          <span className="documentos__lineas" aria-hidden="true"><i /><i /><i /></span>
        </li>
      ))}
    </ul>
  );
}
