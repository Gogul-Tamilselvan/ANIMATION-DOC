# .glass visual treatment

ID: fx-b5fc8f689c7f

## Visual preview
[Open the original live scene](/p/Aivinci-main/). Trigger: Static source visual treatment (no animation implied). Target: .glass. Status: target found · motion unverified.

## Description
Source CSS behavior for .glass. transform-origin: 0 0; mix-blend-mode: screen

Record type: static visual technique. Category: Visual treatments / Static visual techniques.

## Original source and attribution
[Aivinci-main/src/components/product/PhoneInHand.module.css:51](../source-references/Aivinci-main/src/components/product/PhoneInHand.module.css) (through line 60). Original project metadata and licensing files are retained in source-references/Aivinci-main. No new license is granted for source, brands, fonts or media.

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
1. transform-origin: 0 0
2. mix-blend-mode: screen

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-b5fc8f689c7f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-b5fc8f689c7f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.glass {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  border-radius: 26px;
  pointer-events: none;
  background: linear-gradient(115deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 22%, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, 0.05) 100%);
  mix-blend-mode: screen;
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
[Use the reproduction skill](../skills/fx-b5fc8f689c7f/SKILL.md).
