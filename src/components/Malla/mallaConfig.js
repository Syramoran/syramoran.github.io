import fondo from '../../assets/fondo-verde.webp';

/* ============================================================
   CONFIGURACIÓN — ajustá estos valores a gusto
   ============================================================ */
export const MALLA_CONFIG = {
  image: fondo,        // URL de una imagen, o un canvas (ver texturaGranulada.js)
  dotSpacing: 5,       // distancia entre puntos de la red (px CSS)
  dotSize: 0.8,        // diámetro del punto respecto a la celda (1 = se tocan)
  restNet: 0.85,       // qué tan visible queda la red en reposo (0 = desaparece)
  coverage: 0.7,       // qué tan visible es la red lejos del cursor (0–1)
  radius: 150,         // radio de la zona que se eleva (px CSS)
  depth: 0.7,          // cuánto se eleva la red bajo el cursor
  pull: 0.3,           // cuánto se agrandan y separan los puntos en la elevación (0–0.8)
  stiffness: 140,      // tensión de la red (más alto = vuelve más rápido)
  damping: 16,         // amortiguación del rebote (más bajo = rebota más)
  delay: 0.12,         // retraso con que la red sigue al cursor (s)
  fadeIn: 0.45,        // segundos que tarda la red en aparecer
  lifetime: 1.6,       // segundos que tarda en desaparecer cuando dejás de moverte
  darken: 0.3,         // sombra en la falda de la elevación
  dotVariation: 0,     // variación de tono entre puntos (0 = todos iguales, 0.1 = sutil)
  // — Iluminación cibernética —
  neon: '#ff2e7e',     // color de la luz en la elevación
  glow: 0.4,           // intensidad de la luz (0 = sin luz)
  halo: 0.4,           // resplandor alrededor de cada punto encendido
  rgbSplit: 0.6,       // separación de colores RGB donde la red se estira (0 = sin efecto)
  scanlines: 0.15,     // líneas horizontales tipo pantalla donde hay luz (0 = sin líneas)
  // — Click —
  clickPop: 5,         // cuánto "salta" la elevación al hacer click (0 = nada)
  clickRing: 10,       // cuánto empuja el anillo que se expande (px CSS, 0 = sin anillo)
  clickDuration: 0.9,  // segundos que dura el anillo
};
