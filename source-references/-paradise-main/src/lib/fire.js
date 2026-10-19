/**
 * Real-time fire — a WebGL fragment shader, not particles.
 *
 * Flames are built the way real fire looks: turbulent noise (fbm) scrolling
 * upward, domain-warped by a second, slower noise so the tongues curl and
 * split; the "temperature" falls off with height; temperature is mapped
 * through a black-body ramp (deep red → orange → yellow → white-hot core).
 *
 * Two emitters, mixed by uniforms:
 *   uSides — fire climbing the left and right edges of the frame
 *   uFloor — a burning horizon along the bottom
 * Interactive: uMouse raises heat under the cursor, uWind leans the flames,
 * uHeat (mouse speed / scroll velocity) makes them roar.
 *
 * Rendered at reduced resolution (fire is soft) and composited with
 * mix-blend-mode: screen, so it adds light to the scene like real flame.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;   // 0..1, y up
uniform float uSides;
uniform float uFloor;
uniform float uWind;   // -1..1
uniform float uHeat;   // 0..1+

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p; a *= 0.5; }
  return v;
}
// Black-body-ish ramp: the colours real flame actually goes through.
vec3 ramp(float t) {
  vec3 c = mix(vec3(0.0), vec3(0.42, 0.02, 0.0), smoothstep(0.0, 0.28, t));
  c = mix(c, vec3(0.92, 0.22, 0.02), smoothstep(0.22, 0.52, t));
  c = mix(c, vec3(1.0, 0.58, 0.1), smoothstep(0.48, 0.76, t));
  c = mix(c, vec3(1.0, 0.9, 0.62), smoothstep(0.76, 1.0, t));
  return c;
}
// Turbulent, curling flame field; y is height above the source.
float field(vec2 p, float speed) {
  vec2 q = vec2(p.x, p.y - uTime * speed);
  vec2 warp = vec2(fbm(q * 1.3 + vec2(0.0, uTime * 0.35)), fbm(q * 1.3 + vec2(5.2, uTime * 0.3)));
  return fbm(q + (warp - 0.5) * 1.6);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  float temp = 0.0;

  // ── Burning horizon ────────────────────────────────────────────────────
  if (uFloor > 0.001) {
    float x = uv.x * aspect + uWind * uv.y * 0.5;
    // Height varies along the horizon; the cursor feeds it.
    float h = 0.24 + 0.14 * fbm(vec2(uv.x * 2.5, uTime * 0.15));
    h += (0.12 + uHeat * 0.18) * exp(-pow((uv.x - uMouse.x) * 5.0, 2.0)) * smoothstep(0.6, 0.0, uMouse.y);
    float n = field(vec2(x * 2.6, uv.y * 3.2), 1.25);
    float hy = uv.y / h;
    float f = n * (1.35 - hy) - hy * 0.28;
    temp = max(temp, f * 1.55 * uFloor);
  }

  // ── Fire climbing both edges ──────────────────────────────────────────
  if (uSides > 0.001) {
    float d = min(uv.x, 1.0 - uv.x) * aspect;
    float side = uv.x < 0.5 ? -1.0 : 1.0;
    float near = side < 0.0 ? 1.0 - uMouse.x : uMouse.x;
    float width = 0.2 + 0.08 * uHeat * near;
    float n = field(vec2(d * 3.2 + side * uWind * uv.y * 0.4, uv.y * 2.4), 1.45);
    float f = n * 1.3 - d / width * 0.85 - uv.y * 0.32;
    temp = max(temp, f * 1.45 * uSides);
  }

  temp = clamp(temp, 0.0, 1.0);
  vec3 col = ramp(temp);
  float a = smoothstep(0.03, 0.4, temp);
  gl_FragColor = vec4(col * a, a);
}
`;

export function createFire(canvas, { scale = 0.5 } = {}) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn("fire shader:", gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  for (const n of ["uRes", "uTime", "uMouse", "uSides", "uFloor", "uWind", "uHeat"]) u[n] = gl.getUniformLocation(prog, n);

  const resize = () => {
    const w = Math.max(2, Math.round(canvas.clientWidth * scale));
    const h = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };
  resize();

  let blank = false;
  return {
    resize,
    render({ time, mouseX = 0.5, mouseY = 0.5, sides = 0, floor = 0, wind = 0, heat = 0 }) {
      if (sides < 0.001 && floor < 0.001) {
        if (!blank) {
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          blank = true;
        }
        return;
      }
      blank = false;
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform1f(u.uTime, time);
      gl.uniform2f(u.uMouse, mouseX, 1 - mouseY);
      gl.uniform1f(u.uSides, sides);
      gl.uniform1f(u.uFloor, floor);
      gl.uniform1f(u.uWind, wind);
      gl.uniform1f(u.uHeat, heat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
