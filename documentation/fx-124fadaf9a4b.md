# .menu tag transition

ID: fx-124fadaf9a4b

## Visual preview
[Open the original live scene](/p/cinematic-portofilo-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .menu__tag. Status: target found · motion unverified.

## Description
Source CSS behavior for .menu__tag. transform: uppercase; opacity: 0; transition: opacity .5s ease .3s

Record type: motion / transition. Category: Navigation & overlays / Navigation.

## Original source and attribution
[cinematic-portofilo-main/src/styles/app.css:433](../source-references/cinematic-portofilo-main/src/styles/app.css) (through line 443). Original project metadata and licensing files are retained in source-references/cinematic-portofilo-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/cinematic-portofilo-main/ on the library server. To reuse the exact scene in another site, copy public/projects/cinematic-portofilo-main, source-references/cinematic-portofilo-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform: uppercase
2. opacity: 0
3. transition: opacity .5s ease .3s

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-124fadaf9a4b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-124fadaf9a4b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.menu__tag {
  margin: 26px 0 0;
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .3em;
  text-transform: uppercase;
  color: var(--dim);
  opacity: 0;
  transition: opacity .5s ease .3s;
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
[Use the reproduction skill](../skills/fx-124fadaf9a4b/SKILL.md).
