# .face visual treatment

ID: fx-a1a0a7ccfc88

## Visual preview
[Open the original live scene](/p/Aivinci-main/). Trigger: Static source visual treatment (no animation implied). Target: .face. Status: target found · motion unverified.

## Description
Source CSS behavior for .face. backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3); transform: translateZ(calc(var(--thick) / 2))

Record type: static visual technique. Category: Visual treatments / Static visual techniques.

## Original source and attribution
[Aivinci-main/src/sections/ProductSystem.module.css:175](../source-references/Aivinci-main/src/sections/ProductSystem.module.css) (through line 188). Original project metadata and licensing files are retained in source-references/Aivinci-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Aivinci-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Aivinci-main, source-references/Aivinci-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@gsap/react": "^2.1.2",
  "gsap": "^3.15.0",
  "react": "^19.2.8",
  "react-dom": "^19.2.8"
}
```

## Animation breakdown
1. backdrop-filter: blur(14px) saturate(1.3)
2. backdrop-filter: blur(14px) saturate(1.3)
3. transform: translateZ(calc(var(--thick) / 2))

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-a1a0a7ccfc88/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-a1a0a7ccfc88/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.face {
  position: absolute;
  inset: 0;
  border-radius: 6px;
  background: color-mix(in srgb, var(--tone) 90%, transparent);
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -1px 0 rgba(0, 0, 0, 0.15),
    inset 1px 0 0 rgba(255, 255, 255, 0.25);
  overflow: hidden;
  transform: translateZ(calc(var(--thick) / 2));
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
[Use the reproduction skill](../skills/fx-a1a0a7ccfc88/SKILL.md).
