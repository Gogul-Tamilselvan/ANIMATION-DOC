# Organic molten-ink portal fragment shader

ID: fx-7de9af82e50f

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Portal CTA click. Target: .portal. Status: target absent in tested states.

## Description
Visual treatment for .portal. gl_Position = vec4(a_pos, 0.0, 1.0); } ` const FRAG = ` precision highp float; uniform vec2 u_res; uniform vec2 u_center; // portal origin in device pixels uniform float u_t; // 0..1 cover grows from button, 1..2 hole opens uniform float u_time; // seconds, keeps the edges alive float hash (vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); } float noise (vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 

Record type: static visual technique. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[GoT-main/src/portal/portal.js:19](../source-references/GoT-main/src/portal/portal.js) (through line 111). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
WebGL, GLSL, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GoT-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GoT-main, source-references/GoT-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@fontsource/cinzel": "^5.2.5",
  "@fontsource/cormorant-garamond": "^5.2.5",
  "gsap": "^3.13.0",
  "lenis": "^1.3.8"
}
```

## Animation breakdown
1. float fbm (vec2 p) {
2. float n1 = fbm(uv * 3.0 + vec2(u_time * 0.06, -u_time * 0.04));
3. float n2 = fbm(uv * 7.0 - vec2(u_time * 0.09, u_time * 0.05));
4. float cover = 1.0 - smoothstep(R - feather, R + feather * 0.35, dw);
5. float hole = 1.0 - smoothstep(R2 - feather2, R2 + feather2 * 0.4, d2 + warp2);
6. float mask = cover * (1.0 - hole);
7. // (derived from the two fields already computed — no extra fbm calls)
8. float rimC = smoothstep(R - feather * 1.6, R - feather * 0.2, dw) * cover;
9. float rimO = smoothstep(R2 - feather2 * 1.7, R2 - feather2 * 0.2, d2 + warp2) * hole;
10. float alpha = clamp(mask + spill * 0.85, 0.0, 1.0);
11. vec3 outCol = col * mask + emberCol * spill * 0.8;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-7de9af82e50f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-7de9af82e50f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
const VERT = `
attribute vec2 a_pos;
void main () { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG = `
precision highp float;

uniform vec2  u_res;
uniform vec2  u_center;   // portal origin in device pixels
uniform float u_t;        // 0..1 cover grows from button, 1..2 hole opens
uniform float u_time;     // seconds, keeps the edges alive

float hash (vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise (vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i),                 hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm (vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(19.7, 7.3);
    a *= 0.5;
  }
  return v;
}

void main () {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / u_res.y; // aspect-correct noise space

  // shared organic fields
  float n1 = fbm(uv * 3.0 + vec2(u_time * 0.06, -u_time * 0.04));
  float n2 = fbm(uv * 7.0 - vec2(u_time * 0.09, u_time * 0.05));

  // ---- act one: the liquid grows out of the button -----------------------
  float tc = clamp(u_t, 0.0, 1.0);
  vec2 farC = max(u_center, u_res - u_center);
  float maxD = length(farC) * 1.12;
  float R = pow(tc, 1.55) * maxD;
  float d = length(px - u_center);
  float warp = (n1 - 0.5) * (90.0 + 300.0 * tc) + (n2 - 0.5) * 70.0;
  float dw = d + warp;
  float feather = 60.0 + 150.0 * tc;
  float cover = 1.0 - smoothstep(R - feather, R + feather * 0.35, dw);

  // ---- act two: the world tears open from the centre ---------------------
  float to = clamp(u_t - 1.0, 0.0, 1.0);
  float d2 = length(px - u_res * 0.5);
  float warp2 = (n1 - 0.5) * (130.0 + 340.0 * to) + (n2 - 0.5) * 80.0;
  float R2 = pow(to, 1.35) * (length(u_res * 0.5) * 1.2 + 240.0);
  float feather2 = 90.0 + 190.0 * to;
  float hole = 1.0 - smoothstep(R2 - feather2, R2 + feather2 * 0.4, d2 + warp2);

  float mask = cover * (1.0 - hole);

  // ---- the body of the liquid: deep ink, drifting smoke, gold veins ------
  // (derived from the two fields already computed — no extra fbm calls)
  float smoke = mix(n1, n2, 0.35);
  vec3 ink = vec3(0.014, 0.013, 0.020) + smoke * vec3(0.045, 0.04, 0.05);
  float veins = pow(1.0 - abs(2.0 * n2 - 1.0), 7.0);
  ink += veins * vec3(0.10, 0.055, 0.02) * (0.4 + 0.6 * tc) * (1.0 - to);

  // ---- molten rims --------------------------------------------------------
  float rimC = smoothstep(R - feather * 1.6, R - feather * 0.2, dw) * cover;
  float rimO = smoothstep(R2 - feather2 * 1.7, R2 - feather2 * 0.2, d2 + warp2) * hole;
  float rim = max(rimC * (1.0 - to * 0.85), rimO);
  vec3 emberCol = mix(vec3(1.0, 0.55, 0.16), vec3(1.0, 0.85, 0.5), n1);
  vec3 col = ink + emberCol * rim * 0.9;

  // sparks living in the glow
  float sparkField = noise(uv * 46.0 + vec2(u_time * 0.6, -u_time * 0.9));
  float sparks = step(0.982, sparkField) * rim;
  col += vec3(1.0, 0.9, 0.65) * sparks * 1.4;

  // light spilling ahead of the liquid edge
  float spillC = exp(-max(dw - R, 0.0) / 150.0) * (1.0 - cover) * (0.55 - 0.35 * to);
  float spillO = exp(-max(R2 - (d2 + warp2), 0.0) / 170.0) * hole * 0.35 * to;
  float spill = max(spillC, 0.0) + spillO;

  float alpha = clamp(mask + spill * 0.85, 0.0, 1.0);
  vec3 outCol = col * mask + emberCol * spill * 0.8;
  gl_FragColor = vec4(outCol, alpha);
}
`

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: [{"test":"Reduced-motion insertBefore exception source diagnosis","status":"blocked-source","errors":[{"message":"Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.","stack":"NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.\n    at buildJon (http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:9250:17)\n    at http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:10357:11"}],"evidence":{"jonVeilParent":"jon-viewport","jonShakeChildren":["","jon-cold","jon-flash",""],"worldVeilParent":"world-viewport","danyVeilParent":"dany-viewport"}}]

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-7de9af82e50f/SKILL.md).
