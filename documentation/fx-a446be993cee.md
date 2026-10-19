# .pan slab visual treatment

ID: fx-a446be993cee

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Mount, timeline, or component state. Target: .pan__slab. Status: target found · motion unverified.

## Description
Visual treatment for .pan__slab. position:absolute; left:calc(-1 * var(--th,3) * var(--au)); right:calc(-1 * var(--th,3) * var(--au)); top:calc(-1 * var(--th,3) * var(--au)); bottom:calc(-1 * var(--th,3) * var(--au)); transform:translateZ(calc(var(--th,3) * var(--au) * -1)); background:#08080a; box-shadow:inset 0 0 0 1px rgba(255,255,255,.05); border-radius:calc(2 * var(--au));

Record type: static visual technique. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/space.css:107](../source-references/GIRL-main/space.css) (through line 121). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform:translateZ(calc(var(--th,3) * var(--au) * -1));
2. box-shadow:inset 0 0 0 1px rgba(255,255,255,.05);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-a446be993cee/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-a446be993cee/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* the slab behind the face: pushed back by the panel's thickness, so a yawed
   screen shows a real side edge instead of reading as a pasted cut-out       */
.pan__slab{
  position:absolute;
  left:calc(-1 * var(--th,3) * var(--au));
  right:calc(-1 * var(--th,3) * var(--au));
  top:calc(-1 * var(--th,3) * var(--au));
  bottom:calc(-1 * var(--th,3) * var(--au));
  transform:translateZ(calc(var(--th,3) * var(--au) * -1));
  background:#08080a;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.05);
  border-radius:calc(2 * var(--au));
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
[Use the reproduction skill](../skills/fx-a446be993cee/SKILL.md).
