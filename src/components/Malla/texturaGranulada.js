/**
 * Crea una imagen de un color liso con granulado tipo película,
 * para usar de fondo en la malla: <Malla config={{ image: texturaGranulada('#5a6e2b') }} />.
 *
 * @param {string} color   color base en hex, por ejemplo '#5a6e2b'
 * @param {object} [opts]
 * @param {number} [opts.grano=22]   intensidad del granulado (0–255)
 * @param {number} [opts.viñeta=.18] cuánto se oscurecen los bordes (0 = nada)
 * @param {number} [opts.ancho=1600]
 * @param {number} [opts.alto=1000]
 * @returns {HTMLCanvasElement}
 */
export function texturaGranulada(color, { grano = 22, viñeta = 0.18, ancho = 1600, alto = 1000 } = {}) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
  const canvas = document.createElement('canvas');
  canvas.width = ancho;
  canvas.height = alto;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(ancho, alto);
  const d = img.data;

  const cx = ancho / 2, cy = alto / 2;
  const maxD = Math.hypot(cx, cy);

  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      const i = (y * ancho + x) * 4;
      // Grano monocromo (mismo ruido en los 3 canales, como película)
      const n = (Math.random() + Math.random() - 1) * grano;
      // Viñeta suave: los bordes un poco más oscuros
      const v = 1 - viñeta * (Math.hypot(x - cx, y - cy) / maxD) ** 2;
      d[i] = r * v + n;
      d[i + 1] = g * v + n;
      d[i + 2] = b * v + n;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}
