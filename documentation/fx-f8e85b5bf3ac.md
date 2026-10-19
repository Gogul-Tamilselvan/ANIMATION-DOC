# .cursor dot transition

ID: fx-f8e85b5bf3ac

## Visual preview
[Open the original live scene](/p/Enigma-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .cursor-dot. Status: computed state change observed.

## Description
Source CSS behavior for .cursor-dot. opacity: 0; transition:
      width 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      height 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.2s linear

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[Enigma-main/src/app/globals.css:293](../source-references/Enigma-main/src/app/globals.css) (through line 311). Original project metadata and licensing files are retained in source-references/Enigma-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Enigma-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Enigma-main, source-references/Enigma-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.9.0",
  "lenis": "^1.2.3",
  "next": "^15.3.0",
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}
```

## Animation breakdown
1. @layer components
2. opacity: 0
3. transition:
      width 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      height 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.2s linear

Source conditions: ["@layer components"]
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-f8e85b5bf3ac/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-f8e85b5bf3ac/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.cursor-dot {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 90;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--color-ink);
    border: 1px solid transparent;
    pointer-events: none;
    opacity: 0;
    transition:
      width 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      height 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.2s linear;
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

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-f8e85b5bf3ac/SKILL.md).
