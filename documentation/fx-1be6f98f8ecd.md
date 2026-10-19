# .panel Inner transition

ID: fx-1be6f98f8ecd

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .panelInner. Status: target absent in tested states.

## Description
Source CSS behavior for .panelInner. transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s ease,
    border-color 0.4s ease, filter 0.4s ease; filter: saturate(0.94)

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[-Gireesh-Portfolio-master/components/sections/Connect/Connect.module.css:73](../source-references/-Gireesh-Portfolio-master/components/sections/Connect/Connect.module.css) (through line 89). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-Gireesh-Portfolio-master/ on the library server. To reuse the exact scene in another site, copy public/projects/-Gireesh-Portfolio-master, source-references/-Gireesh-Portfolio-master, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.26",
  "next": "16.3.0",
  "react": "19.2.8",
  "react-dom": "19.2.8",
  "three": "^0.185.1"
}
```

## Animation breakdown
1. transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s ease,
    border-color 0.4s ease, filter 0.4s ease
2. filter: saturate(0.94)

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-1be6f98f8ecd/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-1be6f98f8ecd/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.panelInner {
  position: relative;
  width: 218px;
  height: 300px;
  border-radius: 22px;
  background: var(--ph);
  border: 1px solid var(--line);
  box-shadow: 0 30px 70px -22px rgba(20, 20, 20, 0.2);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s ease,
    border-color 0.4s ease, filter 0.4s ease;
  filter: saturate(0.94);
  will-change: transform;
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

Dynamic route requires parameters: app/work/[slug]/page.tsx
Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-1be6f98f8ecd/SKILL.md).
