# Elliptical 3D portfolio conveyor with tangent yaw and depth brightness · place

ID: fx-c5fb46cfea1c

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Elliptical 3D portfolio conveyor with tangent yaw and depth brightness. folio · place. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/folio.js:210](../source-references/GIRL-main/folio.js) (through line 270). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. var st = Math.sin(r), ct = Math.cos(r);
2. if (p.lastO !== 0) { p.el.style.setProperty('--o', 0); p.lastO = 0; }
3. var face = Math.cos(yaw * Math.PI / 180);
4. p.el.style.setProperty('--tx', (X * FU).toFixed(1) + 'px');
5. p.el.style.setProperty('--ty', (c.y * FU).toFixed(1) + 'px');
6. p.el.style.setProperty('--tz', (Z * FU).toFixed(1) + 'px');
7. p.el.style.setProperty('--yaw', yaw.toFixed(2) + 'deg');
8. p.el.style.setProperty('--tilt', tilt.toFixed(2) + 'deg');
9. if (qo !== p.lastO) { p.el.style.setProperty('--o', qo); p.lastO = qo; }
10. if (qv !== p.lastV) { p.veil.style.setProperty('--v', qv); p.lastV = qv; }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-c5fb46cfea1c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-c5fb46cfea1c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function place() {
    for (var i = 0; i < panels.length; i++) {
      var p = panels[i], c = p.cfg;
      var win = c.count * c.step;

      /* wrap into a window that is an exact multiple of the pitch, so the
         spacing is preserved across the seam and the seam itself is dark  */
      var t = (p.base + travel + win * 0.5) % win;
      if (t < 0) t += win;
      t -= win * 0.5;

      var r  = t * Math.PI / 180;
      var st = Math.sin(r), ct = Math.cos(r);
      var Z  = -c.D + c.B * ct;
      var s  = P / (P - Z);
      var X  = (c.A * st + c.xOff) * 1;
      var yaw = Math.atan2(c.B * st, c.A * ct) * 180 / Math.PI;

      /* screens ride the arc, so a little of the tilt comes with it */
      var tilt = -st * 1.6;

      var vis = 1 - smooth(c.fadeIn, c.fadeOut, Math.abs(t));
      if (vis <= 0.001) {
        if (p.lastO !== 0) { p.el.style.setProperty('--o', 0); p.lastO = 0; }
        if (p.live) { p.el.classList.remove('is-live'); p.live = false; }
        continue;
      }

      /* depth -> light. Near screens read fully; far ones sink into the room */
      var near = P / (P - (-c.D + c.B));
      var far  = P / (P - (-c.D - c.B));
      var d    = clamp((s - far) / (near - far), 0, 1);
      /* a raked screen catches less of the implied light, so brightness
         follows facing as well as depth — this is what sinks the wings   */
      var face = Math.cos(yaw * Math.PI / 180);
      /* the near arc is the lit part of the room: brightness falls with both
         facing and angular distance from it                                */
      var lit  = 1 - 0.42 * smooth(4, 58, Math.abs(t));
      var o    = (0.40 + 0.60 * Math.pow(d, 0.85)) * (0.52 + 0.48 * face) * lit
                 * vis * revealFor(p, d) * exitMul;
      var v    = (c === BACK ? 0.26 : 0) + 0.42 * Math.pow(1 - d, 1.1)
                 + 0.30 * (1 - face) + 0.22 * (1 - lit);

      if (Math.abs(t - p.lastT) > 0.004) {
        p.el.style.setProperty('--tx', (X * FU).toFixed(1) + 'px');
        p.el.style.setProperty('--ty', (c.y * FU).toFixed(1) + 'px');
        p.el.style.setProperty('--tz', (Z * FU).toFixed(1) + 'px');
        p.el.style.setProperty('--yaw', yaw.toFixed(2) + 'deg');
        p.el.style.setProperty('--tilt', tilt.toFixed(2) + 'deg');
        p.lastT = t;
      }
      var qo = Math.round(o * 100) / 100, qv = Math.round(Math.min(v, 0.93) * 100) / 100;
      if (qo !== p.lastO) { p.el.style.setProperty('--o', qo); p.lastO = qo; }
      if (qv !== p.lastV) { p.veil.style.setProperty('--v', qv); p.lastV = qv; }

      var live = p.tier === 'front' && d > 0.55 && vis > 0.7;
      if (live !== p.live) { p.el.classList.toggle('is-live', live); p.live = live; }
    }
  }

  /* entry: foreground first, then midground, then the deep tier */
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
[Use the reproduction skill](../skills/fx-c5fb46cfea1c/SKILL.md).
