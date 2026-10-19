# .patmo rays transition

ID: fx-aaaa244be65d

## Visual preview
[Open the original live scene](/p/Bahubali-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .patmo-rays. Status: computed state change observed.

## Description
Source CSS behavior for .patmo-rays. filter: blur(20px); mix-blend-mode: screen; opacity: 0.4; mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%); mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%)

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[Bahubali-main/src/app/globals.css:955](../source-references/Bahubali-main/src/app/globals.css) (through line 971). Original project metadata and licensing files are retained in source-references/Bahubali-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Bahubali-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Bahubali-main, source-references/Bahubali-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "next": "16.2.10",
  "react": "19.2.4",
  "react-dom": "19.2.4"
}
```

## Animation breakdown
1. filter: blur(20px)
2. mix-blend-mode: screen
3. opacity: 0.4
4. mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%)
5. mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%)
6. animation: rayDrift 42s ease-in-out infinite

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-aaaa244be65d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-aaaa244be65d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.patmo-rays {
  position: absolute;
  inset: -20% -20% auto -20%;
  height: 130%;
  background: repeating-conic-gradient(
    from 0deg at 50% -8%,
    rgba(120, 180, 255, 0) 0deg 2.6deg,
    rgba(120, 180, 255, 0.03) 2.6deg 3.2deg,
    rgba(120, 180, 255, 0) 3.2deg 5.8deg
  );
  filter: blur(20px);
  mix-blend-mode: screen;
  opacity: 0.4;
  -webkit-mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%);
  mask-image: radial-gradient(120% 90% at 50% 0%, #000, transparent 74%);
  animation: rayDrift 42s ease-in-out infinite;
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

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-aaaa244be65d/SKILL.md).
