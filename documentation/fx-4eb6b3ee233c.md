# .burn visual treatment

ID: fx-4eb6b3ee233c

## Visual preview
[Open the original live scene](/p/one-piece--main/). Trigger: Mount, timeline, or component state. Target: .burn. Status: computed state change observed.

## Description
Visual treatment for .burn. position: absolute; inset: -25%; z-index: 2; pointer-events: none; opacity: 0; mix-blend-mode: screen; background: radial-gradient(30% 36% at 28% 56%, rgba(255, 64, 18, .95), rgba(255, 64, 18, 0) 72%), radial-gradient(26% 32% at 50% 44%, rgba(255, 168, 64, .9), rgba(255, 168, 64, 0) 72%), radial-gradient(18% 22% at 64% 58%, rgba(255, 246, 224, .95), rgba(255, 246, 224, 0) 72%), radial-gradient(40% 50% at 80% 40%, rgba(177, 0, 31, .8), rgba(177, 0

Record type: static visual technique. Category: Visual treatments / Other visual effects.

## Original source and attribution
[one-piece--main/css/style.css:192](../source-references/one-piece--main/css/style.css) (through line 206). Original project metadata and licensing files are retained in source-references/one-piece--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/one-piece--main/ on the library server. To reuse the exact scene in another site, copy public/projects/one-piece--main, source-references/one-piece--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. opacity: 0;
2. mix-blend-mode: screen;
3. radial-gradient(30% 36% at 28% 56%, rgba(255, 64, 18, .95), rgba(255, 64, 18, 0) 72%),
4. radial-gradient(26% 32% at 50% 44%, rgba(255, 168, 64, .9), rgba(255, 168, 64, 0) 72%),
5. radial-gradient(18% 22% at 64% 58%, rgba(255, 246, 224, .95), rgba(255, 246, 224, 0) 72%),
6. radial-gradient(40% 50% at 80% 40%, rgba(177, 0, 31, .8), rgba(177, 0, 31, 0) 70%);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-4eb6b3ee233c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-4eb6b3ee233c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* film burn: a hot flare that washes across the frame on big reveals */
.burn {
  position: absolute; inset: -25%;
  z-index: 2;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: screen;
  background:
    radial-gradient(30% 36% at 28% 56%, rgba(255, 64, 18, .95), rgba(255, 64, 18, 0) 72%),
    radial-gradient(26% 32% at 50% 44%, rgba(255, 168, 64, .9), rgba(255, 168, 64, 0) 72%),
    radial-gradient(18% 22% at 64% 58%, rgba(255, 246, 224, .95), rgba(255, 246, 224, 0) 72%),
    radial-gradient(40% 50% at 80% 40%, rgba(177, 0, 31, .8), rgba(177, 0, 31, 0) 70%);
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
[Use the reproduction skill](../skills/fx-4eb6b3ee233c/SKILL.md).
