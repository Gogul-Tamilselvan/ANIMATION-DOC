# Living reference-room relighting

ID: fx-f4e9ee24e28b

## Visual preview
[Open the original live scene](/p/cinematic-portofilo-main/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Reference plate shader awakens overhead structure and floor separately, travelling spark ignites circle, overhead glints breathe and wet reflections shimmer with slow scrolling grain; pointer parallax/dolly preserve source-space registration.

Record type: visual behavior. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[cinematic-portofilo-main/src/gl/shaders4.js:1](../source-references/cinematic-portofilo-main/src/gl/shaders4.js) (through line 108). Original project metadata and licensing files are retained in source-references/cinematic-portofilo-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Three.js, WebGL, GLSL, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/cinematic-portofilo-main/ on the library server. To reuse the exact scene in another site, copy public/projects/cinematic-portofilo-main, source-references/cinematic-portofilo-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Reference plate shader awakens overhead structure and floor separately, travelling spark ignites circle, overhead glints breathe and wet reflections shimmer with slow scrolling grain; pointer parallax/dolly preserve source-space registration.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-f4e9ee24e28b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-f4e9ee24e28b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Scene four - the project universe. One environment pass over the extracted
// reference plate, plus the shared grain/vignette post from scene three.
//
// The plate IS the reference (cards, person and captions lifted out), so this
// shader's job is not to paint the room but to LIGHT it: stage the blackout,
// wake the overhead structure, ignite the floor circle, breathe life into the
// baked reflections, and drift everything a few pixels with the pointer so
// the photograph stops being a photograph.

export const V4 = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main(){
  // y-DOWN to match CSS-normalised coordinates, same convention as scene 3
  vUV = vec2(aPos.x, 1.0 - aPos.y);
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;

export const F4_ROOM = `#version 300 es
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
[Use the reproduction skill](../skills/fx-f4e9ee24e28b/SKILL.md).
