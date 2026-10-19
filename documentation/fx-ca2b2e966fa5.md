# .skip link visual treatment

ID: fx-ca2b2e966fa5

## Visual preview
[Open the original live scene](/p/HABU--main/). Trigger: Mount, timeline, or component state. Target: .skip-link. Status: target found · motion unverified.

## Description
Visual treatment for .skip-link. position: fixed; top: -100%; left: 1rem; z-index: 100; padding: 0.5rem 1.25rem; border-radius: 9999px; background: #4fc3ff; color: #04121e; font-size: 13px; font-weight: 600; transition: top 200ms ease;

Record type: motion or transition. Category: Visual treatments / Other visual effects.

## Original source and attribution
[HABU--main/app/globals.css:211](../source-references/HABU--main/app/globals.css) (through line 225). Original project metadata and licensing files are retained in source-references/HABU--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/HABU--main/ on the library server. To reuse the exact scene in another site, copy public/projects/HABU--main, source-references/HABU--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@base-ui/react": "^1.6.0",
  "@gsap/react": "^2.1.2",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "framer-motion": "^12.42.2",
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "lucide-react": "^1.24.0",
  "next": "15.5.20",
  "react": "19.1.0",
  "react-dom": "19.1.0",
  "shadcn": "^4.13.0",
  "tailwind-merge": "^3.6.0",
  "tw-animate-css": "^1.4.0"
}
```

## Animation breakdown
1. transition: top 200ms ease;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-ca2b2e966fa5/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-ca2b2e966fa5/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


  .skip-link {
    position: fixed;
    top: -100%;
    left: 1rem;
    z-index: 100;
    padding: 0.5rem 1.25rem;
    border-radius: 9999px;
    background: #4fc3ff;
    color: #04121e;
    font-size: 13px;
    font-weight: 600;
    transition: top 200ms ease;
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
[Use the reproduction skill](../skills/fx-ca2b2e966fa5/SKILL.md).
