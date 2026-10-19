// source-references/Ghost-Rider--main/js/gl.js
function createGL(canvas, opts = {}) {
  const gl = canvas.getContext("webgl2", {
    alpha: opts.alpha ?? true,
    antialias: false,
    premultipliedAlpha: true,
    powerPreference: "high-performance"
  });
  return gl;
}
function buildProgram(gl, vertSrc, fragSrc) {
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(s));
    }
    return s;
  };
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl.VERTEX_SHADER, vertSrc));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragSrc));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p));
  }
  return p;
}
var QUAD_VERT = `#version 300 es
layout(location=0) in vec2 a_pos;
out vec2 v_uv;
void main(){
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;
function bindFullscreenTriangle(gl) {
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}
var NOISE_GLSL = `
float hash21(vec2 p){
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for(int i = 0; i < 4; i++){
    v += a * vnoise(p);
    p = r * p * 2.03 + 11.5;
    a *= 0.5;
  }
  return v;
}
float fbm3(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for(int i = 0; i < 3; i++){
    v += a * vnoise(p);
    p = r * p * 2.03 + 11.5;
    a *= 0.5;
  }
  return v;
}`;

// source-references/Ghost-Rider--main/js/fire.js
var FRAG = `#version 300 es
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform float u_spread;
uniform float u_intensity;
uniform float u_burn;
uniform float u_embers;

in vec2 v_uv;
out vec4 outColor;

${NOISE_GLSL}

/* blackbody-ish ramp: soot \u2192 deep red \u2192 hellfire orange \u2192 near-white */
vec3 fireRamp(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = vec3(0.0);
  c = mix(vec3(0.02, 0.005, 0.0),  vec3(0.29, 0.04, 0.01), smoothstep(0.00, 0.25, x));
  c = mix(c,                       vec3(0.80, 0.18, 0.02), smoothstep(0.22, 0.52, x));
  c = mix(c,                       vec3(1.00, 0.48, 0.08), smoothstep(0.48, 0.78, x));
  c = mix(c,                       vec3(1.00, 0.86, 0.55), smoothstep(0.76, 1.00, x));
  return c;
}

void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;                 // y=0 bottom
  vec2 p  = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  /* \u2500\u2500 domain warp: two fbm fields push the sample point around,
        which is what makes the flames curl instead of scroll \u2500\u2500 */
  vec2 q = vec2(
    fbm3(p * 2.1 + vec2(0.0, -t * 1.05)),
    fbm3(p * 2.1 + vec2(5.2, -t * 1.30))
  );
  vec2 w = p + (q - 0.5) * 0.9;

  /* tall flame licks: squash y so noise stretches vertically */
  float n = fbm(vec2(w.x * 2.6, w.y * 1.15 - t * 2.1));
  n = 0.65 * n + 0.35 * fbm(vec2(w.x * 5.4, w.y * 2.4 - t * 3.6));

  /* \u2500\u2500 flame front: a ragged horizon that climbs with u_spread \u2500\u2500 */
  float frontY = u_spread * 1.55 - 0.18;
  float ragged = (fbm3(vec2(p.x * 3.0, t * 0.7)) - 0.5) * 0.42;
  float depth  = frontY - uv.y + ragged;           /* >0 inside fire body */
  float body   = clamp(depth * 1.7, 0.0, 1.0);

  /* noise must beat the depth threshold \u2192 ragged licks at the front,
     textured burning deeper in, black smoke channels throughout */
  float f = clamp(n * 1.75 - (1.0 - body), 0.0, 1.0);
  f *= 0.55 + 0.45 * fbm3(vec2(w.x * 3.3 + 4.7, w.y * 1.4 - t * 2.9));
  float heat = pow(f, 1.7) * u_intensity;

  vec3 col = fireRamp(heat);

  /* sparks riding the flames */
  float sp = step(0.9965, vnoise(vec2(uv.x * 160.0 * aspect, uv.y * 90.0 - t * 26.0)));
  col += vec3(1.0, 0.72, 0.38) * sp * body * u_intensity * 1.6;

  /* smoke sheen above the front */
  float smoke = fbm(p * 1.6 + vec2(0.0, -t * 0.5)) * smoothstep(0.45, 0.0, depth) * smoothstep(-0.5, -0.05, depth);
  col += vec3(0.07, 0.055, 0.05) * smoke * u_intensity;

  /* \u2500\u2500 pre-ignition embers drifting up out of the darkness \u2500\u2500 */
  vec2 eg = vec2(uv.x * 46.0 * aspect, uv.y * 26.0 - t * 2.2);
  float em = step(0.994, vnoise(floor(eg) + 0.5));
  float twinkle = 0.5 + 0.5 * sin(t * 5.0 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.45, 0.12) * em * twinkle * u_embers * smoothstep(0.55, 0.0, uv.y);

  /* \u2500\u2500 burn-through: fbm threshold eats the opaque sheet away \u2500\u2500 */
  float bn = fbm(p * 2.3 + 7.31) + (0.5 - abs(uv.x - 0.5)) * 0.12;
  float edge = 0.085;
  float keep = smoothstep(u_burn * 1.35 - edge, u_burn * 1.35 + edge, bn + 0.18);

  /* glowing charred rim where the sheet is being eaten */
  float rim = exp(-pow((bn + 0.18 - u_burn * 1.35) / 0.05, 2.0));
  rim *= step(0.015, u_burn) * (0.75 + 0.25 * sin(t * 9.0 + bn * 30.0));
  col += vec3(1.0, 0.42, 0.10) * rim * 1.35;
  col += vec3(0.35, 0.05, 0.01) * exp(-pow((bn + 0.18 - u_burn * 1.35) / 0.12, 2.0)) * step(0.015, u_burn);

  float alpha = keep;
  outColor = vec4(col * alpha, alpha);   /* premultiplied */
}`;
var Ignition = class {
  constructor(canvas) {
    this.canvas = canvas;
    this.params = { spread: 0, intensity: 0, burn: 0, embers: 0 };
    this.dead = false;
    const gl = this.gl = createGL(canvas, { alpha: true });
    if (!gl) {
      this.dead = true;
      return;
    }
    this.prog = buildProgram(gl, QUAD_VERT, FRAG);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {};
    for (const n of ["u_res", "u_time", "u_spread", "u_intensity", "u_burn", "u_embers"]) {
      this.u[n] = gl.getUniformLocation(this.prog, n);
    }
    this.resize();
  }
  resize() {
    if (this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }
  render(time) {
    if (this.dead) return;
    const { gl, u, params: params2 } = this;
    gl.useProgram(this.prog);
    gl.uniform2f(u.u_res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_spread, params2.spread);
    gl.uniform1f(u.u_intensity, params2.intensity);
    gl.uniform1f(u.u_burn, params2.burn);
    gl.uniform1f(u.u_embers, params2.embers);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  destroy() {
    this.dead = true;
    this.canvas.remove();
  }
};

// source-references/Ghost-Rider--main/js/reveal.js
var CROP = { u0: 0.088, v0: 5e-3, u1: 0.888, v1: 0.962 };
var STAGE_ASPECT = (CROP.u1 - CROP.u0) * 1280 / ((CROP.v1 - CROP.v0) * 720);
var FRAMING = {
  zoom: 0.8,
  /* two steps back from full cover */
  focus: { x: 0.507, y: 0.42 },
  anchor: { x: 0.5, y: 0.44 }
};
var FRAG2 = `#version 300 es
precision highp float;

uniform sampler2D u_vidA;
uniform sampler2D u_vidB;
uniform sampler2D u_face;
uniform float u_vidMix;     /* crossfade between the two loop copies   */
uniform vec2  u_res;
uniform float u_time;
uniform float u_glow;       /* environment intensity 0..1              */

uniform vec4  u_box;        /* figure region in screen uv, y up        */
uniform float u_lAspect;    /* figure region aspect                    */
uniform vec2  u_cursor;     /* figure-local uv, y up                   */
uniform float u_radius;     /* burn hole radius                        */
uniform float u_heat;       /* 0..1 how alive the hole is              */

/* face-space mapping */
uniform vec2  u_vidSize;
uniform vec2  u_faceSize;
uniform vec2  u_vidAnchor;  /* px, top-origin, on the skull            */
uniform vec2  u_faceAnchor; /* px, top-origin, on the portrait         */
uniform float u_faceScale;  /* portrait px per video px                */

uniform vec4  u_crop;       /* u0 v0 u1 v1, top-origin                 */

in vec2 v_uv;
out vec4 outColor;

${NOISE_GLSL}

void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;                               /* fullscreen, y up */
  vec2 pa = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  /* \u2550\u2550\u2550\u2550 the environment: smoke and ember-light past the frame \u2550\u2550\u2550\u2550 */

  vec2 gcE = (uv - vec2(0.5, 0.5)) * vec2(aspect, 1.35);
  float gdE = length(gcE);
  float smE = fbm3(pa * 1.35 + vec2(t * 0.045, t * 0.02))
            + 0.5 * fbm3(pa * 3.1 + vec2(-t * 0.07, t * 0.03));
  vec3 atm = vec3(0.085, 0.062, 0.048) * smE * 0.66
           * exp(-gdE * gdE * 1.6) * (0.35 + 0.65 * u_glow);
  atm += vec3(0.30, 0.07, 0.017) * exp(-gdE * gdE * 5.0) * u_glow
       * (0.90 + 0.10 * sin(t * 0.7));

  /* \u2550\u2550\u2550\u2550 the film frame, dissolved into that environment \u2550\u2550\u2550\u2550 */

  vec2 luv = (uv - u_box.xy) / (u_box.zw - u_box.xy);
  vec2 luvT = vec2(luv.x, 1.0 - luv.y);          /* top-origin */

  vec2 cl = clamp(luvT, 0.0, 1.0);
  vec2 vuv = vec2(mix(u_crop.x, u_crop.z, cl.x), mix(u_crop.y, u_crop.w, cl.y));
  vec3 vid = mix(texture(u_vidA, vuv).rgb, texture(u_vidB, vuv).rgb, u_vidMix);

  /* wide feather at the frame's edges \u2014 wherever they fall */
  float fe = smoothstep(0.0, 0.12, luv.x) * smoothstep(1.0, 0.88, luv.x)
           * smoothstep(1.0, 0.91, luv.y) * smoothstep(0.0, 0.15, luv.y);

  vec3 fig = vid;
  {
    /* the burn hole only exists while there is heat \u2014 skip it all when idle */
    if (u_heat > 0.003 && u_radius > 0.004) {
      vec2 lasp = vec2(u_lAspect, 1.0);
      float d = length((luv - u_cursor) * lasp);
      float nz = fbm3((luv * lasp) * 5.5 + vec2(t * 0.22, -t * 0.31)) - 0.5;
      float db = d + nz * 0.13;
      float R = u_radius;

      float inside = smoothstep(R, R - 0.13, db);

      /* heat refraction band just inside the rim */
      float band = smoothstep(R, R - 0.05, db)
                 * (1.0 - smoothstep(R - 0.22, R - 0.09, db));
      vec2 warp = vec2(
        fbm3(luv * 11.0 + vec2(t * 1.4, 0.0)),
        fbm3(luv * 11.0 + vec2(7.7, -t * 1.1))
      ) - 0.5;

      /* portrait pinned to the skull in face space */
      vec2 vpx = vuv * u_vidSize;
      vec2 fpx = u_faceAnchor + (vpx - u_vidAnchor) * u_faceScale;
      vec2 fuv = fpx / u_faceSize;
      fuv += warp * 0.030 * (band + 0.25 * (1.0 - inside)) * u_heat;

      vec3 face = texture(u_face, clamp(fuv, 0.0, 1.0)).rgb;
      vec2 fb = smoothstep(vec2(0.0), vec2(0.03), fuv)
              * smoothstep(vec2(1.0), vec2(0.97), fuv);
      face *= fb.x * fb.y;
      face *= vec3(1.04, 0.97, 0.90);             /* seat him in the scene */
      face += vec3(0.10, 0.035, 0.0) * (1.0 - luv.y) * inside;

      /* skull chars slightly as the hole approaches */
      float scorch = smoothstep(R + 0.10, R, db) * (1.0 - inside);
      vec3 vidC = vid * (1.0 - scorch * 0.35 * u_heat);

      fig = mix(vidC, face, inside);

      /* ember rim */
      float rim = exp(-pow((db - R) / 0.038, 2.0));
      rim *= (0.8 + 0.2 * sin(t * 8.0 + nz * 26.0)) * u_heat;
      fig += vec3(1.0, 0.40, 0.10) * rim * 1.15;
      fig += vec3(0.30, 0.05, 0.01)
           * exp(-pow((db - R) / 0.11, 2.0)) * u_heat * 0.8;

      /* char shadow just outside the rim */
      float charB = exp(-pow((db - R - 0.045) / 0.05, 2.0));
      fig *= 1.0 - charB * 0.45 * u_heat;

      /* sparks leaping off the rim */
      float sp = step(0.992, vnoise(luv * 90.0 * lasp + vec2(0.0, -t * 7.0)));
      fig += vec3(1.0, 0.75, 0.42) * sp * rim * 2.2;
    }
  }

  /* \u2550\u2550\u2550\u2550 atmosphere over the frame \u2550\u2550\u2550\u2550 */

  /* breathing hellfire light seated on the figure */
  vec2 gc = (uv - vec2(0.5, 0.5)) * vec2(aspect, 1.35);
  float gd = length(gc);
  float breathe = 0.90 + 0.10 * sin(t * 0.7);
  vec3 glow = vec3(0.40, 0.095, 0.022) * exp(-gd * gd * 6.0) * u_glow * breathe;

  /* drifting foreground embers */
  vec2 eg = vec2(uv.x * 40.0 * aspect, uv.y * 22.0 - t * 1.1);
  float em = step(0.9965, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 3.0 + hash21(floor(eg)) * 40.0);
  vec3 embers = vec3(1.0, 0.45, 0.14) * em * tw * 0.5 * u_glow
              * smoothstep(0.9, 0.15, uv.y);

  vec3 col = mix(atm, fig + glow * 0.35, fe) + embers;

  /* foreground breath of smoke drifting across him */
  float fg = fbm3(pa * 0.9 + vec2(-t * 0.06, -t * 0.015));
  col += vec3(0.05, 0.036, 0.028) * fg * 0.35 * u_glow * smoothstep(0.75, 0.1, uv.y);

  outColor = vec4(col, 1.0);
}`;
var Stage = class {
  constructor(canvas, { vidA: vidA2, vidB: vidB2, portrait: portrait2 }) {
    this.canvas = canvas;
    this.vidA = vidA2;
    this.vidB = vidB2;
    this.dead = false;
    this.cursor = { x: 0.5, y: 0.55 };
    this.cursorTarget = { x: 0.5, y: 0.55 };
    this.radius = 0;
    this.radiusVel = 0;
    this.radiusTarget = 0;
    this.heat = 0;
    this.vidMix = 0;
    this.hovering = false;
    this.dwell = 0;
    this.glow = 0;
    this.framing = { zoom: FRAMING.zoom, focus: { ...FRAMING.focus }, anchor: { ...FRAMING.anchor } };
    this.box = { x: 0, y: 0, w: 1, h: 1 };
    const gl = this.gl = createGL(canvas, { alpha: false });
    if (!gl) {
      this.dead = true;
      return;
    }
    this.prog = buildProgram(gl, QUAD_VERT, FRAG2);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {};
    for (const n of [
      "u_vidA",
      "u_vidB",
      "u_face",
      "u_vidMix",
      "u_res",
      "u_time",
      "u_glow",
      "u_box",
      "u_lAspect",
      "u_cursor",
      "u_radius",
      "u_heat",
      "u_vidSize",
      "u_faceSize",
      "u_vidAnchor",
      "u_faceAnchor",
      "u_faceScale",
      "u_crop"
    ]) this.u[n] = gl.getUniformLocation(this.prog, n);
    gl.uniform1i(this.u.u_vidA, 0);
    gl.uniform1i(this.u.u_vidB, 1);
    gl.uniform1i(this.u.u_face, 2);
    gl.uniform4f(this.u.u_crop, CROP.u0, CROP.v0, CROP.u1, CROP.v1);
    gl.uniform2f(this.u.u_vidSize, 1280, 720);
    gl.uniform2f(this.u.u_faceSize, portrait2.naturalWidth, portrait2.naturalHeight);
    gl.uniform2f(this.u.u_vidAnchor, 633, 331);
    gl.uniform2f(this.u.u_faceAnchor, 565, 700);
    gl.uniform1f(this.u.u_faceScale, 1.6);
    this.texA = this.makeTex();
    this.texB = this.makeTex();
    this.texFace = this.makeTex();
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.texFace);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, portrait2);
    this.resize();
  }
  makeTex() {
    const gl = this.gl;
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  resize() {
    if (this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    const f = this.framing;
    const h = Math.max(innerHeight, innerWidth / STAGE_ASPECT) * f.zoom;
    const w = h * STAGE_ASPECT;
    const place = (a, fo, frame2, view) => {
      const lo = Math.min(0, view - frame2);
      const hi = Math.max(0, view - frame2);
      return Math.min(Math.max(a * view - fo * frame2, lo), hi);
    };
    const x = place(f.anchor.x, f.focus.x, w, innerWidth);
    const y = place(f.anchor.y, f.focus.y, h, innerHeight);
    this.box = { x, y, w, h };
    const gl = this.gl;
    gl.useProgram(this.prog);
    gl.uniform4f(
      this.u.u_box,
      x / innerWidth,
      1 - (y + h) / innerHeight,
      (x + w) / innerWidth,
      1 - y / innerHeight
    );
    gl.uniform1f(this.u.u_lAspect, w / h);
  }
  /* adjust the shot: setFraming({ zoom, focus: {x,y}, anchor: {x,y} }) */
  setFraming(patch) {
    if (patch.zoom != null) this.framing.zoom = Math.max(0.5, patch.zoom);
    if (patch.focus) Object.assign(this.framing.focus, patch.focus);
    if (patch.anchor) Object.assign(this.framing.anchor, patch.anchor);
    this.resize();
  }
  /* figure-local pointer position; the reveal wakes over the figure
     itself — the central column of the frame — not the far smoke */
  pointer(e) {
    const { x, y, w, h } = this.box;
    const lx = (e.clientX - x) / w;
    const ly = 1 - (e.clientY - y) / h;
    const inside = lx > 0.22 && lx < 0.78 && ly > 0.02 && ly < 0.98;
    return { lx, ly, inside };
  }
  setCursor(lx, ly) {
    this.cursorTarget.x = lx;
    this.cursorTarget.y = ly;
  }
  setHover(on) {
    this.hovering = on;
    if (!on) this.dwell = 0;
  }
  update(dt) {
    const k = 1 - Math.exp(-dt * 7.5);
    this.cursor.x += (this.cursorTarget.x - this.cursor.x) * k;
    this.cursor.y += (this.cursorTarget.y - this.cursor.y) * k;
    if (this.hovering) this.dwell = Math.min(this.dwell + dt, 3);
    const grow = 0.3 + 0.11 * (this.dwell / 3);
    this.radiusTarget = this.hovering ? grow : 0;
    const stiff = this.hovering ? 42 : 30;
    const damp = 2 * Math.sqrt(stiff);
    const acc = (this.radiusTarget - this.radius) * stiff - this.radiusVel * damp;
    this.radiusVel += acc * dt;
    this.radius += this.radiusVel * dt;
    if (this.radius < 0) {
      this.radius = 0;
      this.radiusVel = 0;
    }
    const hk = 1 - Math.exp(-dt * 5);
    this.heat += ((this.hovering || this.radius > 0.01 ? 1 : 0) - this.heat) * hk;
  }
  uploadVideo(unit, tex, video, slot) {
    if (this._lastT?.[slot] === video.currentTime) return;
    (this._lastT ??= {})[slot] = video.currentTime;
    const gl = this.gl;
    gl.activeTexture(unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
  }
  render(time) {
    if (this.dead) return;
    const { gl, u } = this;
    gl.useProgram(this.prog);
    if (this.vidA.readyState >= 2) this.uploadVideo(gl.TEXTURE0, this.texA, this.vidA, 0);
    if (this.vidMix > 1e-3 && this.vidB.readyState >= 2) {
      this.uploadVideo(gl.TEXTURE1, this.texB, this.vidB, 1);
    }
    gl.uniform1f(u.u_vidMix, this.vidMix);
    gl.uniform2f(u.u_res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_glow, this.glow);
    gl.uniform2f(u.u_cursor, this.cursor.x, this.cursor.y);
    gl.uniform1f(u.u_radius, this.radius);
    gl.uniform1f(u.u_heat, this.heat);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
};

// source-references/Ghost-Rider--main/js/audio.js
var FireAudio = class {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.hoverAmt = 0;
    this.hoverTarget = 0;
  }
  init() {
    if (this.ctx) return;
    const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last2 = (last2 + 0.02 * white) / 1.02;
      data[i] = last2 * 3.5;
    }
    const rumbleSrc = ctx.createBufferSource();
    rumbleSrc.buffer = buf;
    rumbleSrc.loop = true;
    const rumbleLP = ctx.createBiquadFilter();
    rumbleLP.type = "lowpass";
    rumbleLP.frequency.value = 90;
    this.rumbleGain = ctx.createGain();
    this.rumbleGain.gain.value = 0.5;
    rumbleSrc.connect(rumbleLP).connect(this.rumbleGain).connect(this.master);
    rumbleSrc.start();
    const bodySrc = ctx.createBufferSource();
    bodySrc.buffer = buf;
    bodySrc.loop = true;
    bodySrc.playbackRate.value = 1.7;
    this.bodyBP = ctx.createBiquadFilter();
    this.bodyBP.type = "bandpass";
    this.bodyBP.frequency.value = 900;
    this.bodyBP.Q.value = 0.6;
    this.bodyGain = ctx.createGain();
    this.bodyGain.gain.value = 0.02;
    bodySrc.connect(this.bodyBP).connect(this.bodyGain).connect(this.master);
    bodySrc.start();
    this.noiseBuf = buf;
    this.scheduleCrackle();
  }
  /* short bandpassed noise bursts at random intervals = crackle */
  scheduleCrackle() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const fire = () => {
      if (this.enabled) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuf;
        src.playbackRate.value = 2 + Math.random() * 4;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1400 + Math.random() * 2800;
        bp.Q.value = 8;
        const g = ctx.createGain();
        const t = ctx.currentTime;
        const amp = (0.05 + Math.random() * 0.12) * (0.5 + this.hoverAmt);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(amp, t + 4e-3);
        g.gain.exponentialRampToValueAtTime(1e-4, t + 0.05 + Math.random() * 0.08);
        src.connect(bp).connect(g).connect(this.master);
        src.start(t, Math.random() * 3);
        src.stop(t + 0.25);
      }
      const wait = (60 + Math.random() * 320) / (1 + this.hoverAmt * 2.2);
      this.crackleTimer = setTimeout(fire, wait);
    };
    fire();
  }
  setEnabled(on) {
    this.enabled = on;
    if (on) {
      this.init();
      this.ctx.resume();
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0.55, this.ctx.currentTime + 1.2);
    } else if (this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.6);
    }
  }
  setHover(on) {
    this.hoverTarget = on ? 1 : 0;
  }
  update(dt) {
    if (!this.ctx || !this.enabled) return;
    this.hoverAmt += (this.hoverTarget - this.hoverAmt) * (1 - Math.exp(-dt * 3));
    this.bodyGain.gain.value = 0.02 + this.hoverAmt * 0.09;
    this.bodyBP.frequency.value = 900 + this.hoverAmt * 700;
  }
};

// source-references/Ghost-Rider--main/js/ride.js
var CONFIG = {
  /* "1st video phase 2 .mov" (HEVC, unseekable in-browser) transcoded to a
     scrub-optimized H.264 — dense keyframes, faststart — same frames exactly */
  videoSrc: "assets/video/ride.mp4",
  vidW: 1180,
  vidH: 488,
  /* anamorphic 2.42:1 chase footage */
  crop: { u0: 0, v0: 0, u1: 1, v1: 1 },
  focus: { x: 0.47, y: 0.5 },
  /* the bike, in cropped-frame uv   */
  anchor: { x: 0.5, y: 0.5 },
  entry: 0.05,
  /* scroll fraction fading in       */
  exit: 0.94
  /* scroll fraction fading out      */
};
var FRAG3 = `#version 300 es
precision highp float;

uniform sampler2D u_tex;       /* newest decoded frame            */
uniform sampler2D u_prev;      /* the frame shown before it       */
uniform float u_blend;         /* micro-dissolve between the two  */
uniform vec2  u_res;
uniform float u_time;
uniform vec4  u_box;        /* frame rect in screen uv, y up */
uniform vec4  u_crop;
uniform float u_p;          /* sequence progress 0..1        */
uniform float u_vel;        /* smoothed scroll velocity      */
uniform vec2  u_cursor;     /* screen uv, y up               */
uniform float u_fade;       /* master exposure               */
uniform float u_fx;         /* 0 = reduced motion            */

in vec2 v_uv;
out vec4 outColor;

${NOISE_GLSL}

vec3 fireRamp(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(vec3(0.02, 0.005, 0.0), vec3(0.29, 0.04, 0.01), smoothstep(0.00, 0.25, x));
  c = mix(c, vec3(0.80, 0.18, 0.02), smoothstep(0.22, 0.52, x));
  c = mix(c, vec3(1.00, 0.48, 0.08), smoothstep(0.48, 0.78, x));
  c = mix(c, vec3(1.00, 0.86, 0.55), smoothstep(0.76, 1.00, x));
  return c;
}

vec3 frame(vec2 uv){
  vec2 luv = (uv - u_box.xy) / (u_box.zw - u_box.xy);
  vec2 cl = clamp(vec2(luv.x, 1.0 - luv.y), 0.0, 1.0);
  vec2 vuv = vec2(mix(u_crop.x, u_crop.z, cl.x), mix(u_crop.y, u_crop.w, cl.y));
  /* consecutive frames micro-dissolve instead of popping */
  return mix(texture(u_prev, vuv).rgb, texture(u_tex, vuv).rgb, u_blend);
}

void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  vec2 pa = vec2(uv.x * aspect, uv.y);
  float t = u_time;
  float spd = clamp(abs(u_vel) * 10.0, 0.0, 1.0);

  /* gentle camera drift toward the cursor \u2014 the world leans with you */
  uv += (u_cursor - 0.5) * vec2(0.012, 0.008) * u_fx;

  /* \u2500\u2500 heat shimmer: atmospheric, at the edges only \u2014 the subject
        at frame centre stays perfectly sharp \u2500\u2500 */
  float edgeMask = smoothstep(0.18, 0.6, length((uv - vec2(0.5, 0.48)) * vec2(aspect, 1.0)));
  float amp = (0.0012 + 0.004 * u_p + 0.003 * spd) * edgeMask * u_fx;
  vec2 warp = vec2(
    fbm3(pa * 5.0 + vec2(t * 0.9, -t * 1.7)),
    fbm3(pa * 5.0 + vec2(7.3, -t * 2.1))
  ) - 0.5;
  amp *= 0.6 + 0.8 * (1.0 - uv.y);   /* heat pools low in the frame */
  vec2 duv = uv + warp * amp;

  /* \u2500\u2500 a whisper of directional smear, only at real speed \u2500\u2500 */
  vec2 dir = (duv - vec2(0.5, 0.48)) * spd * spd * 0.016 * u_fx;
  vec3 col = frame(duv) * 0.62
           + frame(duv - dir) * 0.26
           + frame(duv - dir * 2.0) * 0.12;

  /* \u2500\u2500 grade: contrast and furnace warmth rise with progress \u2500\u2500 */
  vec3 graded = pow(col, vec3(1.18)) * vec3(1.10, 0.97, 0.86) * 1.12;
  col = mix(col, graded, 0.35 + 0.45 * u_p);
  col *= 0.97 + 0.03 * sin(t * 11.0 + fbm3(vec2(t * 0.6, 0.0)) * 6.0);

  /* \u2500\u2500 edge fire: hell licks into the frame as the ride deepens \u2500\u2500 */
  float ed = min(min(uv.x, 1.0 - uv.x) * 1.4, uv.y * 1.1);
  float fn = fbm3(vec2(pa.x * 3.0, pa.y * 1.4 - t * 1.6));
  float lick = smoothstep(0.30, 0.0, ed) * fn * u_p;
  col += fireRamp(lick * 1.25) * lick * 0.9 * u_fx;

  /* \u2500\u2500 embers streaming past, thicker and faster the deeper you go \u2500\u2500 */
  float rate = 1.4 + spd * 5.0;
  vec2 eg = vec2(uv.x * 34.0 * aspect + (u_cursor.x - 0.5) * 2.0,
                 uv.y * 20.0 - t * rate);
  float th = 0.9975 - u_p * 0.0045;
  float em = step(th, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 4.0 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.5, 0.16) * em * tw * (0.35 + 0.65 * u_p) * u_fx;

  /* \u2500\u2500 breathing vignette \u2014 present, never muddy \u2500\u2500 */
  vec2 vc = (uv - 0.5) * vec2(aspect, 1.15);
  float vig = 1.0 - smoothstep(0.62, 1.32 - 0.12 * u_p, length(vc));
  col *= 0.52 + 0.48 * vig;

  outColor = vec4(col * u_fade, 1.0);
}`;
var Ride = class {
  constructor(section, { reduced: reduced2 = false } = {}) {
    this.section = section;
    this.canvas = section.querySelector("#ride-canvas");
    this.caps = [...section.querySelectorAll(".cap")].map((el) => ({
      el,
      a: parseFloat(el.dataset.a),
      b: parseFloat(el.dataset.b),
      base: el.dataset.t || ""
    }));
    this.reduced = reduced2;
    this.dead = false;
    this.p = 0;
    this.targetP = 0;
    this.pVel = 0;
    this.vel = 0;
    this.cursor = { x: 0.5, y: 0.5 };
    this.cursorTarget = { x: 0.5, y: 0.5 };
    this.inView = false;
    this.videoReady = false;
    const gl = this.gl = createGL(this.canvas, { alpha: false });
    if (!gl) {
      this.dead = true;
      return;
    }
    this.prog = buildProgram(gl, QUAD_VERT, FRAG3);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {};
    for (const n of ["u_tex", "u_prev", "u_blend", "u_res", "u_time", "u_box", "u_crop", "u_p", "u_vel", "u_cursor", "u_fade", "u_fx"]) {
      this.u[n] = gl.getUniformLocation(this.prog, n);
    }
    gl.uniform1i(this.u.u_tex, 0);
    gl.uniform1i(this.u.u_prev, 1);
    const c = CONFIG.crop;
    gl.uniform4f(this.u.u_crop, c.u0, c.v0, c.u1, c.v1);
    gl.uniform1f(this.u.u_fx, this.reduced ? 0 : 1);
    const makeTex = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    this.texCur = makeTex();
    this.texPrev = makeTex();
    this.blend = 1;
    this.blendStart = 0;
    this.firstFrame = true;
    this.loadVideo();
    this.resize();
    new IntersectionObserver(
      (es) => {
        this.inView = es[0].isIntersecting;
      },
      { rootMargin: "20% 0px" }
    ).observe(section);
    addEventListener("pointermove", (e) => {
      this.cursorTarget.x = e.clientX / innerWidth;
      this.cursorTarget.y = 1 - e.clientY / innerHeight;
    });
  }
  /* blob-load the footage so every scrub seek hits local memory */
  async loadVideo() {
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    try {
      const r = await fetch(CONFIG.videoSrc);
      v.src = URL.createObjectURL(await r.blob());
    } catch {
      v.src = CONFIG.videoSrc;
    }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 5e3);
    });
    this.video = v;
    this.duration = v.duration || 8;
    this.videoReady = v.readyState >= 2;
    this._lastUpload = -1;
    if (this.videoReady) v.currentTime = 1e-3;
  }
  resize() {
    if (this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    const A = (CONFIG.crop.u1 - CONFIG.crop.u0) * CONFIG.vidW / ((CONFIG.crop.v1 - CONFIG.crop.v0) * CONFIG.vidH);
    const h = Math.max(innerHeight, innerWidth / A);
    const w = h * A;
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const x = clamp(CONFIG.anchor.x * innerWidth - CONFIG.focus.x * w, innerWidth - w, 0);
    const y = clamp(CONFIG.anchor.y * innerHeight - CONFIG.focus.y * h, innerHeight - h, 0);
    const gl = this.gl;
    gl.useProgram(this.prog);
    gl.uniform4f(
      this.u.u_box,
      x / innerWidth,
      1 - (y + h) / innerHeight,
      (x + w) / innerWidth,
      1 - y / innerHeight
    );
  }
  /* scroll position → target progress across the whole track */
  readScroll() {
    const r = this.section.getBoundingClientRect();
    const track = r.height - innerHeight;
    if (track <= 0) return;
    this.targetP = Math.min(Math.max(-r.top / track, 0), 1);
  }
  update(dt, time) {
    if (this.dead) return;
    this.readScroll();
    if (!this.inView) return;
    const stiff = 30;
    const damp = 2 * Math.sqrt(stiff);
    const acc = (this.targetP - this.p) * stiff - this.pVel * damp;
    this.pVel += acc * dt;
    this.p += this.pVel * dt;
    if (this.p < 0) {
      this.p = 0;
      this.pVel = 0;
    }
    if (this.p > 1) {
      this.p = 1;
      this.pVel = 0;
    }
    this.vel += (this.pVel - this.vel) * (1 - Math.exp(-dt * 5));
    const ck = 1 - Math.exp(-dt * 5);
    this.cursor.x += (this.cursorTarget.x - this.cursor.x) * ck;
    this.cursor.y += (this.cursorTarget.y - this.cursor.y) * ck;
    const { entry, exit } = CONFIG;
    const seq = Math.min(Math.max((this.p - entry) / (exit - entry), 0), 1);
    if (this.videoReady && this.video && !this.video.seeking) {
      const want = seq * Math.max(this.duration - 0.05, 0);
      if (Math.abs(want - this.video.currentTime) > 1 / 30) {
        this.video.currentTime = want;
      }
    }
    this.updateCaptions(seq);
    this.render(time, seq);
  }
  updateCaptions(seq) {
    for (const c of this.caps) {
      const local = (seq - c.a) / (c.b - c.a);
      if (local <= 0 || local >= 1) {
        c.el.style.opacity = 0;
        continue;
      }
      const inR = Math.min(local / 0.16, 1);
      const outR = Math.min((1 - local) / 0.16, 1);
      const o = Math.min(inR, outR);
      const eo = o * o * (3 - 2 * o);
      c.el.style.opacity = eo.toFixed(3);
      c.el.style.filter = `blur(${((1 - eo) * 4).toFixed(1)}px)`;
      const drift = (1 - local) * 18 - 9;
      const px = (this.cursor.x - 0.5) * -10;
      c.el.style.transform = `${c.base} translate3d(${px.toFixed(1)}px, ${drift.toFixed(1)}px, 0)`;
    }
  }
  render(time, seq) {
    const { gl, u } = this;
    gl.useProgram(this.prog);
    if (this.videoReady && this.video.readyState >= 2 && this.video.currentTime !== this._lastUpload && !this.video.seeking) {
      this._lastUpload = this.video.currentTime;
      if (this.firstFrame) {
        for (const t of [this.texCur, this.texPrev]) {
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.video);
        }
        this.firstFrame = false;
        this.blend = 1;
      } else {
        const spare = this.texPrev;
        this.texPrev = this.texCur;
        this.texCur = spare;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.texCur);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.video);
        this.blendStart = time;
        this.blend = 0;
      }
    }
    if (this.blend < 1) {
      const b = Math.min((time - this.blendStart) / 0.09, 1);
      this.blend = b * b * (3 - 2 * b);
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texCur);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.texPrev);
    gl.uniform1f(u.u_blend, this.blend);
    const fadeIn = Math.min(this.p / CONFIG.entry, 1);
    const fadeOut = 1 - Math.min(Math.max((this.p - CONFIG.exit) / (1 - CONFIG.exit), 0), 1);
    let fade = Math.min(fadeIn, fadeOut);
    fade = fade * fade * (3 - 2 * fade);
    gl.uniform2f(u.u_res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_p, seq);
    gl.uniform1f(u.u_vel, this.vel);
    gl.uniform2f(u.u_cursor, this.cursor.x, this.cursor.y);
    gl.uniform1f(u.u_fade, fade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
};

// source-references/Ghost-Rider--main/js/scroll.js
var SpringProgress = class {
  constructor(section, { stiffness = 30, rootMargin = "20% 0px" } = {}) {
    this.section = section;
    this.p = 0;
    this.target = 0;
    this.vel = 0;
    this.stiff = stiffness;
    this.inView = false;
    new IntersectionObserver(
      (es) => {
        this.inView = es[0].isIntersecting;
      },
      { rootMargin }
    ).observe(section);
  }
  read() {
    const r = this.section.getBoundingClientRect();
    const track = r.height - innerHeight;
    if (track <= 0) return;
    this.target = Math.min(Math.max(-r.top / track, 0), 1);
  }
  update(dt) {
    this.read();
    const damp = 2 * Math.sqrt(this.stiff);
    const acc = (this.target - this.p) * this.stiff - this.vel * damp;
    this.vel += acc * dt;
    this.p += this.vel * dt;
    if (this.p < 0) {
      this.p = 0;
      this.vel = 0;
    }
    if (this.p > 1) {
      this.p = 1;
      this.vel = 0;
    }
    return this.p;
  }
};
var beat = (p, a, b) => Math.min(Math.max((p - a) / (b - a), 0), 1);
var easeInOut = (t) => t * t * (3 - 2 * t);
var easeOut = (t) => 1 - Math.pow(1 - t, 3);

// source-references/Ghost-Rider--main/js/atmos.js
var FRAG4 = `#version 300 es
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform float u_p;          /* chapter progress 0..1        */
uniform float u_blast;      /* 1 \u2192 0 after a story beat     */
uniform float u_blastAt;    /* time the blast was fired     */

in vec2 v_uv;
out vec4 outColor;

${NOISE_GLSL}

vec3 fireRamp(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(vec3(0.02, 0.005, 0.0), vec3(0.30, 0.045, 0.01), smoothstep(0.00, 0.28, x));
  c = mix(c, vec3(0.80, 0.19, 0.02), smoothstep(0.25, 0.55, x));
  c = mix(c, vec3(1.00, 0.50, 0.09), smoothstep(0.52, 0.80, x));
  c = mix(c, vec3(1.00, 0.86, 0.56), smoothstep(0.78, 1.00, x));
  return c;
}

void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  vec2 pa = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  /* the world wakes as the chapter deepens, then settles */
  float rise = smoothstep(0.0, 0.35, u_p);
  float life = 0.45 + 0.55 * rise;

  /* \u2500\u2500 heat distortion: warps the fire and smoke, not the page \u2500\u2500 */
  vec2 warp = vec2(
    fbm3(pa * 4.0 + vec2(t * 0.7, -t * 1.1)),
    fbm3(pa * 4.0 + vec2(5.7, -t * 1.4))
  ) - 0.5;
  float edgeNear = 1.0 - smoothstep(0.0, 0.42, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
  vec2 duv = uv + warp * (0.010 + 0.014 * u_blast) * (0.35 + 0.65 * edgeNear);
  vec2 dpa = vec2(duv.x * aspect, duv.y);

  /* \u2500\u2500 hellfire creeping in from the edges \u2014 a rim, not a blaze \u2500\u2500 */
  float edge = min(min(duv.x, 1.0 - duv.x) * 1.25, min(duv.y * 0.85, (1.0 - duv.y) * 1.5));
  float band = smoothstep(0.17, 0.0, edge);
  float flame = fbm(vec2(dpa.x * 2.6, dpa.y * 1.5 - t * 1.5));
  flame = flame * 0.65 + 0.35 * fbm3(vec2(dpa.x * 5.5, dpa.y * 2.6 - t * 2.6));
  float heat = pow(clamp(flame * band * 1.7, 0.0, 1.0), 2.1) * life;
  vec3 col = fireRamp(heat) * 0.30;

  /* \u2500\u2500 thin smoke moving across the scene \u2500\u2500 */
  float smoke = fbm3(dpa * 1.5 + vec2(t * 0.05, -t * 0.03))
              + 0.5 * fbm3(dpa * 3.2 + vec2(-t * 0.07, t * 0.02));
  col += vec3(0.030, 0.022, 0.019) * smoke * (0.5 + 0.5 * rise);

  /* \u2500\u2500 embers rising \u2500\u2500 */
  vec2 eg = vec2(duv.x * 34.0 * aspect, duv.y * 20.0 - t * 1.15);
  float em = step(0.9968, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 3.4 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.47, 0.14) * em * tw * 0.55 * life * smoothstep(1.0, 0.15, duv.y);

  /* \u2500\u2500 slower glowing ash drifting sideways \u2500\u2500 */
  vec2 ag = vec2(duv.x * 13.0 * aspect + t * 0.16, duv.y * 8.5 - t * 0.28);
  float ash = step(0.9955, vnoise(floor(ag) + 0.5));
  float atw = 0.45 + 0.55 * sin(t * 1.5 + hash21(floor(ag)) * 27.0);
  col += vec3(1.0, 0.62, 0.28) * ash * atw * 0.3 * life;

  /* \u2500\u2500 light flashes reflecting off the flames \u2500\u2500 */
  float flick = pow(max(vnoise(vec2(t * 0.55, 3.7)), 0.0), 6.0);
  col += vec3(0.14, 0.045, 0.012) * flick * band * life;

  /* \u2500\u2500 blast: a shockwave that lights the world, then fades \u2500\u2500 */
  if (u_blast > 0.001) {
    float age = max(t - u_blastAt, 0.0);
    vec2 c = (duv - vec2(0.5, 0.48)) * vec2(aspect, 1.0);
    float d = length(c);
    float ring = exp(-pow((d - age * 0.85) / 0.10, 2.0));
    col += vec3(1.0, 0.42, 0.11) * ring * u_blast * 0.85;
    col += vec3(0.55, 0.15, 0.03) * u_blast * 0.25 * (1.0 - smoothstep(0.0, 1.2, d));

    /* sparks scattering with the wave */
    vec2 sg = vec2(duv.x * 70.0 * aspect, duv.y * 42.0 - age * 22.0);
    float sp = step(0.9955, vnoise(floor(sg) + 0.5));
    col += vec3(1.0, 0.74, 0.4) * sp * u_blast * 1.3 * smoothstep(0.9, 0.1, abs(d - age * 0.85));
  }

  /* the centre of the stage stays clear \u2014 the images own it */
  vec2 vc = (uv - vec2(0.5, 0.5)) * vec2(aspect, 1.15);
  col *= 0.14 + 0.86 * smoothstep(0.26, 0.98, length(vc));

  outColor = vec4(col, 1.0);
}`;
var Atmos = class {
  constructor(canvas) {
    this.canvas = canvas;
    this.dead = false;
    this.p = 0;
    this.blast = 0;
    this.blastAt = -99;
    const gl = this.gl = createGL(canvas, { alpha: false });
    if (!gl) {
      this.dead = true;
      return;
    }
    this.prog = buildProgram(gl, QUAD_VERT, FRAG4);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {};
    for (const n of ["u_res", "u_time", "u_p", "u_blast", "u_blastAt"]) {
      this.u[n] = gl.getUniformLocation(this.prog, n);
    }
    this.resize();
  }
  resize() {
    if (this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }
  /* fire a shockwave — used at story beats */
  pulse(time) {
    this.blast = 1;
    this.blastAt = time;
  }
  update(dt, time, progress) {
    if (this.dead) return;
    this.p = progress;
    if (this.blast > 0) this.blast = Math.max(this.blast - dt * 0.75, 0);
    const { gl, u } = this;
    gl.useProgram(this.prog);
    gl.uniform2f(u.u_res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_p, this.p);
    gl.uniform1f(u.u_blast, this.blast);
    gl.uniform1f(u.u_blastAt, this.blastAt);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
};

// source-references/Ghost-Rider--main/js/bike.js
var VIDEOS = {
  transition: { src: "assets/video/bike-transition.mp4", fps: 30, duration: 13.17 },
  showcase: { src: "assets/video/bike-showcase.mp4", fps: 24, duration: 8 }
};
var BEATS = {
  approach: { a: 0, b: 0.34 },
  ignition: { a: 0.34, b: 0.44 },
  showcase: { a: 0.44, b: 1 }
};
var SPECS = [
  { k: "Hell Cycle", v: "Not built. Claimed. Whatever he touches becomes the machine." },
  { k: "Engine", v: "Burns hellfire, never fuel. It has never once been refuelled." },
  { k: "Wheels", v: "Leave the road on fire. Climb sheer walls. Cross open water." },
  { k: "Frame", v: "Reforged from the vehicle he takes \u2014 chrome drawn over bone." },
  { k: "Chain", v: "Coiled at the flank. It lengthens, it burns, it obeys." },
  { k: "Fire", v: "Ignition on command. A trail that keeps burning long after." },
  { k: "Supernatural", v: "Answers to no physics. Cannot be outrun, only outlived." },
  { k: "Signature", v: "Two rings of flame in the dark, and the smell of scorched air." }
];
var Bike = class {
  constructor(section) {
    this.section = section;
    this.spring = new SpringProgress(section);
    this.approachEl = section.querySelector("#bk-approach");
    this.showcaseEl = section.querySelector("#bk-showcase");
    this.flash = section.querySelector("#bk-flash");
    this.head = section.querySelector(".bk-head");
    this.specWrap = section.querySelector("#bk-specs");
    this.media = {};
    this.mount("transition", this.approachEl);
    this.mount("showcase", this.showcaseEl);
    this.buildSpecs();
    this.atmos = null;
    try {
      const c = section.querySelector("#bk-atmos");
      if (c) {
        this.atmos = new Atmos(c);
        if (this.atmos.dead) this.atmos = null;
      }
    } catch (e) {
      console.warn("bike atmos failed", e);
    }
    this.t = 0;
    this.fired = false;
  }
  /* the single seam where footage arrives */
  async mount(key, host) {
    const cfg = VIDEOS[key];
    const slot = { cfg, video: null, ready: false, duration: cfg.duration };
    this.media[key] = slot;
    if (!host) return;
    if (!cfg.src) {
      host.classList.add("is-awaiting");
      return;
    }
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.autoplay = false;
    v.loop = false;
    try {
      const r = await fetch(cfg.src);
      v.src = URL.createObjectURL(await r.blob());
    } catch {
      v.src = cfg.src;
    }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 6e3);
    });
    host.appendChild(v);
    slot.video = v;
    slot.duration = v.duration || cfg.duration;
    slot.ready = v.readyState >= 2;
    if (slot.ready) v.currentTime = 1e-3;
  }
  buildSpecs() {
    if (!this.specWrap) return;
    this.specWrap.innerHTML = "";
    this.specEls = SPECS.map((s, i) => {
      const el = document.createElement("li");
      el.className = "bk-spec";
      el.innerHTML = `<span class="bk-spec-no">${String(i + 1).padStart(2, "0")}</span><span class="bk-spec-k">${s.k}</span><span class="bk-spec-v">${s.v}</span>`;
      this.specWrap.appendChild(el);
      return el;
    });
  }
  /* frame-accurate scrub; only seeks once the last one has landed */
  scrub(key, s) {
    const slot = this.media[key];
    if (!slot || !slot.ready || !slot.video || slot.video.seeking) return;
    const want = s * Math.max(slot.duration - 0.05, 0);
    if (Math.abs(want - slot.video.currentTime) > 1 / slot.cfg.fps) {
      slot.video.currentTime = want;
    }
  }
  resize() {
    this.atmos?.resize();
  }
  update(dt) {
    const p = this.spring.update(dt);
    if (!this.spring.inView) return;
    this.t += dt;
    const ap = beat(p, BEATS.approach.a, BEATS.approach.b);
    const apOut = 1 - easeInOut(beat(p, 0.3, 0.4));
    this.approachEl.style.opacity = (easeInOut(Math.min(beat(p, 0, 0.05), 1)) * apOut).toFixed(3);
    this.approachEl.style.visibility = apOut > 1e-3 ? "visible" : "hidden";
    this.scrub("transition", ap);
    const ig = beat(p, BEATS.ignition.a, BEATS.ignition.b);
    const flare = Math.sin(Math.PI * ig) ** 1.6;
    if (this.flash) this.flash.style.opacity = (flare * 0.55).toFixed(3);
    if (ig > 0.04 && ig < 0.9 && !this.fired) {
      this.atmos?.pulse(this.t);
      this.fired = true;
    } else if (ig <= 0.02 || ig >= 0.95) {
      this.fired = false;
    }
    const shIn = easeInOut(beat(p, 0.4, 0.5));
    this.showcaseEl.style.opacity = shIn.toFixed(3);
    this.showcaseEl.style.visibility = shIn > 1e-3 ? "visible" : "hidden";
    const sh = beat(p, BEATS.showcase.a, BEATS.showcase.b);
    this.scrub("showcase", sh);
    if (this.head) {
      this.head.style.opacity = (1 - easeInOut(beat(p, 0.16, 0.32))).toFixed(3);
    }
    this.layoutSpecs(p);
    this.atmos?.update(dt, this.t, p);
  }
  /* specifications surface one at a time, never all at once */
  layoutSpecs(p) {
    if (!this.specEls) return;
    const START = 0.5, END = 0.98;
    const span = (END - START) / SPECS.length;
    this.specEls.forEach((el, i) => {
      const a = START + i * span;
      const inR = easeOut(beat(p, a, a + span * 0.3));
      const outR = 1 - easeInOut(beat(p, a + span * 0.82, a + span * 1.06));
      const o = Math.min(inR, outR);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - inR) * 20).toFixed(1)}px, 0)`;
      el.style.filter = `blur(${((1 - o) * 5).toFixed(1)}px)`;
    });
  }
};

// source-references/Ghost-Rider--main/js/becoming.js
var BEATS2 = {
  frames: { a: 0, b: 0.22 },
  row: { a: 0.22, b: 0.44 },
  title: { a: 0.42, b: 0.55 },
  media: { a: 0.54, b: 1 }
};
var IMAGES = [
  { src: "assets/img/scenes/scene-01.jpg" },
  { src: "assets/img/scenes/scene-02.jpg" },
  { src: "assets/img/scenes/scene-03.jpg" },
  { src: "assets/img/scenes/scene-04.jpg" },
  { src: "assets/img/scenes/scene-05.jpg" },
  { src: "assets/img/scenes/scene-06.jpg" },
  /* Image 7 arrived as a saved web page, not an image file — drop
     the real file in as scene-07.jpg and set the src below. */
  { src: null },
  { src: "assets/img/scenes/scene-08.jpg" }
];
var MEDIA = {
  videoSrc: "assets/video/transform.mp4",
  fps: 30,
  duration: 21,
  /* replaced by the real duration  */
  zoom: 1
};
var TRAIN = [
  { x: 26, y: 24, depth: 0.9 },
  { x: 74, y: 64, depth: 1 },
  { x: 122, y: 104, depth: 1.08 },
  { x: 170, y: 144, depth: 1.18 }
];
var TRAVEL = { x: -178, y: -166 };
var easeInOut2 = (t) => t * t * (3 - 2 * t);
var easeOut2 = (t) => 1 - Math.pow(1 - t, 3);
var clamp01 = (v) => Math.min(Math.max(v, 0), 1);
var Becoming = class {
  constructor(section) {
    this.section = section;
    this.pin = section.querySelector(".bec-pin");
    this.train = section.querySelector("#bec-train");
    this.rowWrap = section.querySelector("#bec-row-wrap");
    this.row = section.querySelector("#bec-row");
    this.buildFrames();
    this.framePairs = [...section.querySelectorAll("#bec-train .bec-frame")].map((el, i) => ({ el, cfg: TRAIN[i] })).filter((p) => p.cfg);
    this.cards = [...section.querySelectorAll(".bec-card")];
    this.atmos = null;
    try {
      const c = section.querySelector("#bec-atmos");
      if (c) {
        this.atmos = new Atmos(c);
        if (this.atmos.dead) this.atmos = null;
      }
    } catch (e) {
      console.warn("atmos failed", e);
    }
    this.lastBeat = -1;
    this.title = section.querySelector("#bec-title");
    this.media = section.querySelector("#bec-media");
    this.video = section.querySelector("#bec-video");
    this.videoReady = false;
    this.duration = MEDIA.duration;
    this.mountVideo();
    this.p = 0;
    this.targetP = 0;
    this.pVel = 0;
    this.cursor = { x: 0.5, y: 0.5 };
    this.cursorTarget = { x: 0.5, y: 0.5 };
    this.inView = false;
    new IntersectionObserver(
      (es) => {
        this.inView = es[0].isIntersecting;
      },
      { rootMargin: "20% 0px" }
    ).observe(section);
    addEventListener("pointermove", (e) => {
      this.cursorTarget.x = e.clientX / innerWidth;
      this.cursorTarget.y = e.clientY / innerHeight;
    });
  }
  /* ── frames are generated from IMAGES, in sequence ── */
  buildFrames() {
    this.train.innerHTML = "";
    this.row.innerHTML = "";
    IMAGES.forEach((item, i) => {
      const diagonal = i < TRAIN.length;
      const el = document.createElement("figure");
      el.className = diagonal ? "bec-frame" : "bec-card";
      el.dataset.index = String(i + 1);
      el.appendChild(this.makeMedia(item, i));
      (diagonal ? this.train : this.row).appendChild(el);
    });
  }
  /* the single seam where imagery arrives */
  makeMedia(item, i) {
    const host = document.createElement("div");
    host.className = "bec-media";
    if (!item.src) {
      host.classList.add("is-empty");
      return host;
    }
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    host.appendChild(img);
    return host;
  }
  /* blob-load so every scrub seek hits local memory; never autoplays */
  async mountVideo() {
    const v = this.video;
    if (!v || !MEDIA.videoSrc) return;
    v.loop = false;
    v.autoplay = false;
    try {
      const r = await fetch(MEDIA.videoSrc);
      v.src = URL.createObjectURL(await r.blob());
    } catch {
      v.src = MEDIA.videoSrc;
    }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 6e3);
    });
    this.duration = v.duration || MEDIA.duration;
    this.videoReady = v.readyState >= 2;
    this.applyFraming();
    if (this.videoReady) v.currentTime = 1e-3;
  }
  resize() {
    this.atmos?.resize();
    this.applyFraming();
  }
  /* cover fills the viewport; `zoom` trims or eases the crop without
     ever stretching the frame. Tune: SOV.becoming.setZoom(0.9) */
  applyFraming() {
    if (!this.video) return;
    const z = Math.max(MEDIA.zoom, 0.5);
    this.video.style.transform = z === 1 ? "" : `scale(${z})`;
    this.video.style.objectFit = z < 1 ? "contain" : "cover";
  }
  setZoom(z) {
    MEDIA.zoom = z;
    this.applyFraming();
  }
  readScroll() {
    const r = this.section.getBoundingClientRect();
    const track = r.height - innerHeight;
    if (track <= 0) return;
    this.targetP = clamp01(-r.top / track);
  }
  update(dt) {
    this.readScroll();
    if (!this.inView) return;
    const stiff = 30;
    const damp = 2 * Math.sqrt(stiff);
    const acc = (this.targetP - this.p) * stiff - this.pVel * damp;
    this.pVel += acc * dt;
    this.p += this.pVel * dt;
    if (this.p < 0) {
      this.p = 0;
      this.pVel = 0;
    }
    if (this.p > 1) {
      this.p = 1;
      this.pVel = 0;
    }
    const ck = 1 - Math.exp(-dt * 5);
    this.cursor.x += (this.cursorTarget.x - this.cursor.x) * ck;
    this.cursor.y += (this.cursorTarget.y - this.cursor.y) * ck;
    this.layoutFrames();
    this.layoutRow();
    this.layoutTitle();
    this.layoutMedia();
    this.layoutChains();
    this.driveAtmos(dt);
  }
  local(beat2) {
    return clamp01((this.p - beat2.a) / (beat2.b - beat2.a));
  }
  layoutFrames() {
    const lp = this.local(BEATS2.frames);
    const s = easeInOut2(lp);
    const px = (this.cursor.x - 0.5) * -1.2;
    const py = (this.cursor.y - 0.5) * -1;
    const gone = lp >= 1;
    this.train.style.visibility = gone ? "hidden" : "visible";
    if (gone) return;
    for (const { el, cfg } of this.framePairs) {
      const x = cfg.x + TRAVEL.x * s * cfg.depth + px * cfg.depth;
      const y = cfg.y + TRAVEL.y * s * cfg.depth + py * cfg.depth;
      const scale = 0.94 + 0.1 * (cfg.depth - 0.9);
      el.style.transform = `translate3d(${x.toFixed(2)}vw, ${y.toFixed(2)}vh, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    }
  }
  /* a single aligned row sweeping left → right across the middle;
     cards lift and brighten as they cross the centre of frame */
  layoutRow() {
    const lp = this.local(BEATS2.row);
    if (lp <= 0 || lp >= 1) {
      this.rowWrap.style.visibility = "hidden";
      return;
    }
    this.rowWrap.style.visibility = "visible";
    const rowW = this.row.offsetWidth || innerWidth;
    const start = -rowW - 40;
    const end = innerWidth + 40;
    const s = easeInOut2(lp);
    const x = start + (end - start) * s;
    const py = (this.cursor.y - 0.5) * -12;
    this.row.style.transform = `translate3d(${x.toFixed(2)}px, ${py.toFixed(1)}px, 0)`;
    const mid = innerWidth / 2;
    for (const card of this.cards) {
      const c = x + card.offsetLeft + card.offsetWidth / 2;
      const d = Math.min(Math.abs(c - mid) / (innerWidth * 0.62), 1);
      const focus = 1 - d * d;
      card.style.transform = `translateY(${(-10 * focus).toFixed(1)}px) scale(${(0.95 + 0.05 * focus).toFixed(3)})`;
      card.style.opacity = (0.5 + 0.5 * focus).toFixed(3);
    }
  }
  /* heavy burning chains: one swings in over the diagonal, one
     slides across as the row passes, then both leave the dark */
  layoutChains() {
    if (!this.swing) {
      this.swing = this.section.querySelector(".bec-chain--swing");
      this.slide = this.section.querySelector(".bec-chain--slide");
    }
    const p = this.p;
    if (this.swing) {
      const s = clamp01((p - 0.02) / 0.16);
      const out = 1 - clamp01((p - 0.19) / 0.07);
      const vis = Math.min(easeOut2(s), out);
      this.swing.style.opacity = (vis * 0.34).toFixed(3);
      const ang = Math.sin(this.t * 0.5) * 3.4 * vis;
      this.swing.style.transform = `translate3d(0, ${(-32 + 32 * easeOut2(s)).toFixed(1)}vh, 0) rotate(${ang.toFixed(2)}deg)`;
    }
    if (this.slide) {
      const s = clamp01((p - 0.24) / 0.2);
      const vis = Math.sin(Math.PI * clamp01(s)) ** 0.8;
      this.slide.style.opacity = (vis * 0.3).toFixed(3);
      this.slide.style.transform = `translate3d(${(-30 + 150 * s).toFixed(1)}vw, 0, 0) rotate(9deg)`;
    }
  }
  /* the world escalates with progress; beats fire a shockwave */
  driveAtmos(dt) {
    if (!this.atmos) return;
    this.t = (this.t || 0) + dt;
    const marks = [BEATS2.row.a, BEATS2.title.a, BEATS2.media.a];
    const idx = marks.findIndex((m) => Math.abs(this.p - m) < 6e-3);
    if (idx !== -1 && idx !== this.lastBeat) {
      this.atmos.pulse(this.t);
      this.lastBeat = idx;
    } else if (idx === -1) {
      this.lastBeat = -1;
    }
    this.atmos.update(dt, this.t, this.p);
  }
  layoutTitle() {
    const lp = this.local(BEATS2.title);
    if (lp <= 0 || lp >= 1) {
      this.title.style.opacity = 0;
      return;
    }
    const inR = clamp01(lp / 0.35);
    const outR = clamp01((1 - lp) / 0.25);
    const o = easeInOut2(Math.min(inR, outR));
    this.title.style.opacity = o.toFixed(3);
    this.title.style.filter = `blur(${((1 - o) * 6).toFixed(1)}px)`;
    const track = 0.34 + lp * 0.06;
    this.title.querySelector(".bt-name").style.letterSpacing = `${track.toFixed(3)}em`;
  }
  layoutMedia() {
    const lp = this.local(BEATS2.media);
    if (lp <= 0) {
      this.media.style.opacity = 0;
      this.media.style.visibility = "hidden";
      return;
    }
    this.media.style.visibility = "visible";
    const enter = easeInOut2(clamp01(lp / 0.07));
    this.media.style.opacity = enter.toFixed(3);
    const scrub = clamp01((lp - 0.07) / 0.9);
    if (this.videoReady && this.video && !this.video.seeking) {
      const want = scrub * Math.max(this.duration - 0.05, 0);
      if (Math.abs(want - this.video.currentTime) > 1 / MEDIA.fps) {
        this.video.currentTime = want;
      }
    }
  }
};

// source-references/Ghost-Rider--main/js/gallery.js
var ARCHIVE = [
  { id: "arc-01", title: "The Contract", kind: "Character", src: "assets/img/archive/arc-01.jpg" },
  { id: "arc-02", title: "Night Rider", kind: "Bike", src: "assets/img/archive/arc-02.jpg" },
  { id: "arc-03", title: "The Chain", kind: "Weapon", src: "assets/img/archive/arc-03.jpg" },
  { id: "arc-04", title: "Penance", kind: "Character", src: "assets/img/archive/arc-04.jpg" },
  { id: "arc-05", title: "Asphalt", kind: "Bike", src: "assets/img/archive/arc-05.jpg" },
  { id: "arc-06", title: "Hellfire", kind: "Fire", src: "assets/img/archive/arc-06.jpg" },
  { id: "arc-07", title: "The Shotgun", kind: "Weapon", src: "assets/img/archive/arc-07.jpg" },
  { id: "arc-08", title: "Crossroads", kind: "Moment", src: "assets/img/archive/arc-08.jpg" },
  { id: "arc-09", title: "The Burning", kind: "Fire", src: "assets/img/archive/arc-09.jpg" }
];
var MOTION = [
  { dir: 1, speed: 24 },
  /* left   — travels up   */
  { dir: -1, speed: 20 },
  /* middle — travels down */
  { dir: 1, speed: 28 }
  /* right  — travels up   */
];
var columnsFor = (w) => w <= 720 ? 2 : 3;
var FRAG5 = `#version 300 es
precision highp float;
uniform vec2  u_res;
uniform float u_time;
uniform float u_focus;      /* rises while a scene is open */
in vec2 v_uv;
out vec4 outColor;
${NOISE_GLSL}
void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  vec2 pa = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  /* hellfire pooling along the floor of the frame */
  float floorGlow = exp(-pow(uv.y / 0.42, 2.0)) * (0.85 + 0.15 * sin(t * 0.6));
  vec3 col = vec3(0.34, 0.075, 0.016) * floorGlow * (0.55 + 0.45 * u_focus);

  /* slow smoke, heat-shifted so it never sits still */
  float sm = fbm3(pa * 1.5 + vec2(t * 0.035, -t * 0.055))
           + 0.5 * fbm3(pa * 3.4 + vec2(-t * 0.06, t * 0.028));
  col += vec3(0.055, 0.042, 0.035) * sm * 0.5;

  /* embers drifting up through the wall */
  vec2 eg = vec2(uv.x * 30.0 * aspect, uv.y * 18.0 - t * 0.9);
  float em = step(0.9972, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 3.2 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.46, 0.14) * em * tw * 0.5 * smoothstep(0.95, 0.1, uv.y);

  /* a breath of light that sweeps the wall */
  float sweep = smoothstep(0.35, 0.0, abs(uv.x - fract(t * 0.045)));
  col += vec3(0.10, 0.035, 0.012) * sweep * 0.5;

  vec2 vc = (uv - 0.5) * vec2(aspect, 1.1);
  col *= 1.0 - smoothstep(0.55, 1.25, length(vc)) * 0.8;

  outColor = vec4(col, 1.0);
}`;
var Gallery = class {
  constructor(section, { onAdvance } = {}) {
    this.section = section;
    this.wall = section.querySelector("#gw-wall");
    this.onAdvance = onAdvance || (() => {
    });
    this.cols = [];
    this.colCount = 0;
    this.speedMul = 1;
    this.speedTarget = 1;
    this.focus = 0;
    this.selecting = false;
    this.inView = false;
    this.build();
    this.initAmbient();
    new IntersectionObserver((es) => {
      this.inView = es[0].isIntersecting;
      if (this.inView) this.section.classList.add("live");
    }, { rootMargin: "10% 0px" }).observe(section);
  }
  /* ── build the wall from data; rebuilt only on breakpoint change ── */
  build() {
    const n = columnsFor(innerWidth);
    if (n === this.colCount) return;
    this.colCount = n;
    this.wall.innerHTML = "";
    this.cols = [];
    const buckets = Array.from({ length: n }, () => []);
    ARCHIVE.forEach((item, i) => buckets[i % n].push(item));
    buckets.forEach((items, ci) => {
      const col = document.createElement("div");
      col.className = "gw-col";
      const track = document.createElement("div");
      track.className = "gw-track";
      col.appendChild(track);
      this.wall.appendChild(col);
      const motion = MOTION[ci % MOTION.length];
      this.cols.push({ el: col, track, items, motion, offset: Math.random() * 400, cycle: 1, perSet: items.length });
    });
    this.fill();
  }
  /* enough duplicate sets that the wrap point is always off-screen */
  fill() {
    const colH = this.wall.clientHeight || innerHeight;
    for (const c of this.cols) {
      c.track.innerHTML = "";
      c.items.forEach((item, i) => c.track.appendChild(this.makeCard(item, i)));
      const setH = c.track.scrollHeight || colH;
      const repeats = Math.max(3, Math.ceil(colH * 2 / setH) + 1);
      for (let r = 1; r < repeats; r++) {
        c.items.forEach((item, i) => c.track.appendChild(this.makeCard(item, i)));
      }
      const kids = c.track.children;
      c.cycle = kids[c.perSet] ? kids[c.perSet].offsetTop : setH;
    }
  }
  makeCard(item, i) {
    const el = document.createElement("figure");
    el.className = "gw-card";
    el.dataset.id = item.id;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `${item.title} \u2014 enter the next chapter`);
    el.innerHTML = `
      <div class="gc-media"></div>
      <div class="gc-sheen" aria-hidden="true"></div>
      <figcaption class="gc-meta">
        <span class="gc-kind">${item.kind}</span>
        <span class="gc-title">${item.title}</span>
      </figcaption>
      <span class="gc-no" aria-hidden="true">${String(ARCHIVE.indexOf(item) + 1).padStart(2, "0")}</span>`;
    this.mountMedia(el.querySelector(".gc-media"), item);
    const go = () => this.select(el, item);
    el.addEventListener("click", go);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
    const cur = document.querySelector("#cursor");
    el.addEventListener("pointerenter", () => cur?.classList.add("on-stage"));
    el.addEventListener("pointerleave", () => cur?.classList.remove("on-stage"));
    return el;
  }
  /* the single seam where assets arrive — stills or clips */
  mountMedia(host, item) {
    if (!item.src) {
      host.classList.add("is-placeholder");
      return;
    }
    if (/\.(jpe?g|png|webp|avif|gif)$/i.test(item.src)) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      img.decoding = "async";
      host.appendChild(img);
      return;
    }
    const v = document.createElement("video");
    v.src = item.src;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = "metadata";
    if (item.poster) v.poster = item.poster;
    host.appendChild(v);
  }
  initAmbient() {
    const canvas = this.section.querySelector("#gw-ambient");
    const gl = this.gl = createGL(canvas, { alpha: false });
    if (!gl) return;
    this.canvas = canvas;
    this.prog = buildProgram(gl, QUAD_VERT, FRAG5);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {
      res: gl.getUniformLocation(this.prog, "u_res"),
      time: gl.getUniformLocation(this.prog, "u_time"),
      focus: gl.getUniformLocation(this.prog, "u_focus")
    };
    this.resize();
  }
  resize() {
    const had = this.colCount;
    this.build();
    if (had === this.colCount) this.fill();
    if (!this.gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }
  update(dt, time) {
    if (!this.inView) return;
    this.speedMul += (this.speedTarget - this.speedMul) * (1 - Math.exp(-dt * 3.2));
    this.focus += ((this.selecting ? 1 : 0) - this.focus) * (1 - Math.exp(-dt * 3));
    for (const c of this.cols) {
      c.offset += c.motion.dir * c.motion.speed * this.speedMul * dt;
      const y = -((c.offset % c.cycle + c.cycle) % c.cycle);
      c.track.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    }
    if (this.gl) {
      const gl = this.gl;
      gl.useProgram(this.prog);
      gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
      gl.uniform1f(this.u.time, time);
      gl.uniform1f(this.u.focus, this.focus);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
  /* ── choosing a scene: the card ignites, the wall settles around
        it, and the story moves on. No modal, no overlay. ── */
  select(cardEl, item) {
    if (this.selecting) return;
    this.selecting = true;
    this.speedTarget = 0.1;
    this.section.classList.add("choosing");
    cardEl.classList.add("is-chosen");
    const g = window.gsap;
    if (g) {
      g.fromTo(
        cardEl,
        { scale: 1 },
        { scale: 1.06, duration: 0.75, ease: "power2.out", overwrite: "auto" }
      );
    }
    setTimeout(() => this.onAdvance(item, cardEl), 380);
    setTimeout(() => this.release(cardEl), 2800);
  }
  /* the archive returns to life behind the visitor */
  release(cardEl) {
    this.selecting = false;
    this.speedTarget = 1;
    this.section.classList.remove("choosing");
    cardEl.classList.remove("is-chosen");
    window.gsap?.set(cardEl, { clearProps: "transform" });
  }
};
function playTransition(nextEl, item) {
  const wipe = document.querySelector("#p5-wipe");
  const seam = wipe?.querySelector(".pw-seam");
  const veil = wipe?.querySelector(".pw-veil");
  const g = window.gsap;
  if (!wipe) return;
  wipe.classList.add("run");
  const done = () => {
    nextEl?.scrollIntoView({ behavior: "instant", block: "start" });
    setTimeout(() => {
      if (g) g.to(wipe, {
        opacity: 0,
        duration: 0.9,
        ease: "power2.inOut",
        onComplete: () => {
          wipe.classList.remove("run");
          wipe.style.opacity = "";
        }
      });
      else wipe.classList.remove("run");
    }, 420);
  };
  if (!g) {
    done();
    return;
  }
  g.set(wipe, { opacity: 1 });
  g.fromTo(seam, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.55, ease: "power3.in" });
  g.fromTo(veil, { scaleY: 0 }, { scaleY: 1, duration: 0.6, delay: 0.4, ease: "power2.inOut", onComplete: done });
  g.to(seam, { opacity: 0, duration: 0.4, delay: 0.55 });
}

// source-references/Ghost-Rider--main/js/film.js
var MEDIA2 = {
  src: "assets/video/judgement.mp4",
  duration: 28.4,
  /* replaced by the real duration */
  fps: 30
};
var BEATS3 = { in: 0.1, out: 0.9 };
var CAPTIONS = [
  { a: 0.06, b: 0.3, text: "Every soul keeps a ledger." },
  { a: 0.36, b: 0.6, text: "He has come to read yours." },
  { a: 0.66, b: 0.94, text: "Look into the fire. It remembers." }
];
var Film = class {
  constructor(section) {
    this.section = section;
    this.frame = section.querySelector("#film-frame");
    this.mediaHost = section.querySelector("#film-media");
    this.cap = section.querySelector("#film-cap");
    this.head = section.querySelector(".film-head");
    this.spring = new SpringProgress(section);
    this.video = null;
    this.ready = false;
    this.duration = MEDIA2.duration;
    this.mountMedia();
  }
  /* the single seam where the final asset arrives */
  async mountMedia() {
    if (!MEDIA2.src) {
      this.mediaHost.classList.add("is-placeholder");
      return;
    }
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.removeAttribute("autoplay");
    v.loop = false;
    try {
      const r = await fetch(MEDIA2.src);
      v.src = URL.createObjectURL(await r.blob());
    } catch {
      v.src = MEDIA2.src;
    }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 5e3);
    });
    this.mediaHost.appendChild(v);
    this.video = v;
    this.duration = v.duration || MEDIA2.duration;
    this.ready = v.readyState >= 2;
    if (this.ready) v.currentTime = 1e-3;
  }
  update(dt) {
    const p = this.spring.update(dt);
    if (!this.spring.inView) return;
    const enter = easeInOut(beat(p, 0, BEATS3.in));
    const leave = 1 - easeInOut(beat(p, BEATS3.out, 1));
    const presence = Math.min(enter, leave);
    this.frame.style.opacity = presence.toFixed(3);
    this.frame.style.transform = `translate3d(0, ${((1 - enter) * 26 - (1 - leave) * 18).toFixed(1)}px, 0) scale(${(0.945 + 0.055 * enter - (1 - leave) * 0.03).toFixed(3)})`;
    if (this.head) this.head.style.opacity = (enter * leave).toFixed(3);
    const s = beat(p, BEATS3.in, BEATS3.out);
    if (this.ready && this.video && !this.video.seeking) {
      const want = s * Math.max(this.duration - 0.05, 0);
      if (Math.abs(want - this.video.currentTime) > 1 / MEDIA2.fps) {
        this.video.currentTime = want;
      }
    }
    this.updateCaption(s);
  }
  updateCaption(s) {
    let active = null, o = 0;
    for (const c of CAPTIONS) {
      if (s <= c.a || s >= c.b) continue;
      const local = (s - c.a) / (c.b - c.a);
      o = easeInOut(Math.min(Math.min(local / 0.2, 1), Math.min((1 - local) / 0.2, 1)));
      active = c;
      break;
    }
    if (!active) {
      this.cap.style.opacity = 0;
      return;
    }
    if (this.cap.textContent !== active.text) this.cap.textContent = active.text;
    this.cap.style.opacity = o.toFixed(3);
    this.cap.style.transform = `translate3d(0, ${((1 - o) * 12).toFixed(1)}px, 0)`;
  }
};

// source-references/Ghost-Rider--main/js/frames.js
var SCENES = [
  {
    id: "fin-1",
    no: "01",
    title: "The Debt Comes Due",
    line: "It waited a lifetime. It waits no longer.",
    src: "assets/video/final/scene-01.mp4",
    focus: "50% 50%"
  },
  {
    id: "fin-2",
    no: "02",
    title: "Nothing Is Forgotten",
    line: "He carries every name he has ever burned.",
    src: "assets/video/final/scene-02.mp4",
    focus: "50% 50%"
  },
  {
    id: "fin-3",
    no: "03",
    title: "Look Away",
    line: "Those who don't never sleep the same.",
    src: "assets/video/final/scene-03.mp4",
    focus: "50% 50%"
  },
  {
    id: "fin-4",
    no: "04",
    title: "Ash and After",
    line: "Dawn finds the road empty. It always does.",
    src: "assets/video/final/scene-04.mp4",
    focus: "50% 50%"
  }
];
var ASSEMBLY_END = 0.88;
var STEP = ASSEMBLY_END / SCENES.length;
var RISE = 0.78;
var Frames = class {
  constructor(section, { footer } = {}) {
    this.section = section;
    this.row = section.querySelector("#ff-stack");
    this.dots = section.querySelector("#ff-dots");
    this.footer = footer || null;
    this.spring = new SpringProgress(section);
    this.items = [];
    this.footerShown = false;
    this.build();
  }
  build() {
    this.row.innerHTML = "";
    if (this.dots) this.dots.innerHTML = "";
    SCENES.forEach((scene) => {
      const el = document.createElement("figure");
      el.className = "vc-col";
      el.dataset.id = scene.id;
      el.innerHTML = `
        <div class="ff-media"></div>
        <div class="ff-overlay" aria-hidden="true"></div>
        <div class="vc-sheen" aria-hidden="true"></div>
        <figcaption class="vc-cap">
          <span class="vc-no">${scene.no}</span>
          <span class="vc-title">${scene.title}</span>
          <span class="vc-line">${scene.line}</span>
        </figcaption>
        <div class="vc-bar" aria-hidden="true"><span></span></div>`;
      this.mountMedia(el.querySelector(".ff-media"), scene);
      this.row.appendChild(el);
      const dot = document.createElement("span");
      dot.className = "ff-dot";
      this.dots?.appendChild(dot);
      this.items.push({ el, scene, dot, video: el.querySelector("video") || null, live: false });
    });
  }
  /* the single seam where final assets arrive */
  mountMedia(host, scene) {
    if (!scene.src) {
      host.classList.add("is-placeholder");
      return;
    }
    const v = document.createElement("video");
    v.src = scene.src;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("muted", "");
    if (scene.focus) v.style.objectPosition = scene.focus;
    if (scene.poster) v.poster = scene.poster;
    host.appendChild(v);
  }
  /* aim a panel's crop without touching the layout */
  setFocus(index, position) {
    const it = this.items[index - 1];
    if (!it) return;
    it.scene.focus = position;
    const v = it.el.querySelector("video");
    if (v) v.style.objectPosition = position;
  }
  update(dt) {
    const p = this.spring.update(dt);
    if (!this.spring.inView) {
      if (!this.suspended) {
        this.suspended = true;
        this.items.forEach((it) => it.video?.pause());
      }
      return;
    }
    if (this.suspended) {
      this.suspended = false;
      this.items.forEach((it) => {
        if (it.live) it.video?.play().catch(() => {
        });
      });
    }
    this.items.forEach((it, i) => {
      const a = i * STEP;
      const b = a + STEP * RISE;
      const r = easeOut(beat(p, a, b));
      it.el.style.opacity = r.toFixed(3);
      it.el.style.transform = `translate3d(0, ${((1 - r) * 13).toFixed(2)}%, 0) scaleY(${(0.965 + 0.035 * r).toFixed(3)})`;
      it.el.style.filter = `blur(${((1 - r) * 6).toFixed(1)}px)`;
      const played = beat(p, b, Math.min(a + STEP * 1.9, 1));
      it.el.querySelector(".vc-bar span").style.width = `${(played * 100).toFixed(1)}%`;
      const live = r > 0.85;
      if (live !== it.live) this.setLive(it, live);
    });
    this.revealFooter(p);
  }
  /* a panel plays from the moment it locks — and only then */
  setLive(it, live) {
    it.live = live;
    it.el.classList.toggle("is-live", live);
    it.dot?.classList.toggle("on", live);
    if (!it.video) return;
    if (live) it.video.play().catch(() => {
    });
    else {
      it.video.pause();
      it.video.currentTime = 0;
    }
  }
  /* the credits surface out of the finished composition */
  revealFooter(p) {
    if (!this.footer) return;
    const rise = easeInOut(beat(p, 0.9, 1));
    this.footer.style.setProperty("--emerge", rise.toFixed(3));
    if (rise > 0.02 && !this.footerShown) {
      this.footer.classList.add("emerging");
      this.footerShown = true;
    } else if (rise <= 0.02 && this.footerShown) {
      this.footer.classList.remove("emerging");
      this.footerShown = false;
    }
  }
};

// source-references/Ghost-Rider--main/js/main.js
var $ = (s) => document.querySelector(s);
var vidA = $("#vidA");
var vidB = $("#vidB");
var portrait = $("#portrait");
var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function ready(video) {
  return new Promise((res) => {
    if (video.readyState >= 3) return res();
    video.addEventListener("canplay", res, { once: true });
    setTimeout(res, 4e3);
  });
}
await Promise.all([
  portrait.complete ? Promise.resolve() : new Promise((r) => portrait.onload = r),
  ready(vidA),
  ready(vidB),
  document.fonts?.ready ?? Promise.resolve()
]);
var stage = null;
var ignition = null;
try {
  stage = new Stage($("#stage"), { vidA, vidB, portrait });
  if (stage.dead) stage = null;
} catch (e) {
  console.warn("stage failed", e);
}
if (stage && !reduced) {
  try {
    ignition = new Ignition($("#ignition"));
    if (ignition.dead) ignition = null;
  } catch (e) {
    console.warn("ignition failed", e);
  }
}
if (!ignition) $("#ignition").remove();
if (!stage) {
  const v = vidA;
  v.classList.remove("src-media");
  v.loop = true;
  Object.assign(v.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: "1",
    pointerEvents: "none"
  });
  $("#rig").appendChild(v);
  v.play().catch(() => {
  });
}
var LOOP_FADE = 0.9;
var loopState = { active: vidA, standby: vidB, fading: false };
function updateLoop() {
  const a = loopState.active;
  const dur = a.duration;
  if (!dur || !isFinite(dur)) return;
  const remain = dur - a.currentTime;
  if (!loopState.fading && remain <= LOOP_FADE + 0.05) {
    loopState.standby.currentTime = 0;
    loopState.standby.play().catch(() => {
    });
    loopState.fading = true;
  }
  let fade = 0;
  if (loopState.fading) {
    fade = Math.min(Math.max((LOOP_FADE + 0.05 - remain) / LOOP_FADE, 0), 1);
    if (fade >= 1 || a.ended) {
      const old = loopState.active;
      loopState.active = loopState.standby;
      loopState.standby = old;
      old.pause();
      loopState.fading = false;
      fade = 0;
    }
  }
  if (stage) stage.vidMix = loopState.active === vidA ? fade : 1 - fade;
}
var grainCanvas = $("#grain");
var gtx = grainCanvas.getContext("2d");
var gbuf = document.createElement("canvas");
var gbtx = gbuf.getContext("2d");
function sizeGrain() {
  grainCanvas.width = Math.ceil(innerWidth / 2);
  grainCanvas.height = Math.ceil(innerHeight / 2);
  gbuf.width = Math.ceil(innerWidth / 4);
  gbuf.height = Math.ceil(innerHeight / 4);
  gtx.imageSmoothingEnabled = false;
}
sizeGrain();
var grainTick = 0;
function drawGrain() {
  if (reduced || grainTick++ % 4) return;
  const img = gbtx.createImageData(gbuf.width, gbuf.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = Math.random() * 255 | 0;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  gbtx.putImageData(img, 0, 0);
  gtx.drawImage(gbuf, 0, 0, grainCanvas.width, grainCanvas.height);
}
var ride = null;
try {
  ride = new Ride($("#ride"), { reduced });
  if (ride.dead) ride = null;
} catch (e) {
  console.warn("ride failed", e);
}
var scrollUnlocked = false;
function unlockScroll() {
  if (scrollUnlocked) return;
  scrollUnlocked = true;
  document.body.classList.remove("locked");
  if (window.gsap) gsap.to("#cue", { opacity: 1, duration: 1.4, delay: 0.6 });
  else {
    const c = $("#cue");
    c.style.transition = "opacity 1.2s";
    c.style.opacity = 1;
  }
}
var intentUnlock = () => {
  if (scrollUnlocked) return;
  tl?.progress(1);
  unlockScroll();
};
["wheel", "touchmove", "keydown"].forEach((ev) => addEventListener(ev, intentUnlock, { once: true, passive: true }));
setTimeout(unlockScroll, 12e3);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && performance.now() > 9e3) unlockScroll();
});
var chapterEl = document.querySelector(".chapter");
function updateChapter() {
  if (!chapterEl) return;
  const top = (s) => $(s)?.getBoundingClientRect().top ?? Infinity;
  const half = innerHeight * 0.5;
  const label = top("#credits") <= half ? "Fin." : top("#frames") <= half ? "Ch. VI \u2014 The Final Scenes" : top("#phase5") <= half ? "Ch. V \u2014 Judgement" : top("#gallery") <= half ? "Ch. IV \u2014 The Archive" : top("#becoming") <= half ? "Ch. III \u2014 The Becoming" : top("#bike") <= half ? "Interlude \u2014 The Hell Cycle" : top("#ride") <= half ? "Ch. II \u2014 The Ride Through Hell" : "Ch. I \u2014 The Awakening";
  if (chapterEl.textContent !== label) chapterEl.textContent = label;
}
var bike = null;
try {
  bike = new Bike($("#bike"));
} catch (e) {
  console.warn("bike failed", e);
}
var becoming = null;
try {
  becoming = new Becoming($("#becoming"));
} catch (e) {
  console.warn("becoming failed", e);
}
var gallery = null;
try {
  gallery = new Gallery($("#gallery"), {
    onAdvance: (item) => playTransition($("#phase5"), item)
  });
} catch (e) {
  console.warn("gallery failed", e);
}
var film = null;
try {
  film = new Film($("#phase5"));
} catch (e) {
  console.warn("film failed", e);
}
var frames = null;
try {
  frames = new Frames($("#frames"), { footer: $("#credits") });
} catch (e) {
  console.warn("frames failed", e);
}
$("#cr-top")?.addEventListener("click", () => {
  scrollTo({ top: 0, behavior: "smooth" });
});
var crVideo = $("#cr-video");
if (crVideo) {
  new IntersectionObserver((es) => {
    if (es[0].isIntersecting) {
      crVideo.preload = "auto";
      crVideo.play().catch(() => {
      });
    } else {
      crVideo.pause();
    }
  }, { threshold: 0.05 }).observe($("#credits"));
}
if (matchMedia("(pointer: coarse)").matches) {
  const ht = document.querySelector("#hint .hint-text");
  if (ht) ht.innerHTML = "Press and hold the flame &mdash; meet the man beneath";
}
var cursorEl = $("#cursor");
var cursorSeen = false;
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  if (!cursorSeen) {
    cursorSeen = true;
    cursorEl.style.opacity = 1;
  }
  cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
});
addEventListener("pointerout", (e) => {
  if (!e.relatedTarget) {
    cursorEl.style.opacity = 0;
    cursorSeen = false;
  }
});
var fireAudio = new FireAudio();
var sndBtn = $("#sound-toggle");
sndBtn.addEventListener("click", () => {
  const on = sndBtn.getAttribute("aria-pressed") !== "true";
  sndBtn.setAttribute("aria-pressed", on);
  sndBtn.querySelector(".snd-state").textContent = on ? "On" : "Off";
  fireAudio.setEnabled(on);
});
function bindReveal() {
  if (!stage) return;
  let over = false;
  const enter = () => {
    over = true;
    stage.setHover(true);
    cursorEl.classList.add("on-stage");
    fireAudio.setHover(true);
  };
  const leave = () => {
    over = false;
    stage.setHover(false);
    cursorEl.classList.remove("on-stage");
    fireAudio.setHover(false);
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const p = stage.pointer(e);
    if (p.inside) stage.setCursor(p.lx, p.ly);
    if (p.inside && !over) enter();
    else if (!p.inside && over) leave();
  });
  addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    const p = stage.pointer(e);
    if (!p.inside) return;
    stage.setCursor(p.lx, p.ly);
    stage.setHover(true);
  });
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || !stage.hovering) return;
    const p = stage.pointer(e);
    stage.setCursor(p.lx, p.ly);
  });
  addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    stage.setHover(false);
  });
}
bindReveal();
var params = ignition ? ignition.params : null;
function startVideos() {
  vidA.play().catch(() => {
  });
}
function buildTimeline() {
  const tl2 = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  tl2.to(params, { embers: 0.8, duration: 1.1 }, 0.9);
  tl2.to(params, { intensity: 1, duration: 1.4, ease: "power2.in" }, 1.6);
  tl2.to(params, { spread: 1, duration: 2.5, ease: "power3.inOut" }, 1.6);
  tl2.to(params, { embers: 0, duration: 1 }, 2.4);
  tl2.call(startVideos, null, 2.8);
  tl2.set("#stage", { opacity: 1 }, 3.4);
  tl2.to(stage, { glow: 1, duration: 2.6, ease: "sine.out" }, 3.6);
  tl2.to(params, { burn: 1.3, duration: 2, ease: "power2.in" }, 4);
  tl2.to(params, { intensity: 0.35, duration: 1.6, ease: "sine.inOut" }, 4.4);
  tl2.to(".eyebrow", { opacity: 1, duration: 1.4 }, 4.8);
  tl2.fromTo(
    ".display span",
    { opacity: 0, y: 26, filter: "blur(10px)" },
    { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, stagger: 0.18, ease: "power3.out" },
    5
  );
  tl2.to(".rule", { width: "5.5rem", duration: 1.2, ease: "power2.out" }, 5.7);
  tl2.to(".sub", { opacity: 1, duration: 1.6 }, 5.9);
  tl2.to("#site-head", { opacity: 1, duration: 1.4, onStart: () => $("#site-head").classList.add("live") }, 6);
  tl2.to(".meta", { opacity: 1, duration: 1.4 }, 6.2);
  tl2.to("#hint", { opacity: 1, duration: 1.6 }, 7.2);
  tl2.call(() => {
    ignition?.destroy();
    ignition = null;
    $("#skip")?.classList.add("gone");
    unlockScroll();
  }, null, 6.4);
  return tl2;
}
var tl = null;
if (ignition && window.gsap) {
  tl = buildTimeline();
  const skip = $("#skip");
  gsap.to(skip, { opacity: 1, duration: 0.8, delay: 1.6 });
  skip.addEventListener("click", () => {
    if (!tl) return;
    skip.classList.add("gone");
    tl.seek(6.35, false);
  });
} else {
  $("#skip")?.classList.add("gone");
  startVideos();
  const show = (sel, delay, dur = 1.2) => {
    const els = document.querySelectorAll(sel);
    els.forEach((el) => {
      el.style.transition = `opacity ${dur}s ease ${delay}s`;
      requestAnimationFrame(() => el.style.opacity = 1);
    });
  };
  show("#stage", 0.2, 1.6);
  if (stage) {
    if (window.gsap) gsap.to(stage, { glow: 1, duration: 2.5, delay: 0.4 });
    else stage.glow = 1;
  }
  show(".eyebrow", 0.8);
  show(".display span", 1);
  show(".sub", 1.4);
  show("#site-head", 1.6);
  show(".meta", 1.8);
  show("#hint", 2.4);
  document.querySelector(".rule").style.width = "5.5rem";
  $("#site-head").classList.add("live");
  unlockScroll();
}
window.SOV = { tl, stage, ignition: () => ignition, params, loopState, ride, bike, becoming, gallery, film, frames };
if (tl && new URLSearchParams(location.search).has("hold")) tl.pause(0);
var last = performance.now();
var heroWasVisible = true;
function frame(now) {
  const dt = Math.min((now - last) / 1e3, 0.05);
  last = now;
  const t = now / 1e3;
  const heroVisible = scrollY < innerHeight;
  if (heroVisible !== heroWasVisible) {
    heroWasVisible = heroVisible;
    if (heroVisible) loopState.active.play().catch(() => {
    });
    else {
      vidA.pause();
      vidB.pause();
    }
  }
  if (heroVisible) {
    updateLoop();
    if (stage) {
      stage.update(dt);
      stage.render(t);
    }
    ignition?.render(t);
  }
  ride?.update(dt, t);
  bike?.update(dt);
  becoming?.update(dt);
  gallery?.update(dt, t);
  film?.update(dt);
  frames?.update(dt);
  updateChapter();
  drawGrain();
  fireAudio.update(dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
addEventListener("resize", () => {
  stage?.resize();
  ignition?.resize();
  ride?.resize();
  bike?.resize();
  becoming?.resize();
  gallery?.resize();
  sizeGrain();
});
//# sourceMappingURL=/p/Ghost-Rider--main/_build/module-index.html-0.js.map
