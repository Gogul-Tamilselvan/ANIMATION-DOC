# reveal — original sequence

ID: fx-2e8acc21b4e0

## Visual preview
[Open the original live scene](/p/Ghost-Rider--main/). Trigger: Viewport entry / visibility. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
STAGE — the Rider, and the man beneath.  One fullscreen WebGL pass composites the entire scene as a full-bleed film frame — the footage IS the viewport:  · the skull footage is cover-fit: scaled proportionally to fill 100% of the viewport, outer edges cropped, the Rider kept centred — no box, no borders, no letterboxing, · the source frame is cropped (watermark removed), · a breathing hellfire glow, drifting embers and a faint foreground haze are layered over the footage for depth.  The signature interaction is a molten burn — an fbm-eaten hole following the cursor on a damped spring, with a flickering ember rim, char shadow, sparks and heat refraction, revealing the portrait pinned to the skull via a face-space affine map. ═══════════════════════════════════════════════════════════════

Record type: visual behavior. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[Ghost-Rider--main/js/reveal.js:1](../source-references/Ghost-Rider--main/js/reveal.js) (through line 376). Original project metadata and licensing files are retained in source-references/Ghost-Rider--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
WebGL, GLSL, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Ghost-Rider--main/ on the library server. To reuse the exact scene in another site, copy public/projects/Ghost-Rider--main, source-references/Ghost-Rider--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. STAGE — the Rider, and the man beneath.  One fullscreen WebGL pass composites the entire scene as a full-bleed film frame — the footage IS the viewport:  · the skull footage is cover-fit: scaled proportionally to fill 100% of the viewport, outer edges cropped, the Rider kept centred — no box, no borders, no letterboxing, · the source frame is cropped (watermark removed), · a breathing hellfire glow, drifting embers and a faint foreground haze are layered over the footage for depth.  The signature interaction is a molten burn — an fbm-eaten hole following the cursor on a damped spring, with a flickering ember rim, char shadow, sparks and heat refraction, revealing the portrait pinned to the skull via a face-space affine map. ═══════════════════════════════════════════════════════════════
2. const CROP = { u0: 0.088, v0: 0.005, u1: 0.888, v1: 0.962 };
3. export const STAGE_ASPECT =
4. export const FRAMING = {
5. const FRAG = `#version 300 es

Source conditions: []
Related files: js/gl.js

## Reusable implementation
[Context player](../animations/pointer-physics/fx-2e8acc21b4e0/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-2e8acc21b4e0/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
/* ═══════════════════════════════════════════════════════════════
   STAGE — the Rider, and the man beneath.

   One fullscreen WebGL pass composites the entire scene as a
   full-bleed film frame — the footage IS the viewport:

     · the skull footage is cover-fit: scaled proportionally to
       fill 100% of the viewport, outer edges cropped, the Rider
       kept centred — no box, no borders, no letterboxing,
     · the source frame is cropped (watermark removed),
     · a breathing hellfire glow, drifting embers and a faint
       foreground haze are layered over the footage for depth.

   The signature interaction is a molten burn — an fbm-eaten hole
   following the cursor on a damped spring, with a flickering
   ember rim, char shadow, sparks and heat refraction, revealing
   the portrait pinned to the skull via a face-space affine map.
   ═══════════════════════════════════════════════════════════════ */

import { createGL, buildProgram, QUAD_VERT, bindFullscreenTriangle, NOISE_GLSL } from "./gl.js";

/* Crop of the source video frame (top-origin fractions).
   Trims the generator watermark and the sparkle at right. */
const CROP = { u0: 0.088, v0: 0.005, u1: 0.888, v1: 0.962 };
export const STAGE_ASPECT =
  ((CROP.u1 - CROP.u0) * 1280) / ((CROP.v1 - CROP.v0) * 720);

/* ── framing rig ─────────────────────────────────────────────────
   The camera distance is tunable, like dollying a shot:
     zoom    1 = minimal cover (footage fills the viewport exactly);
             < 1 pulls the camera back — the scene continues past
             the footage as shader atmosphere, seamlessly;
             > 1 pushes in
     focus   the point of the source frame the camera cares about
             (fraction of the cropped frame, top-origin) — the
             Rider's face
     anchor  where that point should sit in the viewport
   The rig scales the frame and places focus on anchor, keeping the
   frame on-screen. Wherever the footage ends, it dissolves into
   the surrounding smoke and ember-light — never an edge.
   Tune live from the console: SOV.stage.setFraming({ zoom: 0.9 }) */
export const FRAMING = {
  zoom: 0.8,                       /* two steps back from full cover */
  focus:  { x: 0.507, y: 0.42 },
  anchor: { x: 0.5,   y: 0.44 },
};

const FRAG = `#version 300 es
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

  /* ════ the environment: smoke and ember-light past the frame ════ */

  vec2 gcE = (uv - vec2(0.5, 0.5)) * vec2(aspect, 1.35);
  float gdE = length(gcE);
  float smE = fbm3(pa * 1.35 + vec2(t * 0.045, t * 0.02))
            + 0.5 * fbm3(pa * 3.1 + vec2(-t * 0.07, t * 0.03));
  vec3 atm = vec3(0.085, 0.062, 0.048) * smE * 0.66
           * exp(-gdE * gdE * 1.6) * (0.35 + 0.65 * u_glow);
  atm += vec3(0.30, 0.07, 0.017) * exp(-gdE * gdE * 5.0) * u_glow
       * (0.90 + 0.10 * sin(t * 0.7));

  /* ════ the film frame, dissolved into that environment ════ */

  vec2 luv = (uv - u_box.xy) / (u_box.zw - u_box.xy);
  vec2 luvT = vec2(luv.x, 1.0 - luv.y);          /* top-origin */

  vec2 cl = clamp(luvT, 0.0, 1.0);
  vec2 vuv = vec2(mix(u_crop.x, u_crop.z, cl.x), mix(u_crop.y, u_crop.w, cl.y));
  vec3 vid = mix(texture(u_vidA, vuv).rgb, texture(u_vidB, vuv).rgb, u_vidMix);

  /* wide feather at the frame's edges — wherever they fall */
  float fe = smoothstep(0.0, 0.12, luv.x) * smoothstep(1.0, 0.88, luv.x)
           * smoothstep(1.0, 0.91, luv.y) * smoothstep(0.0, 0.15, luv.y);

  vec3 fig = vid;
  {
    /* the burn hole only exists while there is heat — skip it all when idle */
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

  /* ════ atmosphere over the frame ════ */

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

export class Stage {
  constructor(canvas, { vidA, vidB, portrait }) {
    this.canvas = canvas;
    this.vidA = vidA;
    this.vidB = vidB;
    this.dead = false;

    /* interaction state — spring-damped in update() */
    this.cursor = { x: 0.5, y: 0.55 };
    this.cursorTarget = { x: 0.5, y: 0.55 };
    this.radius = 0;
    this.radiusVel = 0;
    this.radiusTarget = 0;
    this.heat = 0;
    this.vidMix = 0;
    this.hovering = false;
    this.dwell = 0;
    this.glow = 0;                 /* tweened by the timeline */
    this.framing = { zoom: FRAMING.zoom, focus: { ...FRAMING.focus }, anchor: { ...FRAMING.anchor } };

    /* figure box, kept for pointer math (css px) */
    this.box = { x: 0, y: 0, w: 1, h: 1 };

    const gl = (this.gl = createGL(canvas, { alpha: false }));
    if (!gl) { this.dead = true; return; }

    this.prog = buildProgram(gl, QUAD_VERT, FRAG);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);

    this.u = {};
    for (const n of [
      "u_vidA", "u_vidB", "u_face", "u_vidMix", "u_res", "u_time", "u_glow",
      "u_box", "u_lAspect", "u_cursor", "u_radius", "u_heat",
      "u_vidSize", "u_faceSize", "u_vidAnchor", "u_faceAnchor", "u_faceScale", "u_crop",
    ]) this.u[n] = gl.getUniformLocation(this.prog, n);

    gl.uniform1i(this.u.u_vidA, 0);
    gl.uniform1i(this.u.u_vidB, 1);
    gl.uniform1i(this.u.u_face, 2);
    gl.uniform4f(this.u.u_crop, CROP.u0, CROP.v0, CROP.u1, CROP.v1);

    /* face-space registration: anchors sit at the eye–mouth midpoint
       of each face; scale converts skull px to portrait px */
    gl.uniform2f(this.u.u_vidSize, 1280, 720);
    gl.uniform2f(this.u.u_faceSize, portrait.naturalWidth, portrait.naturalHeight);
    gl.uniform2f(this.u.u_vidAnchor, 633, 331);
    gl.uniform2f(this.u.u_faceAnchor, 565, 700);
    gl.uniform1f(this.u.u_faceScale, 1.6);

    this.texA = this.makeTex();
    this.texB = this.makeTex();
    this.texFace = this.makeTex();
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.texFace);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, portrait);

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

    /* framing rig: cover × zoom, focus on anchor. When the frame is
       larger than the viewport it may not leave gaps; when smaller
       (camera pulled back) it stays fully on-screen and the shader
       atmosphere carries the scene to the edges. */
    const f = this.framing;
    const h = Math.max(innerHeight, innerWidth / STAGE_ASPECT) * f.zoom;
    const w = h * STAGE_ASPECT;
    const place = (a, fo, frame, view) => {
      const lo = Math.min(0, view - frame);
      const hi = Math.max(0, view - frame);
      return Math.min(Math.max(a * view - fo * frame, lo), hi);
    };
    const x = place(f.anchor.x, f.focus.x, w, innerWidth);
    const y = place(f.anchor.y, f.focus.y, h, innerHeight);
    this.box = { x, y, w, h };

    const gl = this.gl;
    gl.useProgram(this.prog);
    /* to shader uv space, y up */
    gl.uniform4f(this.u.u_box,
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
    /* cursor follows on a weighty lerp */
    const k = 1 - Math.exp(-dt * 7.5);
    this.cursor.x += (this.cursorTarget.x - this.cursor.x) * k;
    this.cursor.y += (this.cursorTarget.y - this.cursor.y) * k;

    /* the hole grows the longer you hold him under your gaze */
    if (this.hovering) this.dwell = Math.min(this.dwell + dt, 3);
    const grow = 0.30 + 0.11 * (this.dwell / 3);
    this.radiusTarget = this.hovering ? grow : 0;

    /* critically-damped spring on the radius — no snap, no wobble */
    const stiff = this.hovering ? 42 : 30;
    const damp = 2 * Math.sqrt(stiff);
    const acc = (this.radiusTarget - this.radius) * stiff - this.radiusVel * damp;
    this.radiusVel += acc * dt;
    this.radius += this.radiusVel * dt;
    if (this.radius < 0) { this.radius = 0; this.radiusVel = 0; }

    const hk = 1 - Math.exp(-dt * 5);
    this.heat += ((this.hovering || this.radius > 0.01 ? 1 : 0) - this.heat) * hk;
  }

  uploadVideo(unit, tex, video, slot) {
    /* only re-upload when the video actually produced a new frame */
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
    if (this.vidMix > 0.001 && this.vidB.readyState >= 2) {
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
[Use the reproduction skill](../skills/fx-2e8acc21b4e0/SKILL.md).
