import { useEffect, useRef } from 'react';
import { createDitherNet } from './ditherNet.js';
import { MALLA_CONFIG } from './mallaConfig.js';

/**
 * Fondo con la malla de puntos que se eleva bajo el cursor.
 * Se pone como primer hijo de un contenedor con position: relative;
 * ocupa todo el contenedor y escucha el puntero sobre él.
 * `config` pisa valores de MALLA_CONFIG (por ejemplo otra imagen).
 */
export default function Malla({ config }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const dispose = createDitherNet(canvas.parentElement, canvas, { ...MALLA_CONFIG, ...config });
    return () => dispose?.();
  }, []); // la config se lee una sola vez al montar

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    />
  );
}
