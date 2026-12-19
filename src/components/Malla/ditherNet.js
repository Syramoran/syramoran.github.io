import { VERT, FRAG } from './shaders.js';

/**
 * Monta el efecto de red de puntos sobre `canvas`, escuchando el puntero en `hero`.
 * Devuelve una función que lo desmonta (listeners, observers, animación y contexto WebGL).
 * Si no hay WebGL2 devuelve null y el canvas se oculta: queda el fondo CSS del hero.
 */
export function createDitherNet(hero, canvas, CONFIG) {
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: false });
  if (!gl) { canvas.style.display = 'none'; return null; }

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.bindVertexArray(gl.createVertexArray());

  const U = {};
  for (const n of ['u_img','u_res','u_imgSize','u_px','u_dot','u_cover','u_act','u_c','u_s','u_R','u_pull','u_darken','u_neon','u_glow','u_halo','u_split','u_scan','u_dpr','u_click','u_clickAmp','u_var'])
    U[n] = gl.getUniformLocation(prog, n);

  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  gl.uniform1i(U.u_img, 0);
  gl.uniform1f(U.u_dot, CONFIG.dotSize);
  gl.uniform1f(U.u_cover, CONFIG.coverage);
  gl.uniform1f(U.u_pull, CONFIG.pull);
  gl.uniform1f(U.u_darken, CONFIG.darken);
  gl.uniform1f(U.u_split, CONFIG.rgbSplit);
  gl.uniform1f(U.u_scan, CONFIG.scanlines);
  gl.uniform3fv(U.u_neon, hex(CONFIG.neon));
  gl.uniform1f(U.u_glow, CONFIG.glow);
  gl.uniform1f(U.u_halo, CONFIG.halo);
  gl.uniform1f(U.u_var, CONFIG.dotVariation ?? 0);

  // Textura de la imagen
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  let ready = false, disposed = false;
  let dpr = 1, needsDraw = true;
  const upload = (src, w, h) => {
    if (disposed) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.uniform2f(U.u_imgSize, w, h);
    ready = true; needsDraw = true;
  };
  // `image` puede ser una URL o un canvas ya dibujado (ver texturaGranulada.js)
  const img = new Image();
  if (typeof CONFIG.image === 'string') {
    img.onload = () => upload(img, img.naturalWidth, img.naturalHeight);
    img.src = CONFIG.image;
  } else {
    upload(CONFIG.image, CONFIG.image.width, CONFIG.image.height);
  }

  // Tamaño del canvas
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = hero.clientWidth, ch = hero.clientHeight;
    const w = Math.max(1, Math.round(cw * dpr));
    const h = Math.max(1, Math.round(ch * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U.u_res, w, h);
    gl.uniform1f(U.u_dpr, dpr);
    gl.uniform1f(U.u_px, Math.max(3, Math.round(CONFIG.dotSpacing * dpr)));
    // En pantallas chicas el radio se achica
    gl.uniform1f(U.u_R, Math.min(CONFIG.radius, cw * 0.3) * dpr);
    gl.uniform1f(U.u_clickAmp, CONFIG.clickRing * dpr);
    needsDraw = true;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(hero);
  resize();

  // Resortes: posición de la elevación (con retraso) y altura (con rebote)
  const P = { x: 0, y: 0, vx: 0, vy: 0, init: false };
  const S = { v: 0, s: 0 };

  // Cursor / dedo
  let cur = null, lastInput = -10;
  const onPointer = e => {
    const r = hero.getBoundingClientRect();
    cur = { x: e.clientX - r.left, y: e.clientY - r.top };
    lastInput = performance.now() / 1000;
  };
  // Click / toque: la elevación da un pequeño salto y sale un anillo
  let click = null;
  const onDown = e => {
    onPointer(e);
    click = { x: cur.x, y: cur.y, t: performance.now() / 1000 };
    S.v += CONFIG.clickPop;
  };
  const onLeave = () => { lastInput = Math.min(lastInput, performance.now() / 1000 - 0.6); };
  hero.addEventListener('pointermove', onPointer);
  hero.addEventListener('pointerdown', onDown);
  hero.addEventListener('pointerleave', onLeave);
  hero.addEventListener('pointercancel', onLeave); // en mobile, cuando el dedo pasa a scrollear

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(hero);

  let act = CONFIG.restNet, lastT = performance.now() / 1000, raf = 0;

  function frame() {
    raf = requestAnimationFrame(frame);
    const now = performance.now() / 1000;
    const dt = Math.min(0.05, now - lastT); lastT = now;
    if (!ready || !visible) return;

    const idle = now - lastInput;
    const pressing = idle < 0.6;
    const settled = Math.abs(S.s) < 0.001 && Math.abs(S.v) < 0.001;
    if (!pressing && act <= CONFIG.restNet && settled && !click && !needsDraw) return;
    needsDraw = false;

    // Visibilidad global de la red: entra suave, sale suave
    act += pressing ? dt / CONFIG.fadeIn : -dt / CONFIG.lifetime;
    act = Math.max(CONFIG.restNet, Math.min(1, act)); // en reposo la red queda visible

    // Integración en pasos chicos para que sea estable a cualquier refresco
    const steps = Math.ceil(dt / (1 / 240));
    const h = dt / steps;
    const k = CONFIG.stiffness, c = CONFIG.damping;
    // El punto de presión sigue al cursor con un resorte crítico (retraso sin rebote)
    const kp = 1 / Math.max(0.01, CONFIG.delay * CONFIG.delay), cp = 2 / Math.max(0.01, CONFIG.delay);
    if (cur && !P.init) { P.x = cur.x; P.y = cur.y; P.init = true; }
    for (let i = 0; i < steps; i++) {
      if (cur) {
        P.vx += (kp * (cur.x - P.x) - cp * P.vx) * h;
        P.vy += (kp * (cur.y - P.y) - cp * P.vy) * h;
        P.x += P.vx * h; P.y += P.vy * h;
      }
      const target = pressing ? CONFIG.depth : 0;
      S.v += (k * (target - S.s) - c * S.v) * h;
      S.s += S.v * h;
    }

    gl.uniform1f(U.u_act, act * act * (3 - 2 * act));
    gl.uniform2f(U.u_c, P.x * dpr, canvas.height - P.y * dpr);
    gl.uniform1f(U.u_s, S.s);
    const cp01 = click ? Math.min(1, (now - click.t) / CONFIG.clickDuration) : 1;
    gl.uniform3f(U.u_click, click ? click.x * dpr : 0, click ? canvas.height - click.y * dpr : 0, cp01);
    if (cp01 >= 1) click = null;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    hero.removeEventListener('pointermove', onPointer);
    hero.removeEventListener('pointerdown', onDown);
    hero.removeEventListener('pointerleave', onLeave);
    hero.removeEventListener('pointercancel', onLeave);
    img.onload = null;
    gl.deleteTexture(tex);
    gl.deleteProgram(prog);
  };
}
