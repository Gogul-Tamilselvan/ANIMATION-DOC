# atmos — original sequence

ID: fx-acba638b80e0

## Visual preview
[Open the original live scene](/p/Ghost-Rider--main/). Trigger: Component mount or source timeline clock. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
ATMOSPHERE — the supernatural world Chapter III travels through.  One fullscreen pass carries every ambient effect, so the whole environment costs a single draw call:  · hellfire licking in from the edges of the screen · embers rising, and slower glowing ash drifting across · thin smoke moving through the scene · heat distortion that warps the fire and smoke it belongs to · occasional light flashes reflecting off the flames · blast moments — a fiery shockwave that briefly lights the world and scatters sparks, fired at story beats via pulse()  Everything is driven by chapter progress, so the world escalates as the visitor travels deeper. Deliberately restrained: the images stay the subject, this is the room they hang in. ═══════════════════════════════════════════════════════════════

Record type: visual behavior. Category: Canvas & particles / Atmosphere & particles.

## Original source and attribution
[Ghost-Rider--main/js/atmos.js:1](../source-references/Ghost-Rider--main/js/atmos.js) (through line 165). Original project metadata and licensing files are retained in source-references/Ghost-Rider--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GLSL, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Ghost-Rider--main/ on the library server. To reuse the exact scene in another site, copy public/projects/Ghost-Rider--main, source-references/Ghost-Rider--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. ATMOSPHERE — the supernatural world Chapter III travels through.  One fullscreen pass carries every ambient effect, so the whole environment costs a single draw call:  · hellfire licking in from the edges of the screen · embers rising, and slower glowing ash drifting across · thin smoke moving through the scene · heat distortion that warps the fire and smoke it belongs to · occasional light flashes reflecting off the flames · blast moments — a fiery shockwave that briefly lights the world and scatters sparks, fired at story beats via pulse()  Everything is driven by chapter progress, so the world escalates as the visitor travels deeper. Deliberately restrained: the images stay the subject, this is the room they hang in. ═══════════════════════════════════════════════════════════════
2. const FRAG = `#version 300 es

Source conditions: []
Related files: js/gl.js

## Reusable implementation
[Context player](../animations/canvas-particles/fx-acba638b80e0/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-acba638b80e0/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
/* ═══════════════════════════════════════════════════════════════
   ATMOSPHERE — the supernatural world Chapter III travels through.

   One fullscreen pass carries every ambient effect, so the whole
   environment costs a single draw call:

     · hellfire licking in from the edges of the screen
     · embers rising, and slower glowing ash drifting across
     · thin smoke moving through the scene
     · heat distortion that warps the fire and smoke it belongs to
     · occasional light flashes reflecting off the flames
     · blast moments — a fiery shockwave that briefly lights the
       world and scatters sparks, fired at story beats via pulse()

   Everything is driven by chapter progress, so the world escalates
   as the visitor travels deeper. Deliberately restrained: the
   images stay the subject, this is the room they hang in.
   ═══════════════════════════════════════════════════════════════ */

import { createGL, buildProgram, QUAD_VERT, bindFullscreenTriangle, NOISE_GLSL } from "./gl.js";

const FRAG = `#version 300 es
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform float u_p;          /* chapter progress 0..1        */
uniform float u_blast;      /* 1 → 0 after a story beat     */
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

  /* ── heat distortion: warps the fire and smoke, not the page ── */
  vec2 warp = vec2(
    fbm3(pa * 4.0 + vec2(t * 0.7, -t * 1.1)),
    fbm3(pa * 4.0 + vec2(5.7, -t * 1.4))
  ) - 0.5;
  float edgeNear = 1.0 - smoothstep(0.0, 0.42, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
  vec2 duv = uv + warp * (0.010 + 0.014 * u_blast) * (0.35 + 0.65 * edgeNear);
  vec2 dpa = vec2(duv.x * aspect, duv.y);

  /* ── hellfire creeping in from the edges — a rim, not a blaze ── */
  float edge = min(min(duv.x, 1.0 - duv.x) * 1.25, min(duv.y * 0.85, (1.0 - duv.y) * 1.5));
  float band = smoothstep(0.17, 0.0, edge);
  float flame = fbm(vec2(dpa.x * 2.6, dpa.y * 1.5 - t * 1.5));
  flame = flame * 0.65 + 0.35 * fbm3(vec2(dpa.x * 5.5, dpa.y * 2.6 - t * 2.6));
  float heat = pow(clamp(flame * band * 1.7, 0.0, 1.0), 2.1) * life;
  vec3 col = fireRamp(heat) * 0.30;

  /* ── thin smoke moving across the scene ── */
  float smoke = fbm3(dpa * 1.5 + vec2(t * 0.05, -t * 0.03))
              + 0.5 * fbm3(dpa * 3.2 + vec2(-t * 0.07, t * 0.02));
  col += vec3(0.030, 0.022, 0.019) * smoke * (0.5 + 0.5 * rise);

  /* ── embers rising ── */
  vec2 eg = vec2(duv.x * 34.0 * aspect, duv.y * 20.0 - t * 1.15);
  float em = step(0.9968, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 3.4 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.47, 0.14) * em * tw * 0.55 * life * smoothstep(1.0, 0.15, duv.y);

  /* ── slower glowing ash drifting sideways ── */
  vec2 ag = vec2(duv.x * 13.0 * aspect + t * 0.16, duv.y * 8.5 - t * 0.28);
  float ash = step(0.9955, vnoise(floor(ag) + 0.5));
  float atw = 0.45 + 0.55 * sin(t * 1.5 + hash21(floor(ag)) * 27.0);
  col += vec3(1.0, 0.62, 0.28) * ash * atw * 0.3 * life;

  /* ── light flashes reflecting off the flames ── */
  float flick = pow(max(vnoise(vec2(t * 0.55, 3.7)), 0.0), 6.0);
  col += vec3(0.14, 0.045, 0.012) * flick * band * life;

  /* ── blast: a shockwave that lights the world, then fades ── */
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

  /* the centre of the stage stays clear — the images own it */
  vec2 vc = (uv - vec2(0.5, 0.5)) * vec2(aspect, 1.15);
  col *= 0.14 + 0.86 * smoothstep(0.26, 0.98, length(vc));

  outColor = vec4(col, 1.0);
}`;

export class Atmos {
  constructor(canvas) {
    this.canvas = canvas;
    this.dead = false;
    this.p = 0;
    this.blast = 0;
    this.blastAt = -99;

    const gl = (this.gl = createGL(canvas, { alpha: false }));
    if (!gl) { this.dead = true; return; }

    this.prog = buildProgram(gl, QUAD_VERT, FRAG);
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
}

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-acba638b80e0/SKILL.md).
