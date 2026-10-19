/* ═══════════════════════════════════════════════════════════════
   IGNITION — the opening hellfire.
   A fullscreen procedural fire built from domain-warped fbm noise:
   flames climb from the bottom of a fully black screen, engulf it,
   then the sheet of fire burns through itself like film stock —
   noise-eaten holes with glowing charred rims unveil the hero.

   Driven by four timeline params:
     spread    0→1   how far up the flame front has climbed
     intensity 0→1   global fire brightness
     burn      0→1.3 burn-through progress (alpha holes)
     embers    0→1   pre-ignition floating ember motes
   ═══════════════════════════════════════════════════════════════ */

import { createGL, buildProgram, QUAD_VERT, bindFullscreenTriangle, NOISE_GLSL } from "./gl.js";

const FRAG = `#version 300 es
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

/* blackbody-ish ramp: soot → deep red → hellfire orange → near-white */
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

  /* ── domain warp: two fbm fields push the sample point around,
        which is what makes the flames curl instead of scroll ── */
  vec2 q = vec2(
    fbm3(p * 2.1 + vec2(0.0, -t * 1.05)),
    fbm3(p * 2.1 + vec2(5.2, -t * 1.30))
  );
  vec2 w = p + (q - 0.5) * 0.9;

  /* tall flame licks: squash y so noise stretches vertically */
  float n = fbm(vec2(w.x * 2.6, w.y * 1.15 - t * 2.1));
  n = 0.65 * n + 0.35 * fbm(vec2(w.x * 5.4, w.y * 2.4 - t * 3.6));

  /* ── flame front: a ragged horizon that climbs with u_spread ── */
  float frontY = u_spread * 1.55 - 0.18;
  float ragged = (fbm3(vec2(p.x * 3.0, t * 0.7)) - 0.5) * 0.42;
  float depth  = frontY - uv.y + ragged;           /* >0 inside fire body */
  float body   = clamp(depth * 1.7, 0.0, 1.0);

  /* noise must beat the depth threshold → ragged licks at the front,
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

  /* ── pre-ignition embers drifting up out of the darkness ── */
  vec2 eg = vec2(uv.x * 46.0 * aspect, uv.y * 26.0 - t * 2.2);
  float em = step(0.994, vnoise(floor(eg) + 0.5));
  float twinkle = 0.5 + 0.5 * sin(t * 5.0 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.45, 0.12) * em * twinkle * u_embers * smoothstep(0.55, 0.0, uv.y);

  /* ── burn-through: fbm threshold eats the opaque sheet away ── */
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

export class Ignition {
  constructor(canvas) {
    this.canvas = canvas;
    this.params = { spread: 0, intensity: 0, burn: 0, embers: 0 };
    this.dead = false;

    const gl = (this.gl = createGL(canvas, { alpha: true }));
    if (!gl) { this.dead = true; return; }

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
    const { gl, u, params } = this;
    gl.useProgram(this.prog);
    gl.uniform2f(u.u_res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_spread, params.spread);
    gl.uniform1f(u.u_intensity, params.intensity);
    gl.uniform1f(u.u_burn, params.burn);
    gl.uniform1f(u.u_embers, params.embers);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    this.dead = true;
    this.canvas.remove();
  }
}
