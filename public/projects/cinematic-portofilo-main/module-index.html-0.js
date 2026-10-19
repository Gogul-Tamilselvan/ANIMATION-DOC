// source-references/cinematic-portofilo-main/src/gl/renderer.js
function createGL(canvas, opts = {}) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
    ...opts
  });
  if (!gl) return null;
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return gl;
}
function compile(gl, type, src, label) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(`${label}: ${gl.getShaderInfoLog(s)}`);
  }
  return s;
}
function program(gl, vert, frag, label = "program") {
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vert, `${label} vert`));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag, `${label} frag`));
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(`${label} link: ${gl.getProgramInfoLog(p)}`);
  }
  const uniforms = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(p, i);
    uniforms[info.name] = gl.getUniformLocation(p, info.name);
    if (info.size > 1 && info.name.endsWith("[0]")) {
      const base = info.name.slice(0, -3);
      uniforms[base] = uniforms[info.name];
      for (let k = 1; k < info.size; k++) {
        uniforms[`${base}[${k}]`] = gl.getUniformLocation(p, `${base}[${k}]`);
      }
    }
  }
  return { p, u: uniforms };
}
function unitQuad(gl) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  return vao;
}
function texture(gl, { wrap = "clamp", filter = "linear" } = {}) {
  const t = gl.createTexture();
  const W = wrap === "repeat" ? gl.REPEAT : gl.CLAMP_TO_EDGE;
  const F = filter === "nearest" ? gl.NEAREST : gl.LINEAR;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, W);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, W);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, F);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, F);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([0, 0, 0, 0])
  );
  return t;
}
function upload(gl, tex, source, flipY = false) {
  const w = source.videoWidth ?? source.naturalWidth ?? source.width;
  const h = source.videoHeight ?? source.naturalHeight ?? source.height;
  if (!w || !h) return false;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipY);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  return true;
}
function bind(gl, tex, unit) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  return unit;
}
function loadImage(src) {
  return new Promise((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => rej(new Error(`image failed: ${src}`));
    i.src = src;
  });
}

// source-references/cinematic-portofilo-main/src/gl/shaders.js
var VERT = `#version 300 es
precision highp float;
layout(location=0) in vec2 aPos;          // unit quad 0..1
uniform vec4 uRect;                        // x, y, w, h in pixels
uniform vec2 uRes;
uniform vec4 uUV;                          // sub-rect in the source texture
uniform vec2 uSkew;                        // parallax / drift offset in pixels
out vec2 vUV;
out vec2 vLocal;
out vec2 vScreen;
void main(){
  vLocal = aPos;
  vUV = uUV.xy + aPos * uUV.zw;
  vec2 px = uRect.xy + aPos * uRect.zw + uSkew;
  vScreen = px / uRes;
  vec2 clip = vec2(px.x / uRes.x * 2.0 - 1.0, 1.0 - px.y / uRes.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
}`;
var FRAG_BG = `#version 300 es
precision highp float;
in vec2 vScreen;
uniform sampler2D uGrain;
uniform vec2 uRes;
uniform float uTime;
uniform float uEmber;      // 0..1 glow behind the type
uniform vec2  uEmberAt;    // normalised centre
uniform float uAspect;
out vec4 frag;

void main(){
  vec2 p = vScreen;
  float g = texture(uGrain, p * (uRes / 512.0) * 0.6 + vec2(uTime * 0.004, 0.0)).r;

  vec3 col = vec3(0.008, 0.008, 0.010);
  col += (g - 0.5) * 0.035;                       // mottled plate

  vec2 d = (p - uEmberAt) * vec2(uAspect, 1.0);
  float ember = exp(-dot(d, d) * 2.4);
  col += vec3(0.115, 0.012, 0.014) * ember * uEmber;

  vec2 v = (p - 0.5) * vec2(uAspect, 1.0);
  float vig = 1.0 - smoothstep(0.38, 1.15, length(v));
  col *= mix(0.35, 1.0, vig);

  frag = vec4(col, 1.0);
}`;
var FRAG_LETTER = `#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vLocal;
in vec2 vScreen;
uniform sampler2D uGlyph;
uniform sampler2D uGrunge;
uniform vec2  uGrungeScale;
uniform vec2  uGrungeOffset;
uniform vec3  uInk;
uniform float uOpacity;
uniform float uReveal;      // 0..1 dissolve
uniform float uSoften;      // simulated defocus while materialising
uniform float uEdgeLight;
uniform float uWear;        // how distressed the paint is
uniform float uWearGain;    // contrast of the wear pattern
out vec4 frag;

// Directional smear along the axis the letter is travelling. Blurring in x too
// would sample the NEIGHBOURING letter out of the shared atlas and ghost it into
// this one; a vertical-only smear is also the honest read of a rising object.
float glyph(vec2 uv, float r){
  if(r < 0.0002) return texture(uGlyph, uv).r;
  float a = texture(uGlyph, uv).r * 0.30;
  a += texture(uGlyph, uv + vec2(0.0,  r      )).r * 0.20;
  a += texture(uGlyph, uv + vec2(0.0, -r      )).r * 0.20;
  a += texture(uGlyph, uv + vec2(0.0,  r * 2.1)).r * 0.15;
  a += texture(uGlyph, uv + vec2(0.0, -r * 2.1)).r * 0.15;
  return a;
}

void main(){
  float cov = glyph(vUV, uSoften);
  if(cov <= 0.001) discard;

  // Two octaves of the same worn plate: a coarse one for blotching and abrasion,
  // a fine one for the scratches. Sampled in SCREEN space, so it reads as one
  // continuous distressed sheet lying across the whole wordmark.
  vec2 gu = vScreen * uGrungeScale + uGrungeOffset;
  float tex = texture(uGrunge, gu).r;
  float tex2 = texture(uGrunge, gu * 3.1 + vec2(0.37, 0.11)).r;
  float wear = mix(tex, tex2, 0.42);
  wear = clamp((wear - 0.5) * uWearGain + 0.5, 0.0, 1.0);

  // the artwork red is not flat: scratches drop it toward a dried oxblood, and
  // the untouched paint sits a little hotter than the base ink
  vec3 col = uInk * mix(1.0 - uWear, 1.0 + uWear * 0.30, wear);
  col = mix(col, uInk * vec3(0.42, 0.30, 0.30),
            smoothstep(0.30, 0.02, wear) * uWear * 1.2);

  // a hair of lift along the top of each stroke, as if lit from above
  float lift = smoothstep(0.0, 0.22, 1.0 - vLocal.y);
  col += uInk * lift * uEdgeLight * 0.28;

  // dissolve: threshold the texture so the letter emerges in flecks rather than
  // fading uniformly. n is the "appears last" field - low n surfaces first, so
  // the letter builds from its base upward through the worn grain.
  float n = wear * 0.55 + vLocal.y * 0.45;
  float m = clamp((uReveal * 1.4 - n) / 0.4, 0.0, 1.0);
  float a = cov * uOpacity * m;

  frag = vec4(col * a, a);
}`;
var FRAG_FIGURE = `#version 300 es
precision highp float;
in vec2 vUV;
in vec2 vLocal;
in vec2 vScreen;
uniform sampler2D uClip;      // packed video
uniform sampler2D uGrunge;
uniform sampler2D uMask;      // glyph coverage, when clipping into a letter
uniform vec4  uMaskUV;
uniform float uUseMask;
uniform float uOpacity;
uniform float uReveal;
uniform float uFeetFade;      // dissolve the floor contact into darkness
uniform float uTopFade;
uniform float uExposure;
uniform float uLift;          // shadow lift toward cool blue
uniform float uRimRed;        // bounce from the red typography
uniform float uContrast;
uniform float uDesat;
uniform vec2  uTexel;
uniform float uFloorY;        // frame-space start of the glossy-floor band
uniform vec2  uBand;          // wordmark cap-top / baseline in screen space
out vec4 frag;

// uv arrives in FRAME space (0..1 over the source video). That lets a figure be
// drawn on a quad that is not its own rectangle - which is exactly what putting
// a person inside a letter requires: the quad is the glyph, the sampling is his.
vec4 sampleClip(vec2 uv){
  if(uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  // colour occupies the left half, matte the right; inset by a texel so chroma
  // subsampling across the seam cannot bleed one into the other
  vec2 c = vec2(clamp(uv.x * 0.5, uTexel.x, 0.5 - uTexel.x), uv.y);
  vec3 col = texture(uClip, c).rgb;
  float a = texture(uClip, c + vec2(0.5, 0.0)).r;
  return vec4(col, a);
}

void main(){
  vec4 s = sampleClip(vUV);
  float a = s.a;
  if(a <= 0.004) discard;
  vec3 col = s.rgb / max(a, 0.06);        // undo premultiply before grading

  // --- grade -------------------------------------------------------------
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, 1.0 - uDesat);
  col = (col - 0.5) * uContrast + 0.5;
  col *= uExposure;
  col += vec3(0.010, 0.014, 0.030) * uLift * (1.0 - smoothstep(0.0, 0.5, l));

  // Red bounce from the wall of type behind him. Keyed off the MATTE, not the
  // quad, so it lands as a rim light on his actual silhouette - and gated to
  // the rows where the wordmark actually sits behind him. A red edge on his
  // shins, below the baseline where there is only blackness, reads as a fault.
  float edge = 1.0 - smoothstep(0.20, 0.90, s.a);
  float behindType = smoothstep(uBand.x - 0.04, uBand.x + 0.03, vScreen.y)
                   * (1.0 - smoothstep(uBand.y - 0.02, uBand.y + 0.05, vScreen.y));
  col += vec3(0.80, 0.10, 0.11) * uRimRed * edge * mix(0.12, 1.0, behindType);

  col = max(col, vec3(0.0));

  // --- coverage ----------------------------------------------------------
  if(uUseMask > 0.5){
    vec2 mu = uMaskUV.xy + vLocal * uMaskUV.zw;
    a *= texture(uMask, mu).r;
  }
  a *= smoothstep(0.0, uFeetFade, 1.0 - vLocal.y);
  a *= smoothstep(0.0, uTopFade, vLocal.y);

  // Glossy-floor band of the source frame. Reflections and specular smears
  // around the shoes survive the key with high alpha, so gating coverage alone
  // cannot remove them - they are bright PIXELS, not soft edges. The band is
  // therefore also driven down toward black, which both kills the halo and
  // reads correctly: he is standing in darkness, not on a lit studio floor.
  if(uFloorY < 1.0 && vUV.y > uFloorY){
    float depth = clamp((vUV.y - uFloorY) / max(1.0 - uFloorY, 1e-3), 0.0, 1.0);
    a *= mix(1.0, smoothstep(0.40, 0.82, a), min(depth * 1.6, 1.0));
    col *= mix(1.0, 0.10, smoothstep(0.0, 0.95, depth));
  }

  float n = texture(uGrunge, vLocal * vec2(1.7, 0.9) + vec2(0.13, 0.41)).r;
  float field = n * 0.45 + (1.0 - vLocal.y) * 0.55;   // surfaces feet-first
  a *= clamp((uReveal * 1.4 - field) / 0.4, 0.0, 1.0) * uOpacity;

  frag = vec4(col * a, a);
}`;
var FRAG_SHADOW = `#version 300 es
precision highp float;
in vec2 vLocal;
uniform float uOpacity;
uniform vec2  uFalloff;   // horizontal, vertical softness
out vec4 frag;
void main(){
  vec2 d = (vLocal - vec2(0.5, 1.0)) / uFalloff;
  float a = exp(-dot(d, d) * 3.0) * uOpacity;
  frag = vec4(0.0, 0.0, 0.0, clamp(a, 0.0, 1.0));
}`;
var FRAG_POST = `#version 300 es
precision highp float;
in vec2 vScreen;
uniform sampler2D uGrain;
uniform vec2 uRes;
uniform float uTime;
uniform float uAmount;
uniform float uAspect;
uniform float uFlash;
out vec4 frag;
void main(){
  vec2 p = vScreen;
  vec2 jitter = vec2(fract(sin(uTime * 12.9898) * 43758.5453),
                     fract(sin(uTime * 78.233) * 12345.6789));
  float g = texture(uGrain, p * (uRes / 512.0) + jitter).r - 0.5;
  vec2 v = (p - 0.5) * vec2(uAspect, 1.0);
  float vig = smoothstep(0.42, 1.2, length(v));
  vec3 col = vec3(g * uAmount);
  col += vec3(0.085, 0.008, 0.011) * uFlash;
  frag = vec4(col, vig * 0.55 + uFlash * 0.1);
}`;

// source-references/cinematic-portofilo-main/src/gl/stage.js
var INK = [0.871, 0.106, 0.11];
var Stage = class {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = createGL(canvas);
    this.ok = !!this.gl;
    if (!this.ok) return;
    const gl = this.gl;
    this.quad = unitQuad(gl);
    this.progs = {
      bg: program(gl, VERT, FRAG_BG, "bg"),
      letter: program(gl, VERT, FRAG_LETTER, "letter"),
      figure: program(gl, VERT, FRAG_FIGURE, "figure"),
      shadow: program(gl, VERT, FRAG_SHADOW, "shadow"),
      post: program(gl, VERT, FRAG_POST, "post")
    };
    this.tex = {
      glyph: texture(gl),
      grunge: texture(gl, { wrap: "repeat" }),
      grain: texture(gl, { wrap: "repeat" }),
      hero: texture(gl)
    };
    this.maxTexture = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    this.res = [1, 1];
    this.word = null;
    this.layout = null;
    this.parallax = { x: 0, y: 0 };
    this.wear = 0.44;
    this.wearGain = 2.1;
    this.wearScale = 5.6;
  }
  async loadTextures({ grunge, grain }) {
    const [a, b] = await Promise.all([loadImage(grunge), loadImage(grain)]);
    upload(this.gl, this.tex.grunge, a);
    upload(this.gl, this.tex.grain, b);
  }
  setWord(word) {
    this.word = word;
    upload(this.gl, this.tex.glyph, word.canvas);
  }
  resize(layout2) {
    this.layout = layout2;
    const { w, h, dpr } = layout2;
    const W = Math.round(w * dpr);
    const H = Math.round(h * dpr);
    if (this.canvas.width !== W || this.canvas.height !== H) {
      this.canvas.width = W;
      this.canvas.height = H;
    }
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.res = [W, H];
    this.gl.viewport(0, 0, W, H);
  }
  // ---------------------------------------------------------------- drawing
  _quad(prog, rect, uv = [0, 0, 1, 1], skew = [0, 0]) {
    const gl = this.gl;
    gl.uniform4f(prog.u.uRect, rect[0], rect[1], rect[2], rect[3]);
    gl.uniform2f(prog.u.uRes, this.res[0], this.res[1]);
    if (prog.u.uUV) gl.uniform4f(prog.u.uUV, uv[0], uv[1], uv[2], uv[3]);
    if (prog.u.uSkew) gl.uniform2f(prog.u.uSkew, skew[0], skew[1]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /** Letter destination rect in device pixels. */
  letterRect(i) {
    const { word, dpr } = this.layout;
    const W = this.word;
    const s = word.w * dpr / W.ink.w;
    const L = W.letters[i];
    return [
      word.x * dpr + (L.x - W.ink.x) * s,
      word.y * dpr + (L.y - W.ink.y) * s,
      L.w * s,
      L.h * s
    ];
  }
  render(state, time, clips) {
    if (!this.ok || !this.word || !this.layout) return;
    const gl = this.gl;
    const [W, H] = this.res;
    const dpr = this.layout.dpr;
    const aspect = W / H;
    gl.bindVertexArray(this.quad);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const px = this.parallax.x;
    const py = this.parallax.y;
    {
      const p = this.progs.bg;
      gl.useProgram(p.p);
      gl.uniform1i(p.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform1f(p.u.uTime, time);
      gl.uniform1f(p.u.uEmber, state.ember);
      gl.uniform1f(p.u.uAspect, aspect);
      gl.uniform2f(p.u.uEmberAt, this.layout.ember.x, this.layout.ember.y);
      this._quad(p, [0, 0, W, H]);
    }
    const heroSkew = [px * 30 * dpr, py * 18 * dpr];
    const geo = this._heroGeometry(clips.hero, state.hero);
    {
      const p = this.progs.letter;
      gl.useProgram(p.p);
      gl.uniform1i(p.u.uGlyph, bind(gl, this.tex.glyph, 0));
      gl.uniform1i(p.u.uGrunge, bind(gl, this.tex.grunge, 1));
      gl.uniform3f(p.u.uInk, INK[0], INK[1], INK[2]);
      gl.uniform2f(p.u.uGrungeScale, aspect * this.wearScale, this.wearScale);
      gl.uniform2f(p.u.uGrungeOffset, 0.12, 0.31);
      gl.uniform1f(p.u.uWear, this.wear);
      gl.uniform1f(p.u.uWearGain, this.wearGain);
      for (let i = 0; i < this.word.letters.length; i++) {
        const L = this.word.letters[i];
        const s = state.letters[i];
        if (s.opacity <= 1e-3) continue;
        const r = this.letterRect(i);
        const lift = s.dy * r[3];
        gl.uniform1f(p.u.uOpacity, s.opacity);
        gl.uniform1f(p.u.uReveal, s.reveal);
        gl.uniform1f(p.u.uSoften, s.soften * 0.026 * (L.v1 - L.v0));
        gl.uniform1f(p.u.uEdgeLight, s.edge);
        this._quad(
          p,
          r,
          [L.u0, L.v0, L.u1 - L.u0, L.v1 - L.v0],
          [px * 14 * dpr, lift + py * 9 * dpr]
        );
      }
    }
    this._heroShadow(geo, state.hero, heroSkew);
    this._heroFigure(clips.hero, geo, state.hero, heroSkew);
    {
      const p = this.progs.post;
      gl.useProgram(p.p);
      gl.uniform1i(p.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform1f(p.u.uTime, time);
      gl.uniform1f(p.u.uAmount, state.grain);
      gl.uniform1f(p.u.uAspect, aspect);
      gl.uniform1f(p.u.uFlash, state.flash);
      this._quad(p, [0, 0, W, H]);
    }
    gl.bindVertexArray(null);
  }
  /**
   * Where the figure lands, in device pixels.
   *
   * Anchored by the SUBJECT box from the baked track rather than by the video
   * rectangle, so his feet stay planted and his height stays constant even
   * though he grows through the shot as he walks toward the camera.
   */
  _heroGeometry(clip, st) {
    if (!clip || !clip.ready || st.opacity <= 1e-3) return null;
    const dpr = this.layout.dpr;
    const { hero } = this.layout;
    const box = clip.box();
    const subH = Math.max(box[3] - box[1], 1e-3);
    const subCX = (box[0] + box[2]) * 0.5;
    const wantH = hero.h * dpr * st.scale;
    const quadH = wantH / subH;
    const quadW = quadH * (clip.w / clip.h);
    return {
      wantH,
      rect: [
        hero.cx * dpr - quadW * subCX,
        hero.feet * dpr + st.dy * wantH - quadH * box[3],
        quadW,
        quadH
      ]
    };
  }
  /** His darkness, cast onto the wordmark he is standing in front of. */
  _heroShadow(geo, st, skew) {
    if (!geo) return;
    const gl = this.gl;
    const dpr = this.layout.dpr;
    const { hero } = this.layout;
    const p = this.progs.shadow;
    gl.useProgram(p.p);
    gl.uniform1f(p.u.uOpacity, 0.46 * st.shadow);
    gl.uniform2f(p.u.uFalloff, 0.3, 0.46);
    const sw = geo.wantH * 0.5;
    const sh = geo.wantH * 0.6;
    this._quad(p, [
      hero.cx * dpr - sw / 2 + skew[0] * 0.55,
      hero.feet * dpr - sh,
      sw,
      sh
    ]);
  }
  _heroFigure(clip, geo, st, skew) {
    if (!geo) return;
    const gl = this.gl;
    if (clip.poll()) upload(gl, this.tex.hero, clip.el);
    const p = this.progs.figure;
    gl.useProgram(p.p);
    gl.uniform1i(p.u.uClip, bind(gl, this.tex.hero, 0));
    gl.uniform1i(p.u.uGrunge, bind(gl, this.tex.grunge, 1));
    gl.uniform1i(p.u.uMask, bind(gl, this.tex.glyph, 2));
    gl.uniform1f(p.u.uUseMask, 0);
    gl.uniform4f(p.u.uMaskUV, 0, 0, 1, 1);
    gl.uniform2f(p.u.uTexel, 0.5 / (clip.w * 2), 0.5 / clip.h);
    gl.uniform1f(p.u.uOpacity, st.opacity * clip.seamFade());
    gl.uniform1f(p.u.uReveal, st.reveal);
    gl.uniform1f(p.u.uFeetFade, 0.085);
    gl.uniform1f(p.u.uTopFade, 0.012);
    gl.uniform1f(p.u.uExposure, 1.24);
    gl.uniform1f(p.u.uLift, 1.35);
    gl.uniform1f(p.u.uRimRed, 0.3);
    gl.uniform1f(p.u.uContrast, 1.13);
    gl.uniform1f(p.u.uDesat, 0.2);
    gl.uniform1f(p.u.uFloorY, 0.845);
    const { word, h } = this.layout;
    gl.uniform2f(p.u.uBand, word.y / h, (word.y + word.h) / h);
    this._quad(p, geo.rect, [0, 0, 1, 1], skew);
  }
};

// source-references/cinematic-portofilo-main/src/lib/clip.js
var Clip = class {
  constructor({ src, poster, w, h, track, loopFade = 0.55 }) {
    this.w = w;
    this.h = h;
    this.track = track || null;
    this.loopFade = loopFade;
    this.ready = false;
    this.needsUpload = false;
    this._lastTime = -1;
    const v = document.createElement("video");
    v.muted = true;
    v.defaultMuted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.preload = "auto";
    v.crossOrigin = "anonymous";
    v.disablePictureInPicture = true;
    if (poster) v.poster = poster;
    for (const s of src) {
      const el = document.createElement("source");
      el.src = s.url;
      el.type = s.type;
      v.appendChild(el);
    }
    this.el = v;
    this.duration = 0;
    v.addEventListener("loadedmetadata", () => {
      this.duration = v.duration;
    });
    v.addEventListener("canplay", () => {
      this.ready = true;
    });
    v.load();
  }
  /** Resolves when there is enough data to start without stalling. */
  whenReady() {
    if (this.el.readyState >= 3) return Promise.resolve(this);
    return new Promise((res) => {
      const done = () => {
        cleanup();
        res(this);
      };
      const cleanup = () => {
        this.el.removeEventListener("canplaythrough", done);
        this.el.removeEventListener("canplay", done);
        this.el.removeEventListener("error", done);
      };
      this.el.addEventListener("canplaythrough", done, { once: true });
      this.el.addEventListener("canplay", done, { once: true });
      this.el.addEventListener("error", done, { once: true });
    });
  }
  async play() {
    try {
      await this.el.play();
      return true;
    } catch {
      return false;
    }
  }
  pause() {
    this.el.pause();
  }
  /** True when the decoder has produced a new frame since the last upload. */
  poll() {
    const t = this.el.currentTime;
    if (t !== this._lastTime && this.el.readyState >= 2) {
      this._lastTime = t;
      return true;
    }
    return false;
  }
  /** Subject box for the current frame, from the baked track. */
  box() {
    if (!this.track || !this.track.length) return [0.25, 0.05, 0.75, 0.98];
    const d = this.duration || 1;
    const i = Math.min(
      this.track.length - 1,
      Math.max(0, Math.floor(this.el.currentTime / d * this.track.length))
    );
    return this.track[i];
  }
  /** 0..1 opacity that dips through the loop wrap so the cut is never seen. */
  seamFade() {
    const d = this.duration;
    if (!d || !this.loopFade) return 1;
    const t = this.el.currentTime;
    const f = this.loopFade;
    if (t > d - f) return Math.max(0, (d - t) / f);
    if (t < f) return Math.min(1, t / f);
    return 1;
  }
};

// source-references/cinematic-portofilo-main/src/scene/type.js
var TEXT = "GIREESH";
var TARGET_RATIO = 3.121;
function ctx2d(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c.getContext("2d", { willReadFrequently: false });
}
function metricsFor(ctx, ch) {
  const m = ctx.measureText(ch);
  return {
    advance: m.width,
    left: m.actualBoundingBoxLeft,
    right: m.actualBoundingBoxRight,
    ascent: m.actualBoundingBoxAscent,
    descent: m.actualBoundingBoxDescent
  };
}
function buildWord(capHeightPx, maxTexture = 4096) {
  const probe = 400;
  let c = ctx2d(8, 8);
  c.font = `${probe}px Anton, "Arial Narrow", Impact, sans-serif`;
  c.textBaseline = "alphabetic";
  const capAt = metricsFor(c, "H").ascent || probe * 0.72;
  let size = capHeightPx / capAt * probe;
  c.font = `${size}px Anton, "Arial Narrow", Impact, sans-serif`;
  const tracking = -0.012 * capHeightPx;
  const per = [...TEXT].map((ch) => metricsFor(c, ch));
  let pen = 0;
  let natL = Infinity;
  let natR = -Infinity;
  const walk = per.map((m, i) => {
    const at = pen;
    natL = Math.min(natL, at - m.left);
    natR = Math.max(natR, at + m.right);
    pen += m.advance + tracking;
    return { char: TEXT[i], pen: at, m };
  });
  const naturalInk = natR - natL;
  const scaleX = TARGET_RATIO * capHeightPx / naturalInk;
  const pad = Math.ceil(capHeightPx * 0.06);
  const raw = walk.map((r) => ({
    char: r.char,
    penX: r.pen * scaleX,
    x0: (r.pen - r.m.left) * scaleX,
    x1: (r.pen + r.m.right) * scaleX,
    m: r.m
  }));
  const inkL = natL * scaleX;
  const inkR = natR * scaleX;
  const descent = Math.max(0, ...per.map((m) => m.descent));
  let W = Math.ceil(inkR - inkL) + pad * 2;
  let H = Math.ceil(capHeightPx + descent) + pad * 2;
  let fit = 1;
  if (W > maxTexture) fit = maxTexture / W;
  if (H * fit > maxTexture) fit = maxTexture / H;
  if (fit < 1) {
    size *= fit;
    W = Math.floor(W * fit);
    H = Math.floor(H * fit);
  }
  const g = ctx2d(W, H);
  g.font = `${size}px Anton, "Arial Narrow", Impact, sans-serif`;
  g.textBaseline = "alphabetic";
  g.fillStyle = "#fff";
  g.setTransform(scaleX * fit, 0, 0, fit, -inkL * fit + pad, capHeightPx * fit + pad);
  const letters = raw.map((r) => {
    g.fillText(r.char, r.penX / scaleX, 0);
    const x = (r.x0 - inkL) * fit + pad;
    const w = (r.x1 - r.x0) * fit;
    return {
      char: r.char,
      x,
      y: pad + (capHeightPx - r.m.ascent) * fit,
      w,
      h: r.m.ascent * fit
    };
  });
  g.setTransform(1, 0, 0, 1, 0, 0);
  return {
    canvas: g.canvas,
    width: W,
    height: H,
    pad,
    fit,
    // ink box of the whole word inside the canvas
    ink: { x: pad, y: pad, w: (inkR - inkL) * fit, h: capHeightPx * fit },
    letters: letters.map((l) => ({
      ...l,
      u0: l.x / W,
      v0: l.y / H,
      u1: (l.x + l.w) / W,
      v1: (l.y + l.h) / H
    }))
  };
}
async function fontsReady() {
  if (!document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load("400 200px Anton"),
      document.fonts.load("700 40px Oswald"),
      document.fonts.load("400 40px Oswald")
    ]);
    await document.fonts.ready;
  } catch {
  }
}

// source-references/cinematic-portofilo-main/src/scene/layout.js
var REF = {
  wordWidth: 0.9344,
  // fraction of viewport width
  capHeight: 0.532,
  // fraction of viewport height
  vCentre: 0.5361,
  // vertical centre of the cap box
  legend: { x: 0.8812, y: 0.2678, h: 0.0422 },
  artist: { x: 0.015, y: 0.6878, h: 0.0367 },
  dotsBR: { x: 0.9844, y: 0.95 },
  arrows: { left: 0.0181, right: 0.975, top: 0.345, bottom: 0.625, count: 5 }
};
function computeLayout(w, h) {
  const portrait = h / w > 1.05;
  const narrow = w < 760;
  const byWidth = REF.wordWidth * w / TARGET_RATIO;
  const byHeight = REF.capHeight * h;
  let capH = Math.min(byWidth, byHeight);
  if (portrait) capH = Math.min(byWidth * 1, h * 0.3);
  const wordW = capH * TARGET_RATIO;
  const cx = w * 0.5;
  const vCentre = portrait ? h * 0.5 : h * REF.vCentre;
  const capTop = vCentre - capH * 0.5;
  const baseline = vCentre + capH * 0.5;
  const word = {
    x: cx - wordW * 0.5,
    y: capTop,
    w: wordW,
    h: capH,
    capH,
    baseline
  };
  let heroH = capH * 1.35;
  let feet = baseline + capH * 0.22;
  if (portrait) {
    heroH = h * 0.54;
    feet = h * 0.885;
  }
  return {
    w,
    h,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    portrait,
    narrow,
    word,
    hero: { h: heroH, cx, feet },
    // clear of the header band and clear of his head; it renders in front of
    // the typography, so it stays readable wherever it lands
    welcomeY: portrait ? feet - heroH - h * 0.075 : h * 0.175,
    legend: portrait ? { x: w * 0.955, y: capTop - h * 0.052, h: 20, alignRight: true } : {
      x: w * REF.legend.x,
      y: h * REF.legend.y,
      h: Math.max(18, h * REF.legend.h)
    },
    artist: portrait ? { x: w * 0.045, y: baseline + h * 0.055, h: 19 } : {
      x: w * REF.artist.x,
      y: h * REF.artist.y,
      h: Math.max(16, h * REF.artist.h)
    },
    ember: { x: 0.5, y: vCentre / h }
  };
}

// source-references/cinematic-portofilo-main/src/scene/furniture.js
var DOT_COLS = 8;
var DOT_ROWS = 2;
var Furniture = class {
  constructor(root2 = document) {
    this.root = document.documentElement;
    this.welcome = root2.getElementById("welcome");
    this.chipArtist = root2.getElementById("chipArtist");
    this.chipLegend = root2.getElementById("chipLegend");
    this.arrowsL = root2.getElementById("arrowsL");
    this.arrowsR = root2.getElementById("arrowsR");
    this.dotsBR = root2.getElementById("dotsBR");
    this.rule = root2.getElementById("hdrRule");
    this.rulePath = root2.getElementById("hdrRulePath");
    this.hdr = root2.getElementById("hdr");
    this._build();
  }
  _build() {
    for (const [box, n] of [
      [this.arrowsL, REF.arrows.count],
      [this.arrowsR, REF.arrows.count]
    ]) {
      box.innerHTML = "";
      for (let i = 0; i < n; i++) {
        const el = document.createElement("i");
        el.style.setProperty("--i", i);
        box.appendChild(el);
      }
    }
    for (const box of [this.dotsBR]) {
      box.innerHTML = "";
      for (let i = 0; i < DOT_COLS * DOT_ROWS; i++) {
        const el = document.createElement("i");
        const col = i % DOT_COLS;
        const row = i / DOT_COLS | 0;
        el.style.setProperty("--i", col + row * 2);
        box.appendChild(el);
      }
    }
    this.hdr.querySelectorAll(".hdr__nav li").forEach((li, i) => {
      li.style.setProperty("--i", i);
    });
  }
  /** Re-anchor everything to the current layout. */
  apply(L) {
    const s = this.root.style;
    const { w, h, word, portrait } = L;
    s.setProperty("--welcome-y", `${L.welcomeY}px`);
    s.setProperty(
      "--welcome-size",
      `${clampPx(word.capH * 0.125, 12, 30)}px`
    );
    const chip = clampPx(word.capH * (portrait ? 0.11 : 0.075), 9.5, 18);
    s.setProperty("--chip-size", `${chip}px`);
    s.setProperty("--artist-x", `${L.artist.x}px`);
    s.setProperty("--artist-y", `${L.artist.y}px`);
    const legendW = this.chipLegend.getBoundingClientRect().width || 0;
    const lx = L.legend.alignRight ? L.legend.x - legendW : L.legend.x;
    s.setProperty("--legend-x", `${lx}px`);
    s.setProperty("--legend-y", `${L.legend.y}px`);
    this.root.classList.toggle("is-portrait", !!portrait);
    s.setProperty("--arrow-l", `${w * REF.arrows.left}px`);
    s.setProperty("--arrow-r", `${w * REF.arrows.right}px`);
    s.setProperty("--arrow-top", `${h * REF.arrows.top}px`);
    s.setProperty("--arrow-span", `${h * (REF.arrows.bottom - REF.arrows.top)}px`);
    const ah = clampPx(h * 0.0125, 5, 11);
    s.setProperty("--arrow-h", `${ah}px`);
    s.setProperty("--arrow-w", `${ah * 1.55}px`);
    const dot = clampPx(w * 88e-4, 5, 15);
    s.setProperty("--dot-size", `${dot}px`);
    s.setProperty("--dot-gap", `${dot * 0.62}px`);
    s.setProperty("--dots-br-x", `${w * REF.dotsBR.x}px`);
    s.setProperty("--dots-br-y", `${h * REF.dotsBR.y}px`);
    this._rule(L);
    this.portrait = portrait;
  }
  /**
   * The header underline is a chamfered HUD bracket, not a straight rule: it
   * steps down at the left, runs across, and steps back up at the right.
   * Built in real pixels so the 45 degree corners stay 45 degrees.
   */
  _rule(L) {
    const { w } = L;
    const hdrH = this.hdr.getBoundingClientRect().height || 70;
    const y = Math.round(hdrH) - 0.5;
    const c = Math.min(26, Math.max(12, w * 0.016));
    const rise = Math.min(14, c * 0.55);
    const pts = [
      [0, y - rise],
      [c, y],
      [w - c, y],
      [w, y - rise]
    ];
    this.rule.setAttribute("viewBox", `0 0 ${w} ${Math.ceil(hdrH) + 2}`);
    this.rulePath.setAttribute("points", pts.map((p) => p.join(",")).join(" "));
    const len = this.rulePath.getTotalLength ? this.rulePath.getTotalLength() : w + 80;
    this.rule.style.setProperty("--len", `${Math.ceil(len)}`);
  }
};
function clampPx(v, lo, hi) {
  return Math.round(Math.min(hi, Math.max(lo, v)) * 100) / 100;
}

// source-references/cinematic-portofilo-main/src/lib/ease.js
var clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
var lerp = (a, b, t) => a + (b - a) * t;
var span = (t, a, b) => clamp((t - a) / (b - a));
var easeOutCubic = (t) => 1 - (1 - t) ** 3;
var easeOutExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
var easeOutQuint = (t) => 1 - (1 - t) ** 5;
var smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));

// source-references/cinematic-portofilo-main/src/scene/timeline.js
var T = {
  heroIn: 0.3,
  heroInDur: 2.05,
  letters: 2.1,
  letterStagger: 0.145,
  letterDur: 1.65,
  ember: 2.45,
  welcome: 2.9,
  artist: 3.18,
  legend: 3.32,
  arrows: 3.46,
  dots: 3.62,
  header: 4.45,
  settled: 6.25
};
function letterOrder(letters) {
  return letters.map((l, i) => ({ i, d: Math.abs((l.u0 + l.u1) / 2 - 0.5) })).sort((a, b) => a.d - b.d).map((x, rank) => ({ i: x.i, rank })).reduce((acc, x) => {
    acc[x.i] = x.rank;
    return acc;
  }, []);
}
function sample(t, nLetters, order) {
  const hp = span(t, T.heroIn, T.heroIn + T.heroInDur);
  const heroEase = easeOutQuint(hp);
  const hero = {
    reveal: hp,
    // 0..1 dissolve out of black
    opacity: smoothstep(0, 0.35, hp),
    // he arrives from slightly further away and settles into final scale
    scale: lerp(0.885, 1, heroEase),
    dy: lerp(0.045, 0, heroEase),
    // fraction of his height
    shadow: smoothstep(0.25, 0.9, hp)
  };
  const letters = [];
  for (let i = 0; i < nLetters; i++) {
    const t0 = T.letters + order[i] * T.letterStagger;
    const p = span(t, t0, t0 + T.letterDur);
    const e = easeOutExpo(p);
    letters.push({
      // dissolve resolves slightly ahead of the transform settling
      reveal: span(t, t0, t0 + T.letterDur * 0.82),
      opacity: smoothstep(0, 0.18, p),
      dy: lerp(0.34, 0, e),
      // rises into place
      soften: lerp(1, 0, easeOutCubic(clamp(p * 1.15))),
      edge: smoothstep(0.35, 1, p)
    });
  }
  const ember = smoothstep(0, 1, span(t, T.ember, T.ember + 2.2));
  const flash = Math.max(
    0.17 * bell(span(t, T.letters + 0.25, T.letters + 1.25)),
    0.1 * bell(span(t, T.welcome, T.welcome + 0.5))
  );
  const grain = lerp(0.075, 0.034, smoothstep(0, 1, span(t, 0.2, 3.2)));
  return {
    hero,
    letters,
    ember,
    flash,
    grain,
    settled: t >= T.settled,
    progress: clamp(t / T.settled)
  };
}
function bell(p) {
  if (p <= 0 || p >= 1) return 0;
  return Math.sin(p * Math.PI) ** 2;
}
var CUES = [
  [T.welcome, "welcome"],
  [T.artist, "artist"],
  [T.legend, "legend"],
  [T.arrows, "arrows"],
  [T.dots, "dots"],
  [T.header, "header"],
  [T.settled, "settled"]
];

// source-references/cinematic-portofilo-main/src/scene2/boot2.js
var SEAM = 0.45;
async function initUniverse() {
  const section = document.getElementById("universe");
  const film = document.getElementById("uniFilm");
  const veil = document.getElementById("uniVeil");
  if (!section || !film || !veil) return null;
  const reduced2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = { visible: false, raf: 0, entered: false };
  const play = () => {
    film.play().catch(() => {
      const retry = () => {
        film.play().catch(() => {
        });
      };
      window.addEventListener("pointerdown", retry, { once: true });
      window.addEventListener("scroll", retry, { once: true });
    });
  };
  const watchSeam = () => {
    const tick = () => {
      if (!state.visible) return;
      const d = film.duration || 10;
      const t = film.currentTime;
      const toEnd = d - t;
      const dip = Math.min(1, Math.min(t, Math.max(toEnd, 0)) / SEAM);
      veil.style.opacity = state.entered ? String((1 - dip) * 0.92) : "1";
      state.raf = film.requestVideoFrameCallback ? film.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
    };
    state.raf = film.requestVideoFrameCallback ? film.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
  };
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) {
        if (!state.entered) {
          state.entered = true;
          section.classList.add("is-on");
          veil.style.opacity = "0";
        }
        if (reduced2) {
          film.currentTime = Math.min(6.5, (film.duration || 10) * 0.6);
          film.pause();
          veil.style.opacity = "0";
        } else {
          play();
          watchSeam();
        }
      } else {
        film.pause();
      }
    }
  }, { threshold: 0.3 }).observe(section);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") film.pause();
    else if (state.visible && !reduced2) play();
  });
  film.addEventListener(
    "error",
    () => section.classList.add("is-fallback"),
    { once: true }
  );
  window.addEventListener("load", () => {
    if (!state.entered && film.preload !== "auto") {
      film.preload = "auto";
      film.load();
    }
  }, { once: true });
  return { film, section };
}

// source-references/cinematic-portofilo-main/src/gl/shaders3.js
var V3 = `#version 300 es
precision highp float;
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main(){
  vUV = vec2(aPos.x, 1.0 - aPos.y);
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;
var F3_ROOM = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uGrain;
uniform vec2  uRes;
uniform float uTime;
uniform float uAspect;
uniform float uWake;      // 0..1 the room comes up
uniform float uRings;     // 0..1 the floor mechanism engages
uniform vec2  uFloor;     // centre of the ring system, normalised
uniform vec2  uPivot;     // the clock's hand pivot
uniform float uHeat;      // how hot the active end of the timeline is
uniform vec2  uActive;    // screen position of the active year
uniform vec2  uFig;       // where the figure stands (x, feet y)
out vec4 frag;

const vec3 AMBER = vec3(1.00, 0.56, 0.20);
const vec3 EMBER = vec3(1.00, 0.22, 0.07);

// perspective floor: squash y so the rings read as ellipses lying flat
vec2 floorSpace(vec2 p, vec2 c){
  vec2 d = (p - c) * vec2(uAspect, 1.0);
  d.y /= 0.30;                       // viewing angle
  return d;
}

void main(){
  vec2 p = vUV;
  vec3 col = vec3(0.013, 0.010, 0.009);

  // --- ambient: a warm pool under the clock ------------------------------
  vec2 dp = (p - uPivot) * vec2(uAspect, 1.0);
  col += AMBER * 0.045 * exp(-dot(dp, dp) * 1.1) * uWake;

  // --- the floor ----------------------------------------------------------
  float horizon = 0.545;
  {
    // smoothstep rather than a hard cut: branching on the horizon leaves a
    // visible seam straight across the frame
    float onFloor = smoothstep(horizon - 0.05, horizon + 0.06, p.y);
    float depth = clamp((p.y - horizon) / (1.0 - horizon), 0.0, 1.0);

    // concentric rings. Each is offset in phase and speed so the mechanism
    // reads as several independent parts, not one spinning disc.
    vec2 fp = floorSpace(p, uFloor);
    float r = length(fp);
    float a = atan(fp.y, fp.x);

    // The pool of warm light behind the figure. The reference never lights the
    // man himself - it lights the floor BEHIND him and lets his silhouette
    // read dark against it. This is most of what makes him visible.
    vec2 fd = vec2((p.x - uFig.x) * uAspect, (p.y - uFig.y + 0.10) * 2.1);
    float pool = exp(-dot(fd, fd) * 3.4);
    col += vec3(1.0, 0.44, 0.16) * pool * 0.16 * uWake;

    float rings = 0.0;
    for(int i = 0; i < 5; i++){
      float fi = float(i);
      float R = 0.16 + fi * 0.135;
      float spin = uTime * (0.05 + fi * 0.023) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.4);
      float band = smoothstep(0.010, 0.0, abs(r - R));
      // a slow sweep of brightness travelling round each ring
      float sweep = 0.55 + 0.45 * sin(a * (1.0 + fi) + spin * 6.0);
      rings += band * sweep * (1.0 - fi * 0.14);
    }
    col += AMBER * rings * 0.5 * uRings * (1.0 - depth * 0.35) * onFloor
         * (1.0 + pool * 2.2);

    // wet reflection of the light above, streaked toward the viewer
    float streak = exp(-abs(p.x - uFloor.x) * uAspect * 2.0);
    col += AMBER * streak * 0.16 * (1.0 - depth) * uWake * onFloor;
    // the active year's heat spills onto the floor beneath it
    float hx = exp(-abs(p.x - uActive.x) * uAspect * 3.2);
    col += EMBER * hx * 0.20 * (1.0 - depth) * uHeat * onFloor;

    col *= mix(1.0, 0.35, depth * onFloor);
  }

  // --- vignette + grain ---------------------------------------------------
  float g = texture(uGrain, p * (uRes / 512.0) * 0.5 + vec2(uTime * 0.002, 0.0)).r;
  col += (g - 0.5) * 0.024;
  vec2 v = (p - 0.5) * vec2(uAspect, 1.0);
  col *= 1.0 - smoothstep(0.44, 1.16, length(v)) * 0.9;

  frag = vec4(col, 1.0);
}`;
var F3_CLOCK = `#version 300 es
precision highp float;
in vec2 vUV;
uniform vec2  uRes;
uniform float uTime;
uniform float uAspect;
uniform vec2  uPivot;     // where the hand turns
uniform vec2  uDialC;     // centre of the dial itself \u2014 not the same point
uniform float uDial;      // dial radius, in height units
uniform float uReveal;    // 0..1 the dial draws itself in
uniform float uHand;      // hand angle, radians \u2014 points at the active year
uniform float uHand2;     // the ornate secondary hand
uniform vec2  uTarget;    // where the beam lands (the active node), normalised
uniform float uBeam;      // 0..1 beam strength
uniform float uHeat;
out vec4 frag;

// a tapered clock hand along direction ang, from the pivot
float handShape(vec2 d, float ang, float len, float w0, float w1){
  vec2 hv = vec2(cos(ang), sin(ang));
  float along = dot(d, hv);
  float across = abs(d.x * hv.y - d.y * hv.x);
  if(along < 0.0 || along > len) return 0.0;
  float wid = mix(w0, w1, along / len);
  return smoothstep(wid, wid * 0.25, across);
}

const vec3 AMBER = vec3(1.00, 0.60, 0.24);
const vec3 EMBER = vec3(1.00, 0.20, 0.06);

void main(){
  vec2 p = vUV;
  vec2 d = (p - uPivot) * vec2(uAspect, 1.0);
  float r = length(d);
  float a = atan(d.y, d.x);
  vec3 col = vec3(0.0);
  float draw = smoothstep(0.0, 1.0, uReveal);

  // --- dial rim and ticks -------------------------------------------------
  // measured about the DIAL's centre, which sits above frame; only the shallow
  // lower sweep of that circle is ever visible, which is what makes the clock
  // read as enormous rather than as a ring floating in the corner
  vec2 dd = (p - uDialC) * vec2(uAspect, 1.0);
  float dr = length(dd);
  float da2 = atan(dd.y, dd.x);
  float onScreen = smoothstep(0.05, 0.45, da2) * smoothstep(3.10, 2.70, da2);

  float rim = smoothstep(0.0035, 0.0, abs(dr - uDial));
  col += AMBER * rim * 0.60 * onScreen * draw;
  float rim2 = smoothstep(0.0026, 0.0, abs(dr - uDial * 0.945));
  col += AMBER * rim2 * 0.32 * onScreen * draw;
  float rim3 = smoothstep(0.0030, 0.0, abs(dr - uDial * 1.07));
  col += AMBER * rim3 * 0.14 * onScreen * draw;

  // ticks: short radial dashes, longer every fifth
  {
    float n = da2 * 190.0 / 3.14159;
    float f = abs(fract(n) - 0.5);
    float major = step(0.5, abs(fract(n / 5.0) - 0.5) * 2.0 - 0.4);
    float tick = smoothstep(0.42, 0.48, f);
    float len = mix(0.011, 0.022, major);
    float inBand = smoothstep(len, 0.0, abs(dr - uDial * 0.972));
    col += AMBER * tick * inBand * (0.45 + 0.55 * major) * onScreen * draw;
  }

  // --- the beam thrown at the active year ---------------------------------
  // A cone of light from the pivot to the year it points at, with a hot core
  // line running its centre and a flood where it lands \u2014 the reference's
  // signature: the clock PROJECTS light into the timeline.
  float da = a - uHand;
  da = atan(sin(da), cos(da));
  float reach = smoothstep(1.30, 0.05, r);
  float wedge = exp(-da * da * 70.0);
  col += EMBER * wedge * reach * 0.50 * uBeam * (0.86 + 0.14 * sin(uTime * 2.2));
  col += mix(EMBER, vec3(1.0, 0.62, 0.34), 0.45)
       * exp(-da * da * 850.0) * reach * 0.80 * uBeam;
  // impact flood where the beam lands
  vec2 td = (p - uTarget) * vec2(uAspect, 1.0);
  col += vec3(1.0, 0.24, 0.08) * exp(-dot(td, td) * 160.0) * 1.1 * uBeam;
  col += vec3(1.0, 0.50, 0.24) * exp(-dot(td, td) * 950.0) * 1.3 * uBeam;

  // --- the primary hand: cream, tapered, riding inside the beam ------------
  float h1 = handShape(d, uHand, 0.34, 0.0050, 0.0010);
  col += vec3(1.0, 0.90, 0.78) * h1 * 1.05 * draw;

  // --- the ornate secondary hand -------------------------------------------
  // the reference pairs the beam with a decorative cream hand carrying a
  // pierced screw ornament partway down and a fine needle tip
  float h2 = handShape(d, uHand2, 0.30, 0.0056, 0.0008);
  col += vec3(0.98, 0.84, 0.66) * h2 * 0.95 * draw;
  {
    vec2 hv2 = vec2(cos(uHand2), sin(uHand2));
    // the pierced screw-head ornament, just short of halfway down the hand:
    // a four-lobed clover (one lobe aligned with the hand) with a bored centre
    vec2 orn = hv2 * 0.135;
    vec2 ov = d - orn;
    float od = length(ov);
    float oa = atan(ov.y, ov.x);
    float orad = 0.0110 * (0.72 + 0.28 * cos(4.0 * (oa - uHand2)));
    float rose = smoothstep(orad, orad * 0.70, od)
               * smoothstep(0.0036, 0.0052, od);
    col += vec3(0.98, 0.86, 0.70) * rose * 1.0 * draw;
    // needle: a brighter core line beyond the ornament
    float h2c = handShape(d, uHand2, 0.30, 0.0016, 0.0004);
    float outer = smoothstep(0.15, 0.19, dot(d, hv2));
    col += vec3(1.0, 0.96, 0.90) * h2c * outer * 0.9 * draw;
  }

  // --- pivot: a shaded ball, lit from upper left ---------------------------
  {
    float ball = smoothstep(0.0165, 0.0135, r);
    vec2 hi = d - vec2(-0.005, -0.005);
    float sheen = exp(-dot(hi, hi) * 9000.0);
    col += (vec3(0.92, 0.80, 0.66) * 0.85 + vec3(1.0, 0.98, 0.94) * sheen) * ball * draw;
    col += AMBER * exp(-r * r * 900.0) * 0.5 * draw;      // warm halo
  }

  frag = vec4(col, 1.0);
}`;
var F3_TRACK = `#version 300 es
precision highp float;
in vec2 vUV;
uniform vec2  uRes;
uniform float uTime;
uniform float uAspect;
uniform vec3  uArc;        // centre x, centre y, radius (normalised, height units)
uniform vec2  uSpan;       // start and end angle of the visible arc
uniform float uReveal;     // 0..1 the line draws itself from 2021 forward
uniform float uActiveU;    // continuous position of the active year, 0..5
uniform float uHeat;
uniform vec2  uNodes[6];
uniform float uNodeIn[6];  // per-node materialisation
out vec4 frag;

const vec3 AMBER = vec3(1.00, 0.62, 0.26);
const vec3 EMBER = vec3(1.00, 0.24, 0.08);

void main(){
  vec2 p = vUV;
  vec2 d = (p - uArc.xy) * vec2(uAspect, 1.0);
  float r = length(d);
  float a = atan(d.y, d.x);
  vec3 col = vec3(0.0);

  // --- the rail -----------------------------------------------------------
  // u runs 0..1 from the 2021 end to the 2026 end
  float u = clamp((a - uSpan.x) / (uSpan.y - uSpan.x), 0.0, 1.0);
  float within = step(min(uSpan.x, uSpan.y) - 0.02, a)
               * step(a, max(uSpan.x, uSpan.y) + 0.02);
  float drawn = smoothstep(uReveal + 0.02, uReveal - 0.06, u);

  // the reference rail is a double track with a soft glow between the lines
  float line = smoothstep(0.0016, 0.0, abs(r - (uArc.z - 0.0035)));
  float line2 = smoothstep(0.0014, 0.0, abs(r - (uArc.z + 0.0035)));
  float glow = exp(-pow((r - uArc.z) / 0.011, 2.0));
  col += AMBER * (line * 0.85 + line2 * 0.55 + glow * 0.24) * within * drawn;

  // fine minute-ticks hanging just beneath the rail
  {
    float tn = a * 260.0 / 3.14159;
    float tf = smoothstep(0.40, 0.47, abs(fract(tn) - 0.5));
    float band2 = smoothstep(0.0, 0.004, r - (uArc.z + 0.006))
                * smoothstep(0.017, 0.009, r - (uArc.z + 0.006));
    col += AMBER * tf * band2 * 0.30 * within * drawn;
  }

  // energy running along the rail toward the active year
  float head = uActiveU / 5.0;
  float chase = fract(u * 2.4 - uTime * 0.28);
  float pulse = pow(max(0.0, 1.0 - abs(u - head) * 6.0), 2.0);
  col += EMBER * (line + line2 * 0.6) * (0.55 * pulse + 0.20 * pow(chase, 8.0))
       * within * drawn * (0.6 + 0.4 * uHeat);

  // the stretch already travelled runs hotter than the stretch ahead
  col += EMBER * line * smoothstep(head + 0.04, head - 0.10, u) * 0.30 * within * drawn;

  // --- nodes --------------------------------------------------------------
  for(int i = 0; i < 6; i++){
    vec2 nd = (p - uNodes[i]) * vec2(uAspect, 1.0);
    float ndr = length(nd);
    float near = 1.0 - clamp(abs(float(i) - uActiveU), 0.0, 1.0);
    float k = uNodeIn[i];
    col += vec3(1.0, 0.88, 0.74) * smoothstep(0.0055, 0.0015, ndr) * k;
    col += mix(AMBER, EMBER, near) * exp(-ndr * ndr * 2600.0) * (0.5 + 0.9 * near) * k;
    // the active node throws a wider halo
    col += EMBER * exp(-ndr * ndr * 420.0) * 0.42 * near * k * uHeat;
  }

  frag = vec4(col, 1.0);
}`;
var V3_QUAD = `#version 300 es
precision highp float;
layout(location=0) in vec2 aPos;
uniform vec4 uRect;    // x, y, w, h in pixels
uniform vec2 uRes;
out vec2 vUV;
void main(){
  vUV = aPos;
  vec2 px = uRect.xy + aPos * uRect.zw;
  gl_Position = vec4(px.x / uRes.x * 2.0 - 1.0, 1.0 - px.y / uRes.y * 2.0, 0.0, 1.0);
}`;
var F3_FIGURE = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uFig;
uniform sampler2D uGrain;
uniform float uOpacity;
uniform float uRim;
uniform vec2  uLightDir;   // toward the active year
uniform float uHeat;
out vec4 frag;

void main(){
  // vUV is already y-down from V3_QUAD and the texture is uploaded unflipped,
  // so v maps straight through; inverting here stands him on his head
  vec4 s = texture(uFig, vUV);
  float a = s.a;
  if(a <= 0.004) discard;

  // dark, not black: enough base for the suit's folds to exist
  vec3 col = s.rgb * 0.105 + vec3(0.022, 0.011, 0.007) * a;

  // rim from the matte's own gradient, so it rides his real outline
  vec2 texel = vec2(1.0) / vec2(textureSize(uFig, 0));
  float ax = texture(uFig, vUV + vec2(texel.x, 0.0)).a
           - texture(uFig, vUV - vec2(texel.x, 0.0)).a;
  float ay = texture(uFig, vUV + vec2(0.0, texel.y)).a
           - texture(uFig, vUV - vec2(0.0, texel.y)).a;
  vec2 n = vec2(-ax, -ay);
  float edge = length(n);
  if(edge > 0.001){
    vec2 nn = normalize(n);
    // key rim from the active-year side, plus a weaker fill on the opposite
    // edge and a halo on upward-facing hair \u2014 the reference wraps him softly
    // on BOTH sides rather than etching one hard outline
    float key = clamp(dot(nn, normalize(uLightDir)), 0.0, 1.0);
    float fill = clamp(dot(nn, normalize(vec2(-uLightDir.x, uLightDir.y))), 0.0, 1.0);
    float up = clamp(-nn.y, 0.0, 1.0);
    col += vec3(1.0, 0.55, 0.22) * pow(key, 5.0) * edge * 4.2 * uRim;
    col += vec3(1.0, 0.40, 0.15) * pow(fill, 5.0) * edge * 2.0 * uRim;
    col += vec3(1.0, 0.60, 0.28) * pow(up, 3.0) * edge * 1.4 * uRim;
    col += vec3(1.0, 0.28, 0.10) * pow(key, 2.5) * edge * 0.8 * uRim * uHeat;
  }
  // the floor pool throws warmth back up at his legs
  col += vec3(1.0, 0.44, 0.17) * smoothstep(0.55, 1.0, vUV.y) * 0.16 * uRim * a;

  float g = texture(uGrain, gl_FragCoord.xy / 512.0).r;
  col += (g - 0.5) * 0.018;

  float o = a * uOpacity;
  frag = vec4(col * o, o);
}`;
var F3_RINGS_FRONT = `#version 300 es
precision highp float;
in vec2 vUV;
uniform float uTime;
uniform float uAspect;
uniform float uRings;
uniform vec2  uFloor;
uniform float uCut;       // only rows below this are near-side floor
out vec4 frag;

void main(){
  vec2 p = vUV;
  if(p.y < uCut){ discard; }
  vec2 d = (p - uFloor) * vec2(uAspect, 1.0);
  d.y /= 0.30;
  float r = length(d);
  float a = atan(d.y, d.x);
  float e = 0.0;
  for(int i = 0; i < 5; i++){
    float fi = float(i);
    float R = 0.16 + fi * 0.135;
    float spin = uTime * (0.05 + fi * 0.023) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.4);
    float band = smoothstep(0.010, 0.0, abs(r - R));
    float sweep = 0.55 + 0.45 * sin(a * (1.0 + fi) + spin * 6.0);
    e += band * sweep * (1.0 - fi * 0.14);
  }
  float soft = smoothstep(uCut, uCut + 0.03, p.y);
  vec3 col = vec3(1.0, 0.56, 0.20) * e * 0.30 * uRings * soft;
  frag = vec4(col, 0.0);
}`;
var F3_POST = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uGrain;
uniform vec2 uRes;
uniform float uTime;
uniform float uAmount;
uniform float uAspect;
out vec4 frag;
void main(){
  vec2 j = vec2(fract(sin(uTime * 12.9898) * 43758.5453),
                fract(sin(uTime * 78.233) * 12345.6789));
  float g = texture(uGrain, vUV * (uRes / 512.0) + j).r - 0.5;
  vec2 v = (vUV - 0.5) * vec2(uAspect, 1.0);
  frag = vec4(vec3(g * uAmount), smoothstep(0.48, 1.2, length(v)) * 0.45);
}`;

// source-references/cinematic-portofilo-main/src/scene3/layout3.js
var YEARS = [
  {
    year: 2021,
    key: "Beginning",
    lines: ["New city", "New chapter", "Bigger dreams"]
  },
  {
    year: 2022,
    key: "Exploration",
    lines: ["Learned design", "Found direction"]
  },
  {
    year: 2023,
    key: "Practice",
    lines: ["Built skills", "Made projects", "Kept going"]
  },
  {
    year: 2024,
    key: "Growth",
    lines: ["Real projects", "Real people", "Real learning"]
  },
  {
    year: 2025,
    key: "Opportunities",
    lines: ["Collaborated", "Solved problems", "Stepped up"]
  },
  {
    year: 2026,
    key: "Next chapter",
    lines: ["Bigger goals", "More impact", "Still designing"]
  }
];
var REF2 = {
  nodes: [
    [0.2226, 0.1456],
    [0.3201, 0.2319],
    [0.4245, 0.294],
    [0.5373, 0.3382],
    [0.6648, 0.3683],
    [0.8064, 0.3776]
  ],
  // centre of each card's artwork, and the card's width as a fraction of frame
  cards: [
    [0.2047, 0.2875, 0.081],
    [0.3109, 0.3569, 0.088],
    [0.425, 0.4097, 0.095],
    [0.5375, 0.4583, 0.102],
    [0.6906, 0.5083, 0.11],
    [0.818, 0.5292, 0.124]
  ],
  pivot: [0.6991, 0.0483],
  // the clock's hand pivot
  // The dial is NOT concentric with the hand in the reference — it is a much
  // larger circle whose centre sits well above frame, which is why only a
  // shallow sweep of its rim is ever on screen. Centre offset from the pivot,
  // radius in height units.
  dial: [0, -0.2, 0.47],
  // Slightly LEFT of true centre, and a step NEARER than the deck: he renders
  // on the front canvas, over the cards, standing in front of his own journey.
  // Offset left and set LOW — nearer the viewer than the ring centre — so his
  // head rises only into the bottom rows of the 2023 card and his shoulders
  // clear its text block entirely: every card stays readable around him. The
  // ring system stays centred on the scene regardless.
  figure: [0.39, 0.974, 0.412],
  // centre x, feet y, height as frac of frame
  floor: [0.49, 0.955]
  // centre of the ring system, at his feet
};
function fitScene(w, h) {
  const refAspect = 16 / 9;
  const aspect = w / h;
  const portrait = aspect < 0.95;
  let scale;
  let ox = 0;
  let oy = 0;
  if (aspect >= refAspect) {
    scale = h / 720;
    ox = (w - 1280 * scale) * 0.5;
  } else {
    scale = w / 1280;
    oy = (h - 720 * scale) * 0.5;
  }
  const P = ([fx, fy]) => [ox + fx * 1280 * scale, oy + fy * 720 * scale];
  let nodes;
  let cards;
  let pivot;
  let floor;
  let figure;
  if (portrait) {
    const railX = w * 0.155;
    const top = h * 0.255;
    const step = h * 0.088;
    nodes = REF2.nodes.map((_, i) => [railX + i * w * 6e-3, top + i * step]);
    const cw = Math.min(w * 0.62, 330);
    cards = REF2.nodes.map((_, i) => ({
      x: w * 0.6,
      y: h * 0.5,
      w: cw,
      i
    }));
    pivot = [w * 0.52, h * 0.075];
    floor = [w * 0.5, h * 0.965];
    figure = { cx: w * 0.5, feet: h * 0.965, h: h * 0.3 };
  } else {
    nodes = REF2.nodes.map(P);
    cards = REF2.cards.map(([fx, fy, fw], i) => {
      const [x, y] = P([fx, fy]);
      return { x, y, w: fw * 1280 * scale, i };
    });
    pivot = P(REF2.pivot);
    floor = P(REF2.floor);
    figure = {
      cx: P([REF2.figure[0], 0])[0],
      feet: P([0, REF2.figure[1]])[1],
      h: REF2.figure[2] * 720 * scale
    };
  }
  const arc = fitCircle(nodes);
  const angles = nodes.map((n) => Math.atan2(n[1] - arc.cy, n[0] - arc.cx));
  const handAngles = nodes.map((n) => Math.atan2(n[1] - pivot[1], n[0] - pivot[0]));
  const dial = portrait ? { cx: pivot[0], cy: pivot[1] - h * 0.3, r: h * 0.4 } : {
    cx: pivot[0] + REF2.dial[0] * 720 * scale,
    cy: pivot[1] + REF2.dial[1] * 720 * scale,
    r: REF2.dial[2] * 720 * scale
  };
  return {
    w,
    h,
    scale,
    portrait,
    nodes,
    cards,
    pivot,
    dial,
    floor,
    figure,
    arc,
    angles,
    handAngles
  };
}
function fitCircle(pts) {
  const A = pts.map((p) => [p[0], p[1], 1]);
  const b = pts.map((p) => -(p[0] * p[0] + p[1] * p[1]));
  const [D, E, F] = solve3(A, b);
  const cx = -D / 2;
  const cy = -E / 2;
  return { cx, cy, r: Math.sqrt(Math.max(cx * cx + cy * cy - F, 1)) };
}
function solve3(A, b) {
  const N = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const r = [0, 0, 0];
  for (let k = 0; k < A.length; k++) {
    for (let i = 0; i < 3; i++) {
      r[i] += A[k][i] * b[k];
      for (let j = 0; j < 3; j++) N[i][j] += A[k][i] * A[k][j];
    }
  }
  for (let i = 0; i < 3; i++) {
    let p = i;
    for (let k = i + 1; k < 3; k++) if (Math.abs(N[k][i]) > Math.abs(N[p][i])) p = k;
    [N[i], N[p]] = [N[p], N[i]];
    [r[i], r[p]] = [r[p], r[i]];
    const d = N[i][i] || 1e-9;
    for (let k = i + 1; k < 3; k++) {
      const f = N[k][i] / d;
      for (let j = i; j < 3; j++) N[k][j] -= f * N[i][j];
      r[k] -= f * r[i];
    }
  }
  const x = [0, 0, 0];
  for (let i = 2; i >= 0; i--) {
    let s = r[i];
    for (let j = i + 1; j < 3; j++) s -= N[i][j] * x[j];
    x[i] = s / (N[i][i] || 1e-9);
  }
  return x;
}
function timeAt(layout2, px, py) {
  const pts = layout2.portrait ? layout2.nodes.map((n) => [n[0], n[1]]) : layout2.cards.map((c) => [c.x, c.y]);
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((px - ax) * dx + (py - ay) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const qx = ax + dx * t;
    const qy = ay + dy * t;
    const d = (px - qx) ** 2 + (py - qy) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i + t;
    }
  }
  return { u: best, dist: Math.sqrt(bestD) };
}
function angleAt(list, u) {
  const i = Math.max(0, Math.min(list.length - 2, Math.floor(u)));
  const t = Math.max(0, Math.min(1, u - i));
  let a = list[i];
  let b = list[i + 1];
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

// source-references/cinematic-portofilo-main/src/scene3/timeline3.js
var T3 = {
  warm: 0.25,
  rail: 0.8,
  railDur: 1.3,
  clock: 1.5,
  clockDur: 1.15,
  cards: 2.05,
  cardStagger: 0.11,
  cardDur: 0.75,
  figure: 2.75,
  rings: 3.15,
  energy: 3.5,
  live: 4.2
};
function sample3(t, n = 6) {
  const wake = smoothstep(0, 1, span(t, T3.warm, T3.warm + 1.8));
  const rail = easeOutCubic(span(t, T3.rail, T3.rail + T3.railDur));
  const clock = easeOutExpo(span(t, T3.clock, T3.clock + T3.clockDur));
  const cards = [];
  const nodes = [];
  for (let i = 0; i < n; i++) {
    const t0 = T3.cards + i * T3.cardStagger;
    cards.push(easeOutCubic(span(t, t0, t0 + T3.cardDur)));
    nodes.push(easeOutCubic(span(t, t0 - 0.22, t0 + 0.35)));
  }
  const figure = smoothstep(0, 1, span(t, T3.figure, T3.figure + 1.3));
  const rings = smoothstep(0, 1, span(t, T3.rings, T3.rings + 1.6));
  const energy = smoothstep(0, 1, span(t, T3.energy, T3.energy + 1.4));
  return {
    wake,
    rail,
    clock,
    cards,
    nodes,
    figure,
    rings,
    energy,
    // during the intro the hand sweeps to 2026 and settles there; afterwards
    // the pointer owns it
    introU: lerp(0, 5, easeOutExpo(span(t, T3.clock + 0.3, T3.clock + 2.4))),
    handAuthority: 1 - smoothstep(0, 1, span(t, T3.live - 0.6, T3.live + 0.4)),
    grain: lerp(0.075, 0.036, smoothstep(0, 1, span(t, 0.4, T3.rings))),
    live: t >= T3.live,
    progress: clamp(t / T3.live)
  };
}

// source-references/cinematic-portofilo-main/src/scene3/chrono.js
var Chrono = class {
  constructor(canvas, gl, front = null) {
    this.canvas = canvas;
    this.gl = gl;
    this.progs = {
      room: program(gl, V3, F3_ROOM, "room"),
      track: program(gl, V3, F3_TRACK, "track"),
      clock: program(gl, V3, F3_CLOCK, "clock"),
      figure: program(gl, V3_QUAD, F3_FIGURE, "figure"),
      ringsFront: program(gl, V3, F3_RINGS_FRONT, "ringsFront"),
      post: program(gl, V3, F3_POST, "post")
    };
    this.quad = unitQuad(gl);
    this.tex = { grain: texture(gl, { wrap: "repeat" }), figure: texture(gl) };
    this.front = front ? {
      canvas: front.canvas,
      gl: front.gl,
      progs: {
        figure: program(front.gl, V3_QUAD, F3_FIGURE, "figure/front"),
        ringsFront: program(front.gl, V3, F3_RINGS_FRONT, "ringsFront/front")
      },
      quad: unitQuad(front.gl),
      tex: {
        grain: texture(front.gl, { wrap: "repeat" }),
        figure: texture(front.gl)
      }
    } : null;
    this.layout = null;
    this.res = [1, 1];
    this.u = 5;
    this.targetU = 5;
    this.heat = 0;
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false };
    this.active = 5;
  }
  async load() {
    const [grain, fig] = await Promise.all([
      loadImage("public/tex/grain.png"),
      loadImage("public/years/figure.png")
    ]);
    upload(this.gl, this.tex.grain, grain);
    upload(this.gl, this.tex.figure, fig);
    if (this.front) {
      upload(this.front.gl, this.front.tex.grain, grain);
      upload(this.front.gl, this.front.tex.figure, fig);
    }
    this.figAspect = fig.width / fig.height;
  }
  resize(w, h, dpr) {
    const W = Math.round(w * dpr);
    const H = Math.round(h * dpr);
    if (this.canvas.width !== W || this.canvas.height !== H) {
      this.canvas.width = W;
      this.canvas.height = H;
    }
    this.res = [W, H];
    this.cssW = w;
    this.cssH = h;
    this.dpr = dpr;
    this.layout = fitScene(w, h);
    this.gl.viewport(0, 0, W, H);
    if (this.front) {
      const fc = this.front.canvas;
      if (fc.width !== W || fc.height !== H) {
        fc.width = W;
        fc.height = H;
      }
      this.front.gl.viewport(0, 0, W, H);
    }
    return this.layout;
  }
  /** Normalised (0..1) screen position, from CSS pixels. */
  _n(x, y) {
    return [x / this.cssW, y / this.cssH];
  }
  render(t, dt) {
    const gl = this.gl;
    const L = this.layout;
    if (!L) return null;
    const [W, H] = this.res;
    const aspect = W / H;
    const s = sample3(t, YEARS.length);
    const wanted = lerp(this.targetU, s.introU, s.handAuthority);
    this.u = clamp(damp(this.u, wanted, 4.2, dt), 0, YEARS.length - 1);
    this.active = Math.max(0, Math.min(YEARS.length - 1, Math.round(this.u)));
    this.heat = damp(this.heat, s.energy, 3, dt);
    const p = this.pointer;
    p.x = damp(p.x, p.inside ? p.tx : 0, 2.6, dt);
    p.y = damp(p.y, p.inside ? p.ty : 0, 2.6, dt);
    const par = s.live ? 1 : 0;
    const camX = -p.x * 0.01 * par;
    const camY = -p.y * 6e-3 * par;
    const hand = angleAt(L.handAngles, this.u);
    const last2 = YEARS.length - 1;
    const i0 = Math.max(0, Math.min(last2, Math.floor(this.u) || 0));
    const i1 = Math.min(last2, i0 + 1);
    const activePos = this._n(
      lerp(L.cards[i0].x, L.cards[i1].x, clamp(this.u - i0, 0, 1)),
      L.cards[this.active].y
    );
    const fu = clamp(this.u - i0, 0, 1);
    const nodeScr = this._n(
      lerp(L.nodes[i0][0], L.nodes[i1][0], fu),
      lerp(L.nodes[i0][1], L.nodes[i1][1], fu)
    );
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindVertexArray(this.quad);
    const pivotN = this._n(L.pivot[0], L.pivot[1]);
    const floorN = this._n(L.floor[0], L.floor[1]);
    {
      const pr = this.progs.room;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.uniform1f(pr.u.uWake, s.wake);
      gl.uniform1f(pr.u.uRings, s.rings);
      gl.uniform2f(pr.u.uFloor, floorN[0] + camX, floorN[1] + camY);
      gl.uniform2f(pr.u.uPivot, pivotN[0] + camX, pivotN[1] + camY);
      gl.uniform1f(pr.u.uHeat, this.heat);
      gl.uniform2f(pr.u.uActive, activePos[0], activePos[1]);
      gl.uniform2f(pr.u.uFig, L.figure.cx / this.cssW, L.figure.feet / this.cssH);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.blendFunc(gl.ONE, gl.ONE);
    {
      const pr = this.progs.track;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, aspect);
      const cN = this._n(L.arc.cx, L.arc.cy);
      gl.uniform3f(
        pr.u.uArc,
        cN[0] + camX * 0.6,
        cN[1] + camY * 0.6,
        L.arc.r / this.cssH
      );
      gl.uniform2f(pr.u.uSpan, L.angles[0], L.angles[L.angles.length - 1]);
      gl.uniform1f(pr.u.uReveal, s.rail);
      gl.uniform1f(pr.u.uActiveU, this.u);
      gl.uniform1f(pr.u.uHeat, this.heat);
      for (let i = 0; i < L.nodes.length; i++) {
        const n = this._n(L.nodes[i][0], L.nodes[i][1]);
        gl.uniform2f(pr.u[`uNodes[${i}]`], n[0] + camX * 0.6, n[1] + camY * 0.6);
        gl.uniform1f(pr.u[`uNodeIn[${i}]`], s.nodes[i]);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    this._drawFigure(t, s, W, H, aspect, camX, camY, activePos, floorN);
    gl.blendFunc(gl.ONE, gl.ONE);
    {
      const pr = this.progs.clock;
      gl.useProgram(pr.p);
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.uniform2f(pr.u.uPivot, pivotN[0] + camX, pivotN[1] + camY);
      const dc = this._n(L.dial.cx, L.dial.cy);
      gl.uniform2f(pr.u.uDialC, dc[0] + camX, dc[1] + camY);
      gl.uniform1f(pr.u.uDial, L.dial.r / this.cssH);
      gl.uniform1f(pr.u.uReveal, s.clock);
      gl.uniform1f(pr.u.uHand, hand);
      gl.uniform1f(pr.u.uHand2, hand + 1.29);
      gl.uniform2f(pr.u.uTarget, nodeScr[0], nodeScr[1]);
      gl.uniform1f(pr.u.uBeam, s.energy);
      gl.uniform1f(pr.u.uHeat, this.heat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    {
      const pr = this.progs.post;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAmount, s.grain);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null);
    return s;
  }
  /**
   * The figure and the near ring arcs. On a desktop frame these draw on the
   * front context — the transparent canvas stacked over the card deck — so he
   * stands IN FRONT of the timeline, cards passing behind his shoulders, the
   * mechanism's near side still crossing in front of his shoes. In portrait
   * the single staged card is the content and he belongs behind it, so the
   * passes fall back to the main canvas (as they do when the browser refuses
   * a second context).
   */
  _drawFigure(t, s, W, H, aspect, camX, camY, activePos, floorN) {
    const front = this.front && !this.layout.portrait ? this.front : null;
    const g = front ? front.gl : this.gl;
    const progs = front ? front.progs : this.progs;
    const tex = front ? front.tex : this.tex;
    const L = this.layout;
    if (front) {
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.bindVertexArray(front.quad);
    } else if (this.front) {
      const fg = this.front.gl;
      fg.clearColor(0, 0, 0, 0);
      fg.clear(fg.COLOR_BUFFER_BIT);
    }
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    {
      const pr = progs.figure;
      g.useProgram(pr.p);
      const fh = L.figure.h * this.dpr;
      const fw = fh * this.figAspect;
      const fx = L.figure.cx * this.dpr - fw * 0.5 + camX * W * 0.35;
      const fy = L.figure.feet * this.dpr - fh + camY * H * 0.35;
      g.uniform4f(pr.u.uRect, fx, fy, fw, fh);
      g.uniform2f(pr.u.uRes, W, H);
      g.uniform1i(pr.u.uFig, bind(g, tex.figure, 0));
      g.uniform1i(pr.u.uGrain, bind(g, tex.grain, 1));
      g.uniform1f(pr.u.uOpacity, s.figure);
      g.uniform1f(pr.u.uRim, 0.5 + 0.7 * s.rings);
      g.uniform1f(pr.u.uHeat, this.heat);
      const lx = activePos[0] - L.figure.cx / this.cssW;
      g.uniform2f(pr.u.uLightDir, lx * aspect, -0.42);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }
    g.blendFunc(g.ONE, g.ONE);
    {
      const pr = progs.ringsFront;
      g.useProgram(pr.p);
      g.uniform1f(pr.u.uTime, t);
      g.uniform1f(pr.u.uAspect, aspect);
      g.uniform1f(pr.u.uRings, s.rings);
      g.uniform2f(pr.u.uFloor, floorN[0] + camX, floorN[1] + camY);
      g.uniform1f(pr.u.uCut, L.figure.feet / this.cssH - 0.055);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }
    if (front) {
      g.bindVertexArray(null);
    } else {
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    }
  }
};

// source-references/cinematic-portofilo-main/src/scene3/boot3.js
async function initChrono() {
  const section = document.getElementById("chrono");
  const canvas = document.getElementById("chronoStage");
  const deck = document.getElementById("chronoDeck");
  if (!section || !canvas || !deck) return null;
  const gl = createGL(canvas);
  if (!gl) {
    section.classList.add("is-fallback");
    return null;
  }
  const frontCanvas = document.getElementById("chronoFront");
  const glFront = frontCanvas ? createGL(frontCanvas, { alpha: true }) : null;
  const reduced2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarseMQ = matchMedia("(pointer: coarse)");
  const chrono = new Chrono(
    canvas,
    gl,
    glFront ? { canvas: frontCanvas, gl: glFront } : null
  );
  await chrono.load();
  function setTarget(u) {
    chrono.targetU = Math.max(0, Math.min(YEARS.length - 1, u));
  }
  const cards = YEARS.map((y, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "yr";
    el.dataset.i = String(i);
    el.setAttribute("aria-label", `${y.year} \u2014 ${y.key}`);
    el.innerHTML = `<span class="yr__frame"><img class="yr__img" src="public/years/${y.year}.jpg" alt="" loading="lazy" decoding="async"><span class="yr__body"><span class="yr__year">${y.year}</span><span class="yr__key">${y.key}</span><span class="yr__lines">${y.lines.map((l) => `<i>${l}</i>`).join("")}</span></span><svg class="yr__go" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 L12 4 M6 4 H12 V10" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span>`;
    deck.appendChild(el);
    return el;
  });
  const labels = YEARS.map((y, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "yr-tag";
    el.textContent = String(y.year);
    el.tabIndex = -1;
    el.setAttribute("aria-label", `Show ${y.year}`);
    el.addEventListener("click", () => setTarget(i));
    el.addEventListener("pointerenter", () => {
      if (!coarseMQ.matches) setTarget(i);
    });
    deck.appendChild(el);
    return el;
  });
  const state = { started: 0, running: false, visible: false, raf: 0, last: 0 };
  function place() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const L = chrono.resize(window.innerWidth, window.innerHeight, dpr);
    const portrait = L.portrait;
    for (let i = 0; i < cards.length; i++) {
      const c = L.cards[i];
      const el = cards[i];
      const w = portrait ? c.w : c.w * 1.62;
      el.style.width = `${w}px`;
      el.style.left = `${c.x}px`;
      el.style.top = `${c.y}px`;
      const tilt = portrait ? 0 : (L.angles[i] - L.angles[L.angles.length - 1]) * 14;
      el.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
      el.style.setProperty("--depth", String(i));
      const n = L.nodes[i];
      labels[i].style.left = `${n[0]}px`;
      labels[i].style.top = `${n[1]}px`;
      labels[i].style.fontSize = `${Math.max(19, c.w * 0.3)}px`;
    }
    section.classList.toggle("is-portrait", portrait);
  }
  place();
  let resizeId;
  window.addEventListener("resize", () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(place, 140);
  });
  section.addEventListener("pointermove", (e) => {
    if (coarseMQ.matches) return;
    const r = canvas.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    chrono.pointer.tx = px / r.width * 2 - 1;
    chrono.pointer.ty = py / r.height * 2 - 1;
    chrono.pointer.inside = true;
    const { u, dist } = timeAt(chrono.layout, px, py);
    if (dist < r.height * 0.55) setTarget(u);
  }, { passive: true });
  section.addEventListener("pointerleave", () => {
    chrono.pointer.inside = false;
  });
  cards.forEach((el, i) => {
    el.addEventListener("pointerenter", () => {
      if (!coarseMQ.matches) setTarget(i);
    });
    el.addEventListener("click", () => setTarget(i));
    el.addEventListener("focus", () => setTarget(i));
  });
  let lastActive = -1;
  const frame2 = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1e3 || 0.016);
    state.last = now;
    const t = reduced2 ? T3.live + 2 : (now - state.started) / 1e3;
    const s = chrono.render(t, dt);
    if (s) {
      if (s.live) section.classList.add("is-live");
      for (let i = 0; i < cards.length; i++) {
        const near = 1 - Math.min(1, Math.abs(i - chrono.u));
        cards[i].style.setProperty("--in", s.cards[i].toFixed(3));
        cards[i].style.setProperty("--near", near.toFixed(3));
        labels[i].style.setProperty("--in", s.nodes[i].toFixed(3));
        labels[i].style.setProperty("--near", near.toFixed(3));
      }
      if (chrono.active !== lastActive) {
        lastActive = chrono.active;
        cards.forEach((el, i) => el.classList.toggle("is-active", i === chrono.active));
        labels.forEach((el, i) => el.classList.toggle("is-active", i === chrono.active));
        section.dataset.year = String(YEARS[chrono.active].year);
      }
    }
    state.raf = requestAnimationFrame(frame2);
  };
  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    state.raf = requestAnimationFrame(frame2);
  };
  const stop = () => {
    state.running = false;
    cancelAnimationFrame(state.raf);
  };
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start();
      else stop();
    }
  }, { threshold: 0.22 }).observe(section);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stop();
    else if (state.visible) start();
  });
  window.__shot3 = async (name = "chrono", at = null) => {
    const t = at !== null ? at : (performance.now() - state.started) / 1e3;
    chrono.render(t, 0.016);
    const flat = document.createElement("canvas");
    flat.width = canvas.width;
    flat.height = canvas.height;
    const c2 = flat.getContext("2d");
    c2.drawImage(canvas, 0, 0);
    if (chrono.front) c2.drawImage(chrono.front.canvas, 0, 0);
    const url = flat.toDataURL("image/png");
    await fetch(
      `/p/cinematic-portofilo-main/__shot?name=${encodeURIComponent(name)}`,
      { method: "POST", body: url }
    );
    return `${canvas.width}x${canvas.height} @ t=${t.toFixed(2)}`;
  };
  window.__chrono = chrono;
  return { chrono, section, setTarget };
}

// source-references/cinematic-portofilo-main/src/gl/shaders4.js
var V4 = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main(){
  // y-DOWN to match CSS-normalised coordinates, same convention as scene 3
  vUV = vec2(aPos.x, 1.0 - aPos.y);
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;
var F4_ROOM = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uPlate;
uniform sampler2D uGrain;
uniform vec4  uCover;    // xy scale, zw offset: viewport uv -> plate uv
uniform float uTime;
uniform float uAspect;
uniform float uWake;     // global exposure 0..1
uniform float uRing;     // overhead structure light
uniform float uFloorL;   // floor circle light
uniform float uSpark;    // ignition sweep 0..1 around the circle
uniform float uPerson;   // his arrival warms the centre glow
uniform vec2  uPar;      // pointer parallax, -1..1
uniform float uDolly;    // scroll push-in 0..1
uniform vec4  uEllA;     // outer floor ellipse, frame fractions (cx cy rx ry)
uniform vec4  uEllB;     // inner floor ellipse
uniform vec4  uRingE;    // overhead ring ellipse
out vec4 frag;

float ellDist(vec2 p, vec4 e){
  vec2 d = (p - e.xy) / e.zw;
  return length(d);
}

void main(){
  // parallax + dolly live in plate space: the room drifts against the cards
  // and eases toward the camera as the visitor scrolls
  vec2 uv = vUV;
  uv = (uv - 0.5) * (1.0 - 0.028 * uDolly) + 0.5;
  uv += vec2(-uPar.x * 0.006, -uPar.y * 0.004);
  vec2 p = uv * uCover.xy + uCover.zw;      // frame fractions 0..1
  p = clamp(p, 0.001, 0.999);

  vec3 base = texture(uPlate, p).rgb;

  // ---- staged lighting ----------------------------------------------------
  // the room is never fully dark - an ember floor - and reaches full only
  // when the deck has assembled
  float zone = 1.0;
  // overhead structure: everything above the horizon band answers to uRing
  float top = smoothstep(0.42, 0.12, p.y);
  zone = mix(zone, uRing, top);
  // floor: everything below answers to uFloorL
  float low = smoothstep(0.55, 0.78, p.y);
  zone = mix(zone, uFloorL, low);
  vec3 col = base * (0.05 + 0.95 * zone * uWake);

  // ---- the floor circle, live ---------------------------------------------
  // additive glints riding exactly on the baked ellipses; during ignition a
  // hot spark sweeps the ring and leaves it lit behind itself
  float aA = atan((p.y - uEllA.y) / uEllA.w, (p.x - uEllA.x) / uEllA.z);
  float sweep = uSpark * 6.9 - 3.45;        // -pi..pi as the spark travels
  float litA = smoothstep(0.06, -0.4, aA - sweep) + step(6.85, uSpark * 6.9);
  float dA = abs(ellDist(p, uEllA) - 1.0);
  float lineA = exp(-dA * dA * 2600.0);
  float dB = abs(ellDist(p, uEllB) - 1.0);
  float lineB = exp(-dB * dB * 2200.0);
  // whisper-level: the plate already carries the lit lines, these only breathe
  float breathe = 0.90 + 0.10 * sin(uTime * 0.8 + p.x * 4.0);
  col += vec3(1.0, 0.86, 0.68) * lineA * 0.15 * uFloorL * min(litA, 1.0) * breathe;
  col += vec3(1.0, 0.78, 0.58) * lineB * 0.09 * uFloorL * breathe;
  // the spark head itself
  vec2 head = uEllA.xy + vec2(cos(sweep) * uEllA.z, sin(sweep) * uEllA.w);
  vec2 hd = (p - head) * vec2(uAspect, 1.0);
  col += vec3(1.0, 0.75, 0.45) * exp(-dot(hd, hd) * 2400.0)
       * uFloorL * (1.0 - step(0.999, uSpark)) * 0.8;

  // ---- the overhead ring, live --------------------------------------------
  float dR = abs(ellDist(p, uRingE) - 1.0);
  float rim = exp(-dR * dR * 900.0) * smoothstep(0.02, 0.10, p.y);
  col += vec3(1.0, 0.92, 0.80) * rim * 0.12 * uRing
       * (0.75 + 0.25 * sin(uTime * 0.6 + p.x * 9.0));

  // ---- centre glow: the stage light that receives him ---------------------
  vec2 g = (p - vec2(0.499, 0.70)) * vec2(uAspect * 0.62, 4.4);
  float pool = exp(-dot(g, g) * 5.5);
  col += vec3(1.0, 0.62, 0.33) * pool * 0.06 * (0.35 + 0.65 * uPerson) * uFloorL;

  // ---- wet-floor shimmer --------------------------------------------------
  // the baked reflections already streak the tiles; a slow-scrolling grain
  // multiplied over the bright parts makes the water feel live
  float wet = smoothstep(0.62, 0.9, p.y) * smoothstep(0.35, 0.12, abs(p.x - 0.5) - 0.18);
  float g1 = texture(uGrain, p * vec2(3.0, 1.2) + vec2(0.0, uTime * 0.015)).r;
  float lum = dot(base, vec3(0.35, 0.45, 0.2));
  col += base * (g1 - 0.5) * wet * smoothstep(0.05, 0.35, lum) * 0.38 * uFloorL;

  frag = vec4(col, 1.0);
}`;

// source-references/cinematic-portofilo-main/src/scene4/layout4.js
var FRAME = [1600, 900];
var CARDS = [
  {
    id: "p01_timeless",
    title: "Timeless Experiences",
    box: [213, 72, 384, 273],
    depth: 0.45,
    tint: [0.309, 0.334, 0.382]
  },
  {
    id: "p02_game",
    title: "More Than A Game",
    box: [63, 251, 428, 269],
    depth: 0.25,
    tint: [0.249, 0.267, 0.295]
  },
  {
    id: "p03_build",
    title: "Build Without Limits",
    box: [566, 41, 471, 288],
    depth: 0.6,
    tint: [0.414, 0.291, 0.291]
  },
  {
    id: "p04_driven",
    title: "Driven by Better Design",
    box: [998, 95, 460, 377],
    depth: 0.45,
    tint: [0.322, 0.278, 0.261]
  },
  {
    id: "p05_ideas",
    title: "Your Ideas In Motion",
    box: [394, 358, 232, 198],
    depth: 0.8,
    tint: [0.39, 0.303, 0.234]
  },
  {
    id: "p06_sound",
    title: "Sound & Second Motion",
    box: [568, 364, 173, 203],
    depth: 0.9,
    tint: [0.336, 0.324, 0.333]
  },
  {
    id: "p07_food",
    title: "Good Food Brighter Moods",
    box: [698, 366, 211, 204],
    depth: 1,
    tint: [0.336, 0.243, 0.217]
  },
  {
    id: "p08_travel",
    title: "Travel Explore Belong",
    box: [844, 370, 195, 206],
    depth: 0.9,
    tint: [0.26, 0.32, 0.366]
  },
  {
    id: "p09_space",
    title: "Find Your Space",
    box: [988, 364, 231, 208],
    depth: 0.8,
    tint: [0.336, 0.283, 0.269]
  },
  {
    id: "p10_play",
    title: "Play Create Repeat",
    box: [1181, 251, 355, 242],
    depth: 0.3,
    tint: [0.448, 0.305, 0.235]
  },
  {
    id: "p11_cleaner",
    title: "Designing A Cleaner Tomorrow",
    box: [118, 467, 345, 243],
    depth: 0.1,
    tint: [0.311, 0.339, 0.263]
  },
  {
    id: "p12_steps",
    title: "Small Steps Big Change",
    box: [1139, 478, 325, 234],
    depth: 0.1,
    tint: [0.31, 0.317, 0.302]
  }
];
var PERSON = { x: 718, y: 483, w: 160, h: 335 };
var FLOOR_OUT = [798, 735, 372, 80];
var FLOOR_IN = [798, 741, 240, 57];
var RING = [802, 34, 392, 148];
function fitCover(w, h) {
  const s = Math.max(w / FRAME[0], h / FRAME[1]);
  return { s, ox: (w - FRAME[0] * s) / 2, oy: (h - FRAME[1] * s) / 2 };
}
var PORTRAIT = /* @__PURE__ */ new Map([
  [2, { cx: 0.5, cy: 0.235, w: 0.8 }],
  // build
  [0, { cx: 0.235, cy: 0.385, w: 0.5 }],
  // timeless
  [3, { cx: 0.77, cy: 0.39, w: 0.48 }],
  // driven
  [6, { cx: 0.325, cy: 0.53, w: 0.29 }],
  // food
  [7, { cx: 0.675, cy: 0.53, w: 0.29 }],
  // travel
  [10, { cx: 0.2, cy: 0.815, w: 0.48 }],
  // cleaner
  [11, { cx: 0.8, cy: 0.815, w: 0.48 }]
  // steps
]);

// source-references/cinematic-portofilo-main/src/scene4/gallery.js
var Gallery = class {
  constructor(canvas, gl) {
    this.canvas = canvas;
    this.gl = gl;
    this.progs = {
      room: program(gl, V4, F4_ROOM, "room4"),
      post: program(gl, V4, F3_POST, "post4")
    };
    this.quad = unitQuad(gl);
    this.tex = { plate: texture(gl), grain: texture(gl, { wrap: "repeat" }) };
    this.par = { x: 0, y: 0 };
    this.dolly = 0;
  }
  async load() {
    const [plate, grain] = await Promise.all([
      loadImage("public/projects/plate.jpg"),
      loadImage("public/tex/grain.png")
    ]);
    upload(this.gl, this.tex.plate, plate);
    upload(this.gl, this.tex.grain, grain);
  }
  resize(w, h, dpr) {
    const W = Math.round(w * dpr);
    const H = Math.round(h * dpr);
    if (this.canvas.width !== W || this.canvas.height !== H) {
      this.canvas.width = W;
      this.canvas.height = H;
    }
    this.res = [W, H];
    this.cssW = w;
    this.cssH = h;
    this.fit = fitCover(w, h);
    this.gl.viewport(0, 0, W, H);
    return this.fit;
  }
  /** An ellipse in frame px -> frame fractions for the shader. */
  _ell([cx, cy, rx, ry]) {
    return [cx / FRAME[0], cy / FRAME[1], rx / FRAME[0], ry / FRAME[1]];
  }
  render(t, s) {
    const gl = this.gl;
    const [W, H] = this.res;
    const f = this.fit;
    const sx = this.cssW / (FRAME[0] * f.s);
    const sy = this.cssH / (FRAME[1] * f.s);
    const ox = -f.ox / (FRAME[0] * f.s);
    const oy = -f.oy / (FRAME[1] * f.s);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindVertexArray(this.quad);
    {
      const pr = this.progs.room;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uPlate, bind(gl, this.tex.plate, 0));
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 1));
      gl.uniform4f(pr.u.uCover, sx, sy, ox, oy);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, W / H);
      gl.uniform1f(pr.u.uWake, s.wake);
      gl.uniform1f(pr.u.uRing, s.ring);
      gl.uniform1f(pr.u.uFloorL, s.floor);
      gl.uniform1f(pr.u.uSpark, s.spark);
      gl.uniform1f(pr.u.uPerson, s.person);
      gl.uniform2f(pr.u.uPar, this.par.x, this.par.y);
      gl.uniform1f(pr.u.uDolly, this.dolly);
      gl.uniform4f(pr.u.uEllA, ...this._ell(FLOOR_OUT));
      gl.uniform4f(pr.u.uEllB, ...this._ell(FLOOR_IN));
      gl.uniform4f(pr.u.uRingE, ...this._ell(RING));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    {
      const pr = this.progs.post;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uGrain, bind(gl, this.tex.grain, 0));
      gl.uniform2f(pr.u.uRes, W, H);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAmount, s.grain);
      gl.uniform1f(pr.u.uAspect, W / H);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null);
  }
};

// source-references/cinematic-portofilo-main/src/scene4/timeline4.js
var T2 = {
  wake: [0, 0.85],
  // black -> faint room
  ring: [0.5, 1.55],
  // overhead rim lights, with a strike of flicker
  floor: [0.85, 1.95],
  // circle ignition + travelling spark
  deck: [1.25, 3.4],
  // the whole card system assembles inside this window
  person: [2.75, 3.85],
  // he arrives once his gallery is mostly up
  labels: [3.3, 4.35],
  // captions
  live: 4.1
  // floats + pointer authority from here
};
var T4 = T2;
var clamp01 = (v) => Math.min(1, Math.max(0, v));
var span2 = ([a, b], t) => clamp01((t - a) / (b - a));
var ease = (v) => v * v * (3 - 2 * v);
function sample4(t) {
  const wake = ease(span2(T2.wake, t));
  const ringIn = span2(T2.ring, t);
  const flicker = ringIn >= 1 ? 1 : ringIn * (0.55 + 0.45 * Math.abs(Math.sin(ringIn * 21)));
  const floor = ease(span2(T2.floor, t));
  const deck = span2(T2.deck, t);
  const person = ease(span2(T2.person, t));
  const labels = span2(T2.labels, t);
  return {
    wake: 0.3 * wake + 0.7 * ease(deck),
    // full brightness rides the deck
    ring: ease(ringIn) * 0.4 + flicker * 0.6,
    floor,
    spark: floor,
    // ignition sweep position 0..1
    deck,
    person,
    labels,
    live: t >= T2.live,
    grain: 0.05 + 0.03 * wake
  };
}
function cardIn(deck, order, n) {
  const spread = 0.55;
  const start = order / Math.max(1, n - 1) * spread;
  const dur = 1 - spread;
  return clamp01((deck - start) / dur);
}
function popEase(v) {
  const s = 1.35;
  const u = v - 1;
  return 1 + u * u * ((s + 1) * u + s);
}

// source-references/cinematic-portofilo-main/src/scene4/boot4.js
var damp2 = (v, to, k, dt) => v + (to - v) * (1 - Math.exp(-k * dt));
async function initGallery() {
  const section = document.getElementById("gallery");
  const canvas = document.getElementById("galleryStage");
  const deck = document.getElementById("galleryDeck");
  const person = document.getElementById("galleryPerson");
  if (!section || !canvas || !deck || !person) return null;
  const gl = createGL(canvas);
  if (!gl) {
    section.classList.add("is-fallback", "is-set");
    return null;
  }
  const gallery = new Gallery(canvas, gl);
  await gallery.load();
  const reduced2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const labels = [...section.querySelectorAll(".g-label")];
  const num = document.getElementById("galleryNum");
  const order = CARDS.map((c, i) => i).sort((a, b) => CARDS[b].depth - CARDS[a].depth);
  const rank = [];
  order.forEach((ci, k) => {
    rank[ci] = k;
  });
  const cards = CARDS.map((c, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "g-card";
    el.dataset.i = String(i);
    el.setAttribute("aria-label", `Project \u2014 ${c.title}`);
    el.style.setProperty(
      "--tint",
      `rgba(${c.tint.map((v, k) => k < 3 ? Math.round(v * 255) : v)}, 0.5)`
    );
    el.style.zIndex = String(10 + Math.round((1 - c.depth) * 20));
    el.style.setProperty("--i", String(i));
    el.innerHTML = `<span class="g-card__in"><img src="public/projects/${c.id}.png" alt="" draggable="false" loading="eager" decoding="async"></span>`;
    deck.appendChild(el);
    return el;
  });
  person.style.zIndex = "34";
  let portrait = false;
  function place() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const f = gallery.resize(w, h, dpr);
    portrait = w / h < 0.75;
    section.classList.toggle("is-portrait", portrait);
    for (let i = 0; i < cards.length; i++) {
      const c = CARDS[i];
      const el = cards[i];
      if (portrait) {
        const p = PORTRAIT.get(i);
        if (!p) {
          el.style.display = "none";
          continue;
        }
        el.style.display = "";
        const cw = p.w * w;
        el.style.width = `${cw}px`;
        el.style.left = `${p.cx * w - cw / 2}px`;
        el.style.top = `${p.cy * h - cw * c.box[3] / c.box[2] / 2}px`;
      } else {
        el.style.display = "";
        el.style.width = `${c.box[2] * f.s}px`;
        el.style.left = `${c.box[0] * f.s + f.ox}px`;
        el.style.top = `${c.box[1] * f.s + f.oy}px`;
      }
    }
    if (num && !portrait) {
      num.style.left = `${588 * f.s + f.ox}px`;
      num.style.top = `${46 * f.s + f.oy}px`;
      num.style.fontSize = `${Math.max(10, 15 * f.s)}px`;
    }
    person.style.width = `${PERSON.w * f.s}px`;
    person.style.left = `${PERSON.x * f.s + f.ox}px`;
    person.style.top = `${PERSON.y * f.s + f.oy}px`;
  }
  place();
  let resizeId;
  window.addEventListener("resize", () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(place, 140);
  });
  const ptr = { tx: 0, ty: 0, x: 0, y: 0, inside: false };
  section.addEventListener("pointermove", (e) => {
    const r = section.getBoundingClientRect();
    ptr.tx = (e.clientX - r.left) / r.width * 2 - 1;
    ptr.ty = (e.clientY - r.top) / r.height * 2 - 1;
    ptr.inside = true;
  }, { passive: true });
  section.addEventListener("pointerleave", () => {
    ptr.inside = false;
  });
  deck.addEventListener("pointerover", (e) => {
    if (e.target.closest(".g-card")) deck.classList.add("is-hot");
  });
  deck.addEventListener("pointerout", (e) => {
    if (!e.relatedTarget || !e.relatedTarget.closest(".g-card")) {
      deck.classList.remove("is-hot");
    }
  });
  const state = { started: 0, running: false, visible: false, raf: 0, last: 0, set: false };
  const frame2 = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1e3 || 0.016);
    state.last = now;
    const t = reduced2 ? T4.live + 2 : (now - state.started) / 1e3;
    const s = sample4(t);
    const r = section.getBoundingClientRect();
    const room = section.offsetHeight - window.innerHeight;
    const sp = room > 4 ? Math.min(1, Math.max(0, -r.top / room)) : 0;
    ptr.x = damp2(ptr.x, ptr.inside ? ptr.tx : 0, 2.8, dt);
    ptr.y = damp2(ptr.y, ptr.inside ? ptr.ty : 0, 2.8, dt);
    gallery.par.x = ptr.x;
    gallery.par.y = ptr.y;
    gallery.dolly = sp;
    gallery.render(t, s);
    const live = s.live ? 1 : 0;
    deck.style.transform = `rotateY(${(ptr.x * 2.1 * live).toFixed(3)}deg) rotateX(${(-ptr.y * 1.4 * live).toFixed(3)}deg) scale(${(1 + sp * 0.045).toFixed(4)})`;
    for (let i = 0; i < cards.length; i++) {
      if (portrait && !PORTRAIT.get(i)) continue;
      const el = cards[i];
      const d = CARDS[i].depth;
      const e = popEase(cardIn(s.deck, rank[i], cards.length));
      const rise = (1 - e) * (0.42 * window.innerHeight);
      const str = (6 + (1 - d) * 26) * live;
      const tx = ptr.x * str;
      const ty = ptr.y * str * 0.55;
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${(ty + rise).toFixed(2)}px, 0) rotateX(${((1 - e) * -24).toFixed(2)}deg) rotateZ(${((1 - e) * (i % 2 ? 3.5 : -3.5)).toFixed(2)}deg) scale(${(0.84 + e * 0.16).toFixed(4)})`;
      const op = Math.min(1, Math.max(0, e * 2.4));
      el.style.opacity = op.toFixed(3);
      if (e < 0.995) {
        el.style.filter = `blur(${((1 - Math.min(1, e)) * 7).toFixed(2)}px)`;
      } else if (el.style.filter) {
        el.style.filter = "";
      }
    }
    const pe = s.person;
    person.style.transform = `translate3d(${(ptr.x * -9 * live).toFixed(2)}px, ${(ptr.y * -5 * live + (1 - pe) * 34).toFixed(2)}px, 0) scale(${(0.985 + pe * 0.015 + sp * 0.03).toFixed(4)})`;
    person.style.opacity = pe.toFixed(3);
    if (s.labels > 0 && !state.set) {
      state.set = true;
      section.classList.add("is-labels");
    }
    if (s.live) section.classList.add("is-live");
    state.raf = requestAnimationFrame(frame2);
  };
  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    state.raf = requestAnimationFrame(frame2);
  };
  const stop = () => {
    state.running = false;
    cancelAnimationFrame(state.raf);
  };
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start();
      else stop();
    }
  }, { threshold: 0.22 }).observe(section);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stop();
    else if (state.visible) start();
  });
  labels.forEach((el, i) => el.style.setProperty("--li", String(i)));
  window.__shot4 = async (name = "gallery", at = null) => {
    const t = at !== null ? at : (performance.now() - state.started) / 1e3;
    gallery.render(t, sample4(t));
    const url = canvas.toDataURL("image/png");
    await fetch(`/p/cinematic-portofilo-main/__shot?name=${encodeURIComponent(name)}`, { method: "POST", body: url });
    return `${canvas.width}x${canvas.height} @ t=${t.toFixed(2)}`;
  };
  window.__gallery = { gallery, state, section };
  return { gallery, section };
}

// source-references/cinematic-portofilo-main/src/gl/shaders6.js
var V6 = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main(){
  vUV = vec2(aPos.x, 1.0 - aPos.y);
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;
var F6_PLATE = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uPlate;
uniform sampler2D uGrain;
uniform vec4  uCover;     // viewport uv -> frame fraction
uniform float uTime;
uniform float uAspect;
uniform float uGlow;      // the red world's exposure
uniform float uWord;      // the bright content's arrival + sharpness
uniform vec2  uPar;
out vec4 frag;

vec3 plateAt(vec2 p){ return texture(uPlate, clamp(p, 0.001, 0.999)).rgb; }

void main(){
  vec2 uv = vUV + vec2(-uPar.x * 0.006, -uPar.y * 0.004);
  vec2 p = uv * uCover.xy + uCover.zw;

  // blur -> sharp as the title card arrives
  float rad = (1.0 - uWord) * 0.012;
  vec3 base = plateAt(p);
  if(rad > 0.0005){
    vec3 acc = base;
    acc += plateAt(p + vec2(rad, 0.0));
    acc += plateAt(p - vec2(rad, 0.0));
    acc += plateAt(p + vec2(0.0, rad * uAspect));
    acc += plateAt(p - vec2(0.0, rad * uAspect));
    base = acc * 0.2;
  }

  // staging: dim ember world first, bright content gated by its own
  // luminance so the wordmark surfaces through the fog
  float lum = dot(base, vec3(0.299, 0.587, 0.114));
  float bright = smoothstep(0.30, 0.58, lum);
  float gate = uGlow * (1.0 - bright) + uWord * bright;
  float breathe = 1.0 + 0.035 * sin(uTime * 0.5) * uGlow;
  vec3 col = base * (0.03 + 0.97 * gate) * breathe;

  // a whisper of live fog, red, only where the plate already glows
  float g1 = texture(uGrain, p * vec2(0.55, 0.48)
                     + vec2(uTime * 0.008, -uTime * 0.013)).r;
  float g2 = texture(uGrain, p * vec2(1.2, 1.0)
                     + vec2(-uTime * 0.005, -uTime * 0.020)).r;
  float billow = smoothstep(0.25, 0.95, g1 * 0.6 + g2 * 0.4);
  float glowMass = smoothstep(0.05, 0.35, lum) * (1.0 - bright);
  col += vec3(0.42, 0.05, 0.03) * billow * glowMass * 0.16 * uGlow;

  // film grain
  float g = texture(uGrain, p * 3.6 + vec2(uTime * 0.09, 0.0)).r;
  col += (g - 0.5) * 0.016 * uGlow;

  frag = vec4(col, 1.0);
}`;
var F6_MAN = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uMan;
uniform vec4  uRect;      // his quad in viewport fractions
uniform float uOp;
out vec4 frag;

void main(){
  vec2 l = (vUV - uRect.xy) / uRect.zw;
  if(l.x < 0.0 || l.x > 1.0 || l.y < 0.0 || l.y > 1.0) discard;
  vec4 s = texture(uMan, l);
  if(s.a < 0.004) discard;
  frag = vec4(s.rgb * s.a * uOp, s.a * uOp);
}`;
var F6_SMOKE = `#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uGrain;
uniform float uTime;
uniform float uAspect;
uniform float uOp;
uniform vec2  uPar;
out vec4 frag;

void main(){
  vec2 p = vUV + vec2(uPar.x * 0.010, uPar.y * 0.006);
  float g1 = texture(uGrain, p * vec2(0.7, 0.55) + vec2(uTime * 0.005, -uTime * 0.018)).r;
  float g2 = texture(uGrain, p * vec2(1.6, 1.25) + vec2(-uTime * 0.008, -uTime * 0.027)).r;
  float smoke = smoothstep(0.45, 0.95, g1 * 0.6 + g2 * 0.4);
  float band = smoothstep(0.10, 0.55, vUV.y);
  vec3 col = vec3(0.55, 0.10, 0.06) * smoke * band * 0.10 * uOp;
  frag = vec4(col, 0.0);
}`;

// source-references/cinematic-portofilo-main/src/scene6/finale.js
var FRAME2 = [1600, 900];
var Finale = class {
  constructor(back, glB, front, glF) {
    this.back = { canvas: back, gl: glB };
    this.front = { canvas: front, gl: glF };
    this.pB = { plate: program(glB, V6, F6_PLATE, "plate6") };
    this.pF = {
      man: program(glF, V6, F6_MAN, "man6"),
      smoke: program(glF, V6, F6_SMOKE, "smoke6")
    };
    this.quadB = unitQuad(glB);
    this.quadF = unitQuad(glF);
    this.texB = { plate: texture(glB), grain: texture(glB, { wrap: "repeat" }) };
    this.texF = { man: texture(glF), grain: texture(glF, { wrap: "repeat" }) };
    this.par = { x: 0, y: 0 };
    this.manBox = [580, 170, 450, 730];
  }
  async load() {
    const [plate, man, grain] = await Promise.all([
      loadImage("public/fin/plate.jpg"),
      loadImage("public/fin/man.png"),
      loadImage("public/tex/grain.png")
    ]);
    upload(this.back.gl, this.texB.plate, plate);
    upload(this.back.gl, this.texB.grain, grain);
    upload(this.front.gl, this.texF.man, man);
    upload(this.front.gl, this.texF.grain, grain);
  }
  resize(w, h, dpr) {
    for (const side of [this.back, this.front]) {
      const W = Math.round(w * dpr);
      const H = Math.round(h * dpr);
      if (side.canvas.width !== W || side.canvas.height !== H) {
        side.canvas.width = W;
        side.canvas.height = H;
      }
      side.gl.viewport(0, 0, W, H);
    }
    this.cssW = w;
    this.cssH = h;
    const s = Math.max(w / FRAME2[0], h / FRAME2[1]);
    this.fit = { s, ox: (w - FRAME2[0] * s) / 2, oy: (h - FRAME2[1] * s) / 2 };
  }
  render(t, s) {
    const aspect = this.cssW / this.cssH;
    const f = this.fit;
    const sx = this.cssW / (FRAME2[0] * f.s);
    const sy = this.cssH / (FRAME2[1] * f.s);
    const ox = -f.ox / (FRAME2[0] * f.s);
    const oy = -f.oy / (FRAME2[1] * f.s);
    {
      const gl = this.back.gl;
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindVertexArray(this.quadB);
      const pr = this.pB.plate;
      gl.useProgram(pr.p);
      gl.uniform1i(pr.u.uPlate, bind(gl, this.texB.plate, 0));
      gl.uniform1i(pr.u.uGrain, bind(gl, this.texB.grain, 1));
      gl.uniform4f(pr.u.uCover, sx, sy, ox, oy);
      gl.uniform1f(pr.u.uTime, t);
      gl.uniform1f(pr.u.uAspect, aspect);
      gl.uniform1f(pr.u.uGlow, s.glow);
      gl.uniform1f(pr.u.uWord, s.word);
      gl.uniform2f(pr.u.uPar, this.par.x, this.par.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindVertexArray(null);
    }
    {
      const gl = this.front.gl;
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindVertexArray(this.quadF);
      if (s.man > 1e-3) {
        const b = this.manBox;
        const rise = (1 - s.man) * 0.03;
        const rect = [
          (b[0] * f.s + f.ox) / this.cssW + this.par.x * 4e-3,
          (b[1] * f.s + f.oy) / this.cssH + this.par.y * 25e-4 + rise,
          b[2] * f.s / this.cssW,
          b[3] * f.s / this.cssH
        ];
        const pr = this.pF.man;
        gl.useProgram(pr.p);
        gl.uniform1i(pr.u.uMan, bind(gl, this.texF.man, 0));
        gl.uniform4f(pr.u.uRect, ...rect);
        gl.uniform1f(pr.u.uOp, s.man);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      gl.blendFunc(gl.ONE, gl.ONE);
      {
        const pr = this.pF.smoke;
        gl.useProgram(pr.p);
        gl.uniform1i(pr.u.uGrain, bind(gl, this.texF.grain, 0));
        gl.uniform1f(pr.u.uTime, t);
        gl.uniform1f(pr.u.uAspect, aspect);
        gl.uniform1f(pr.u.uOp, s.fog);
        gl.uniform2f(pr.u.uPar, this.par.x, this.par.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      gl.bindVertexArray(null);
    }
  }
};

// source-references/cinematic-portofilo-main/src/scene6/timeline6.js
var T5 = {
  glow: [0.25, 1.8],
  fog: [0.8, 2.35],
  word: [1.35, 2.75],
  man: [2.1, 3.15],
  caps: [2.8, 3.95],
  bar: [3.6, 4.55],
  live: 4.2
};
var T6 = T5;
var clamp012 = (v) => Math.min(1, Math.max(0, v));
var span3 = ([a, b], t) => clamp012((t - a) / (b - a));
var ease2 = (v) => v * v * (3 - 2 * v);
function sample6(t) {
  return {
    glow: ease2(span3(T5.glow, t)),
    fog: ease2(span3(T5.fog, t)),
    word: span3(T5.word, t),
    man: ease2(span3(T5.man, t)),
    caps: span3(T5.caps, t),
    bar: span3(T5.bar, t),
    live: t >= T5.live
  };
}

// source-references/cinematic-portofilo-main/src/scene6/boot6.js
var damp3 = (v, to, k, dt) => v + (to - v) * (1 - Math.exp(-k * dt));
async function initFinale() {
  const section = document.getElementById("fin");
  const back = document.getElementById("finBack");
  const front = document.getElementById("finMan");
  if (!section || !back || !front) return null;
  const glB = createGL(back);
  const glF = glB ? createGL(front, { alpha: true }) : null;
  if (!glB || !glF) {
    section.classList.add("is-fallback", "is-set");
    return null;
  }
  const fin = new Finale(back, glB, front, glF);
  try {
    const meta = await fetch("public/fin/fin.json").then((r) => r.json());
    fin.manBox = meta.man;
  } catch {
  }
  await fin.load();
  const reduced2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const caps = [...section.querySelectorAll(".f-cap")];
  caps.forEach((el, i) => el.style.setProperty("--li", String(i)));
  const stage1 = document.getElementById("finStage1");
  const dim = document.getElementById("finDim");
  const frame2 = document.getElementById("finFrame2");
  const frame2Img = document.getElementById("finFrame2Img");
  let frame2Ready = false;
  if (frame2 && frame2Img) {
    const candidates = [
      "footer%202nd%20image.jpg",
      "public/fin/frame2.jpg",
      "Footer%20image%202.jpg"
    ];
    (function tryNext(i) {
      if (i >= candidates.length) return;
      const probe = new Image();
      probe.onload = () => {
        frame2Img.src = candidates[i];
        frame2.hidden = false;
        frame2Ready = true;
      };
      probe.onerror = () => tryNext(i + 1);
      probe.src = candidates[i];
    })(0);
  }
  const sstep = (v) => v * v * v * (v * (v * 6 - 15) + 10);
  let p2 = 0;
  let resizeId;
  function place() {
    fin.resize(
      window.innerWidth,
      window.innerHeight,
      Math.min(window.devicePixelRatio || 1, 2)
    );
    section.classList.toggle(
      "is-portrait",
      window.innerWidth / window.innerHeight < 0.75
    );
  }
  place();
  window.addEventListener("resize", () => {
    clearTimeout(resizeId);
    resizeId = setTimeout(place, 140);
  });
  const ptr = { tx: 0, ty: 0, x: 0, y: 0, inside: false };
  section.addEventListener("pointermove", (e) => {
    const r = section.getBoundingClientRect();
    ptr.tx = (e.clientX - r.left) / r.width * 2 - 1;
    ptr.ty = (e.clientY - r.top) / r.height * 2 - 1;
    ptr.inside = true;
  }, { passive: true });
  section.addEventListener("pointerleave", () => {
    ptr.inside = false;
  });
  const state = { started: 0, running: false, visible: false, raf: 0, last: 0 };
  const frame3 = (now) => {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1e3 || 0.016);
    state.last = now;
    const t = reduced2 ? T6.live + 2 : (now - state.started) / 1e3;
    const s = sample6(t);
    ptr.x = damp3(ptr.x, ptr.inside ? ptr.tx : 0, 2.6, dt);
    ptr.y = damp3(ptr.y, ptr.inside ? ptr.ty : 0, 2.6, dt);
    fin.par.x = ptr.x;
    fin.par.y = ptr.y;
    fin.render(t, s);
    if (frame2Ready) {
      const r = section.getBoundingClientRect();
      const room = section.offsetHeight - window.innerHeight;
      const raw = room > 4 ? Math.min(1, Math.max(0, -r.top / room)) : 0;
      p2 = reduced2 ? raw : damp3(p2, raw, 6, dt);
      const e = sstep(Math.min(1, Math.max(0, (p2 - 0.08) / 0.78)));
      frame2.style.transform = `translate3d(${((e - 1) * 103).toFixed(3)}%, 0, 0)`;
      if (!reduced2 && e > 1e-3 && e < 0.995) {
        frame2.style.filter = `blur(${((1 - e) * 6).toFixed(2)}px) brightness(${(0.72 + 0.28 * e).toFixed(3)})`;
      } else if (frame2.style.filter) {
        frame2.style.filter = "";
      }
      if (stage1) stage1.style.transform = `translate3d(${(e * 4.5).toFixed(3)}%, 0, 0)`;
      if (dim) dim.style.opacity = (e * 0.5).toFixed(3);
    }
    if (s.caps > 0) section.classList.add("is-caps");
    if (s.bar > 0) section.classList.add("is-bar");
    state.raf = requestAnimationFrame(frame3);
  };
  const start = () => {
    if (state.running) return;
    state.running = true;
    state.last = performance.now();
    if (!state.started) state.started = performance.now();
    state.raf = requestAnimationFrame(frame3);
  };
  const stop = () => {
    state.running = false;
    cancelAnimationFrame(state.raf);
  };
  new IntersectionObserver((entries) => {
    for (const e of entries) {
      state.visible = e.isIntersecting;
      if (e.isIntersecting) start();
      else stop();
    }
  }, { threshold: 0.3 }).observe(section);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stop();
    else if (state.visible) start();
  });
  window.__shot6 = async (name = "finale", at = null) => {
    const t = at !== null ? at : (performance.now() - state.started) / 1e3;
    fin.render(t, sample6(t));
    const flat = document.createElement("canvas");
    flat.width = back.width;
    flat.height = back.height;
    const cx = flat.getContext("2d");
    cx.drawImage(back, 0, 0);
    cx.drawImage(front, 0, 0);
    const url = flat.toDataURL("image/png");
    await fetch(`/p/cinematic-portofilo-main/__shot?name=${encodeURIComponent(name)}`, { method: "POST", body: url });
    return `${flat.width}x${flat.height} @ t=${t.toFixed(2)}`;
  };
  window.__finale = { fin, state, section };
  return { fin, section };
}

// source-references/cinematic-portofilo-main/src/main.js
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
var MEDIA = "public/media/";
var MIN_BLACK = 620;
var root = document.documentElement;
var boot = document.getElementById("boot");
var bootFill = document.getElementById("bootFill");
var bootEnter = document.getElementById("bootEnter");
var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
var app = {
  stage: null,
  furniture: null,
  clips: {},
  layout: null,
  word: null,
  order: [],
  t0: 0,
  fired: /* @__PURE__ */ new Set(),
  pointer: { x: 0, y: 0, tx: 0, ty: 0 },
  running: false
};
async function main() {
  const canvas = document.getElementById("stage");
  app.stage = new Stage(canvas);
  app.furniture = new Furniture(document);
  if (!app.stage.ok) return degrade("WebGL unavailable");
  let manifest;
  try {
    manifest = await fetch(`${MEDIA}manifest.json`).then((r) => r.json());
  } catch {
    return degrade("media manifest missing");
  }
  const steps = 4;
  let done = 0;
  const tick = () => {
    bootFill.style.width = `${++done / steps * 100}%`;
  };
  const startedAt = performance.now();
  await Promise.all([
    fontsReady().then(tick),
    app.stage.loadTextures({
      grunge: "public/tex/grunge.png",
      grain: "public/tex/grain.png"
    }).then(tick)
  ]);
  const mk = (name, loopFade) => {
    const c = manifest.clips[name];
    return new Clip({
      src: [
        { url: MEDIA + c.webm, type: "video/webm" },
        { url: MEDIA + c.mp4, type: "video/mp4" }
      ],
      poster: MEDIA + c.poster,
      w: c.w,
      h: c.h,
      track: c.track,
      loopFade
    });
  };
  app.clips.hero = mk("hero", 0.7);
  layout();
  window.addEventListener("resize", debounce(layout, 140));
  window.addEventListener("orientationchange", () => setTimeout(layout, 220));
  await app.clips.hero.whenReady();
  tick();
  const held = performance.now() - startedAt;
  if (held < MIN_BLACK) await wait(MIN_BLACK - held);
  const playing = await app.clips.hero.play();
  initUniverse().then((u) => {
    app.universe = u;
  }).catch((e) => console.warn("[gireesh] universe unavailable:", e.message));
  initChrono().then((c) => {
    app.chrono = c;
  }).catch((e) => console.warn("[gireesh] chrono unavailable:", e.message));
  initGallery().then((g) => {
    app.gallery = g;
  }).catch((e) => console.warn("[gireesh] gallery unavailable:", e.message));
  initFinale().then((f) => {
    app.finale = f;
  }).catch((e) => console.warn("[gireesh] finale unavailable:", e.message));
  if (!playing) return awaitGesture();
  begin();
}
function begin() {
  boot.classList.add("is-done");
  root.classList.remove("is-booting");
  app.t0 = performance.now();
  app.running = true;
  bindPointer();
  const q = new URLSearchParams(location.search).get("t");
  if (q !== null) {
    const at = q === "end" ? T.settled : parseFloat(q);
    if (Number.isFinite(at)) {
      app.t0 = performance.now() - at * 1e3;
      for (const [when, name] of CUES) {
        if (at >= when) {
          app.fired.add(name);
          root.classList.add(`is-${name}`);
        }
      }
    }
  }
  if (reduced) {
    app.t0 = performance.now() - T.settled * 1e3;
    for (const [, name] of CUES) root.classList.add(`is-${name}`);
    const c = app.clips.hero;
    const still = () => {
      c.pause();
      renderStill();
      window.addEventListener("resize", debounce(renderStill, 160));
    };
    c.el.addEventListener("seeked", still, { once: true });
    c.el.currentTime = Math.min(6, (c.duration || 8) * 0.6);
    return;
  }
  requestAnimationFrame(frame);
}
function awaitGesture() {
  bootEnter.hidden = false;
  bootEnter.addEventListener("click", async () => {
    await app.clips.hero.play();
    begin();
  }, { once: true });
}
function layout() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const L = computeLayout(w, h);
  app.layout = L;
  app.stage.resize(L);
  const capPx = Math.round(L.word.capH * L.dpr);
  if (!app.word || Math.abs(app.word.capPx - capPx) > 2) {
    const word = buildWord(capPx, app.stage.maxTexture);
    word.capPx = capPx;
    app.word = word;
    app.stage.setWord(word);
    app.order = letterOrder(word.letters);
  }
  app.furniture.apply(L);
}
function bindPointer() {
  if (reduced || matchMedia("(pointer: coarse)").matches) return;
  window.addEventListener("pointermove", (e) => {
    app.pointer.tx = e.clientX / window.innerWidth * 2 - 1;
    app.pointer.ty = e.clientY / window.innerHeight * 2 - 1;
  }, { passive: true });
  window.addEventListener("pointerleave", () => {
    app.pointer.tx = 0;
    app.pointer.ty = 0;
  });
}
var last = 0;
function frame(now) {
  if (!app.running) return;
  const t = (now - app.t0) / 1e3;
  const dt = Math.min(0.05, (now - last) / 1e3 || 0.016);
  last = now;
  for (const [at, name] of CUES) {
    if (t >= at && !app.fired.has(name)) {
      app.fired.add(name);
      root.classList.add(`is-${name}`);
    }
  }
  const p = app.pointer;
  p.x = damp(p.x, p.tx, 3.1, dt);
  p.y = damp(p.y, p.ty, 3.1, dt);
  const gate = clamp((t - T.settled + 0.9) / 1.2);
  app.stage.parallax.x = p.x * gate;
  app.stage.parallax.y = p.y * gate;
  const state = sample(t, app.word.letters.length, app.order);
  if (state.settled) {
    const b = Math.sin(t * 0.42) * 0.5 + Math.sin(t * 0.27 + 1.3) * 0.5;
    for (const l of state.letters) l.dy = b * 35e-4;
  }
  app.stage.render(state, t, app.clips);
  requestAnimationFrame(frame);
}
function degrade(reason) {
  console.warn("[gireesh] falling back:", reason);
  root.classList.remove("is-booting");
  root.classList.add("is-fallback");
  boot.classList.add("is-done");
  for (const [, name] of CUES) root.classList.add(`is-${name}`);
  document.querySelector(".stage-wrap").insertAdjacentHTML(
    "afterbegin",
    '<div class="fallback"><p>GIREESH</p><small>Welcome to my world</small></div>'
  );
}
function renderStill() {
  layout();
  const state = sample(T.settled + 1, app.word.letters.length, app.order);
  app.stage.render(state, T.settled + 1, app.clips);
}
var wait = (ms) => new Promise((r) => setTimeout(r, ms));
function debounce(fn, ms) {
  let id;
  return (...a) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...a), ms);
  };
}
var burger = document.getElementById("burger");
var menu = document.getElementById("menu");
menu?.querySelectorAll("a").forEach((a, i) => a.style.setProperty("--i", i));
function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  root.classList.toggle("is-menu", open);
  if (open) menu.hidden = false;
  else setTimeout(() => {
    if (!root.classList.contains("is-menu")) menu.hidden = true;
  }, 500);
}
burger?.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
menu?.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && root.classList.contains("is-menu")) setMenu(false);
});
var heroWrap = document.querySelector(".stage-wrap");
if (heroWrap && "IntersectionObserver" in window) {
  const spacer = document.querySelector(".hero-spacer");
  if (spacer) {
    new IntersectionObserver(([e]) => {
      const c = app.clips.hero;
      if (!c) return;
      app.heroOnScreen = e.isIntersecting;
      if (e.isIntersecting) {
        c.play();
        heroWrap.style.visibility = "";
      } else {
        c.pause();
        heroWrap.style.visibility = "hidden";
      }
    }, { threshold: 0 }).observe(spacer);
  }
}
document.addEventListener("visibilitychange", () => {
  const hidden = document.visibilityState === "hidden";
  for (const c of Object.values(app.clips)) {
    if (!c) continue;
    if (hidden) c.pause();
    else if (app.heroOnScreen !== false) c.play();
  }
});
window.__shot = async (name = "shot", at = null) => {
  if (!app.word) return "not ready";
  const t = at !== null ? at : (performance.now() - app.t0) / 1e3;
  app.stage.render(sample(t, app.word.letters.length, app.order), t, app.clips);
  const url = app.stage.canvas.toDataURL("image/png");
  await fetch(
    `/p/cinematic-portofilo-main/__shot?name=${encodeURIComponent(name)}`,
    { method: "POST", body: url }
  );
  return `${app.stage.canvas.width}x${app.stage.canvas.height} @ t=${t.toFixed(2)}`;
};
window.__tune = (k, v) => {
  app.stage[k] = v;
  return app.stage[k];
};
main().catch((e) => degrade(e.message));
//# sourceMappingURL=/p/cinematic-portofilo-main/_build/module-index.html-0.js.map
