export const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

export const FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_img;
uniform vec2  u_res;        // tamaño del canvas en px de dispositivo
uniform vec2  u_imgSize;
uniform float u_px;         // separación de la red en px de dispositivo
uniform float u_dot;
uniform float u_cover;
uniform float u_act;        // visibilidad global de la red (0..1)
uniform vec2  u_c;          // punto donde se presiona (px de dispositivo, origen abajo)
uniform float u_s;          // cuánto está hundida ahora (0..~1, con rebote)
uniform float u_R;          // radio en px de dispositivo
uniform float u_pull;
uniform float u_darken;
uniform vec3  u_neon;
uniform float u_glow;
uniform float u_halo;
uniform float u_split;
uniform float u_scan;
uniform float u_dpr;
uniform vec3  u_click;      // x, y del click (px dispositivo) y progreso 0..1 (1 = terminado)
uniform float u_clickAmp;   // px de dispositivo
uniform float u_var;        // variación de tono entre puntos (0 = todos iguales)
out vec4 outColor;

// Número pseudoaleatorio fijo para cada celda de la red
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// object-fit: cover
vec2 coverUV(vec2 frag) {
  vec2 uv = frag / u_res;
  float ca = u_res.x / u_res.y;
  float ia = u_imgSize.x / u_imgSize.y;
  vec2 s = ca > ia ? vec2(1.0, ia / ca) : vec2(ca / ia, 1.0);
  uv = (uv - 0.5) * s + 0.5;
  uv.y = 1.0 - uv.y;
  return uv;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec3 original = texture(u_img, coverUV(frag)).rgb;
  if (u_act <= 0.002) { outColor = vec4(original, 1.0); return; }

  // Red tensa: la elevación cae suave con la distancia (cola larga:
  // fuerte en el radio, apenas perceptible lejos)
  vec2 v = u_c - frag;
  float d2 = dot(v, v);
  float R2 = u_R * u_R;
  float f = R2 / (R2 + d2);
  float depth = u_s * f;   // altura de la red en este punto

  // Elevación: la red se acerca a la pantalla, así que en la cima los puntos
  // se ven más grandes y separados (efecto lupa) y se comprimen en la falda
  vec2 disp = v * u_s * u_pull * pow(f, 1.8);

  // Click: un anillo sutil recorre la red hacia afuera
  float ring = 0.0;
  if (u_click.z < 1.0) {
    vec2 cv = frag - u_click.xy;
    float cd = length(cv);
    float t = u_click.z;
    float rad = t * u_R * 3.2;                 // el anillo se expande
    float w = u_R * 0.28;
    ring = exp(-((cd - rad) * (cd - rad)) / (w * w)) * (1.0 - t) * (1.0 - t);
    if (cd > 0.5) disp -= (cv / cd) * ring * u_clickAmp;
  }
  vec2 gp = frag + disp;

  // Pendiente de la red: máxima en la falda de la elevación
  float slope = u_s * 2.0 * sqrt(d2) * R2 / ((R2 + d2) * (R2 + d2)) * u_R;

  // Fondo (la foto detrás de la red), con separación RGB donde se estira
  vec2 dir = d2 > 1.0 ? -v / sqrt(d2) : vec2(1.0, 0.0);
  vec2 off = dir * u_px * u_split * clamp(slope * 1.5, 0.0, 1.0);
  vec3 back = vec3(
    texture(u_img, coverUV(frag + off)).r,
    original.g,
    texture(u_img, coverUV(frag - off)).b
  );

  // Red ordenada de puntos redondos (los de la cima se ven más grandes)
  vec2 cell = floor(gp / u_px);
  vec2 center = (cell + 0.5) * u_px;
  vec3 dotCol = texture(u_img, coverUV(center)).rgb;
  dotCol = clamp(dotCol * 1.12 + 0.05, 0.0, 1.0);
  // Cada punto un poco más claro u oscuro, y apenas más cálido o más frío
  if (u_var > 0.0) {
    float n1 = hash(cell) - 0.5;
    float n2 = hash(cell + 17.0) - 0.5;
    dotCol = clamp(dotCol * (1.0 + n1 * u_var) + n2 * u_var * 0.5 * vec3(1.0, 0.3, -0.7), 0.0, 1.0);
  }

  float vis = u_act * mix(u_cover, 1.0, smoothstep(0.0, 1.0, f));
  float grow = smoothstep(0.0, 0.8, vis);
  float rr = 0.5 * u_px * u_dot * grow;
  float dd = length(gp - center);
  float dotA = 1.0 - smoothstep(rr - 0.8, rr + 0.8, dd);

  // Luz: la cima, más cerca de la pantalla, brilla; la falda se ilumina un poco
  float L = (depth * 0.6 + clamp(slope * 1.3, 0.0, 1.0) * 0.35 + ring * 0.35) * u_glow * u_act;

  // La cima se aclara y la falda queda en una sombra suave
  vec3 gap = back * (1.0 - 0.14 + 0.12 * clamp(depth, 0.0, 1.0)
                     - u_darken * 0.5 * clamp(slope * 1.3, 0.0, 1.0));
  float scan = step(0.5, fract(frag.y / (3.0 * u_dpr)));
  gap *= 1.0 - u_scan * scan * L;

  vec3 lit = mix(dotCol, dotCol * 0.6 + u_neon, clamp(L * 0.75, 0.0, 1.0)) * (1.0 + 0.35 * L);
  float halo = exp(-max(dd - rr, 0.0) / (u_px * 0.35)) * L * u_halo;
  gap += u_neon * (halo * 0.6 + L * 0.1);

  gap = mix(original, gap, grow);
  vec3 col = mix(gap, lit, dotA * step(0.4, rr));
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;
