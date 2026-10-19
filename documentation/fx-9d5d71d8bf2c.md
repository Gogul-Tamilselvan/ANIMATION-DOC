# main · frame

ID: fx-9d5d71d8bf2c

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
main · frame. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Navigation & overlays / Navigation and menu animations.

## Original source and attribution
[Mahira-main/js/main.js:190](../source-references/Mahira-main/js/main.js) (through line 217). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, requestAnimationFrame, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. ctx.drawImage(sprite, g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
2. var tw = 0.72 + 0.28 * Math.sin(p.tw + p.life * 9);
3. ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-9d5d71d8bf2c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-9d5d71d8bf2c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    function frame(t) {
      raf = 0;
      var dt = Math.min((t - last) / 1000 || 0.016, 0.05); last = t;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var k in glows) {
        var g = glows[k];
        if (g.a > 0.004) {
          ctx.globalAlpha = g.a;
          ctx.drawImage(sprite, g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
        }
      }
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i];
        p.life += dt;
        if (p.life > p.max) { parts.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vx *= (1 - 1.4 * dt); p.vy = p.vy * (1 - 1.2 * dt) - 6 * dt;
        var f = p.life / p.max;
        var tw = 0.72 + 0.28 * Math.sin(p.tw + p.life * 9);
        ctx.globalAlpha = Math.max(0, (f < 0.18 ? f / 0.18 : 1 - (f - 0.18) / 0.82)) * 0.9 * tw;
        var r = p.r * (2.4 + f);
        ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      if (running) raf = requestAnimationFrame(frame);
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
[Use the reproduction skill](../skills/fx-9d5d71d8bf2c/SKILL.md).
