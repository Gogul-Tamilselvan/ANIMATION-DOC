# .js .gjws.is in .gjws card[data rv] transition

ID: fx-e2a7ff27a0ff

## Visual preview
[Open the original live scene](/p/geetha-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .js .gjws.is-in .gjws__card[data-rv]. Status: target absent in tested states.

## Description
Source CSS behavior for .js .gjws.is-in .gjws__card[data-rv]. opacity: 1; animation-name: gjrsCardIn, gjrsCardFloat; animation-duration: 1s, 6.5s; animation-timing-function: cubic-bezier(0.22, 1.4, 0.36, 1), ease-in-out; animation-delay: var(--d, 0s), calc(var(--d, 0s) + 1s)

Record type: motion / transition. Category: 3D & perspective / Cards & spatial layouts.

## Original source and attribution
[geetha-main/css/weight-scheme.css:148](../source-references/geetha-main/css/weight-scheme.css) (through line 156). Original project metadata and licensing files are retained in source-references/geetha-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/geetha-main/ on the library server. To reuse the exact scene in another site, copy public/projects/geetha-main, source-references/geetha-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. opacity: 1
2. animation-name: gjrsCardIn, gjrsCardFloat
3. animation-duration: 1s, 6.5s
4. animation-timing-function: cubic-bezier(0.22, 1.4, 0.36, 1), ease-in-out
5. animation-delay: var(--d, 0s), calc(var(--d, 0s) + 1s)
6. animation-iteration-count: 1, infinite
7. animation-fill-mode: both, none

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-e2a7ff27a0ff/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-e2a7ff27a0ff/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.js .gjws.is-in .gjws__card[data-rv] {
  opacity: 1;
  animation-name: gjrsCardIn, gjrsCardFloat;
  animation-duration: 1s, 6.5s;
  animation-timing-function: cubic-bezier(0.22, 1.4, 0.36, 1), ease-in-out;
  animation-delay: var(--d, 0s), calc(var(--d, 0s) + 1s);
  animation-iteration-count: 1, infinite;
  animation-fill-mode: both, none;
}
```

## Customization
- `duration: 1s`
- `delay: var(--d`
- `count: 1`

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
[Use the reproduction skill](../skills/fx-e2a7ff27a0ff/SKILL.md).
