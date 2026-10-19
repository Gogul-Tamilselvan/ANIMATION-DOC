# .intro lamp>i transition

ID: fx-765fbedd410d

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .intro-lamp>i. Status: target absent in tested states.

## Description
Source CSS behavior for .intro-lamp>i. transform-origin:50% 100%; animation:intro-flame 1.8s ease-in-out infinite alternate

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[durga-main/app/intro.css:3](../source-references/durga-main/app/intro.css) (through line 3). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/durga-main/ on the library server. To reuse the exact scene in another site, copy public/projects/durga-main, source-references/durga-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "next": "16.3.4",
  "react": "19.2.6",
  "react-dom": "19.2.6",
  "gsap": "^3.14.2",
  "lucide-react": "^0.468.0"
}
```

## Animation breakdown
1. transform-origin:50% 100%
2. animation:intro-flame 1.8s ease-in-out infinite alternate

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-765fbedd410d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-765fbedd410d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.intro-lamp>i{position:absolute;left:43%;bottom:27%;width:19%;height:54%;border-radius:55% 5% 50% 50%;background:radial-gradient(ellipse at 50% 80%,#fffce7 8%,#ffef95 24%,#ffb840 52%,#f76716 78%,transparent 85%);transform-origin:50% 100%;animation:intro-flame 1.8s ease-in-out infinite alternate}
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
[Use the reproduction skill](../skills/fx-765fbedd410d/SKILL.md).
