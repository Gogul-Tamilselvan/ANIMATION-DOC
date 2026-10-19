# Elliptical 3D portfolio conveyor with tangent yaw and depth brightness · frame

ID: fx-98e72e38fabe

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Elliptical 3D portfolio conveyor with tangent yaw and depth brightness. folio · frame. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/folio.js:283](../source-references/GIRL-main/folio.js) (through line 323). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. var e = ease(revealT / 0.46) * exitMul;
2. scene.style.opacity = e.toFixed(3);
3. if (wall)  wall.style.opacity  = (e * 0.95).toFixed(3);
4. if (floor) floor.style.opacity = (e * 0.9).toFixed(3);
5. if (ui)    ui.style.opacity    = ease((revealT - 0.85) / 0.5).toFixed(3);
6. section.style.setProperty('--cam-x', (37.2 - camX * 2.1).toFixed(2) + '%');
7. section.style.setProperty('--cam-y', (50 - camY * 1.5).toFixed(2) + '%');
8. section.style.setProperty('--wall-x', (camX * PARALLAX).toFixed(1) + 'px');
9. section.style.setProperty('--wall-y', (camY * PARALLAX * 0.6).toFixed(1) + 'px');

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-98e72e38fabe/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-98e72e38fabe/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function frame(now) {
    if (!running) return;
    /* never trust the clock to move forward: a backwards timestamp would
       drive the reveal negative and strand the section unlit */
    var dt = clamp((now - last) / 1000, 0, 0.05) || 0.016;
    last = now;

    if (revealT >= 0 && revealT < 2) {
      revealT += dt;
      var e = ease(revealT / 0.46) * exitMul;
      scene.style.opacity = e.toFixed(3);
      if (wall)  wall.style.opacity  = (e * 0.95).toFixed(3);
      if (floor) floor.style.opacity = (e * 0.9).toFixed(3);
      if (ui)    ui.style.opacity    = ease((revealT - 0.85) / 0.5).toFixed(3);
    }

    /* glide toward whatever the scroll (plus any drag) asks for. Nothing
       adds to `target` except the user.                                   */
    travel += (target - travel) * GLIDE;
    if (Math.abs(target - travel) < 0.002) travel = target;

    camX += (tgtX - camX) * 0.06;
    camY += (tgtY - camY) * 0.06;
    section.style.setProperty('--cam-x', (37.2 - camX * 2.1).toFixed(2) + '%');
    section.style.setProperty('--cam-y', (50 - camY * 1.5).toFixed(2) + '%');
    if (wall) {
      section.style.setProperty('--wall-x', (camX * PARALLAX).toFixed(1) + 'px');
      section.style.setProperty('--wall-y', (camY * PARALLAX * 0.6).toFixed(1) + 'px');
    }

    place();

    /* stop dead when there is nothing left to move */
    var busy = (revealT >= 0 && revealT < 2)
            || Math.abs(target - travel) > 0.002
            || Math.abs(tgtX - camX) > 0.0009
            || Math.abs(tgtY - camY) > 0.0009
            || dragging;
    if (!busy) { running = false; return; }
    raf = requestAnimationFrame(frame);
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
[Use the reproduction skill](../skills/fx-98e72e38fabe/SKILL.md).
