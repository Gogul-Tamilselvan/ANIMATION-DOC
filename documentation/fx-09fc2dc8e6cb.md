# color abyss: #020b16; color glow: #a7e7ff; color mist: #b7c2cf; animate mouse wheel: mouse wheel 2.4s ease in out infinite; animate dive hint: dive hint 2.4s ease in out infinite; animate veil scan: veil scan 1.6s ease in out infinite; mouse wheel keyframes

ID: fx-09fc2dc8e6cb

## Visual preview
[Open the original live scene](/p/HABU--main/). Trigger: Mount, timeline, or component state. Target: --color-abyss: #020b16;
  --color-glow: #a7e7ff;
  --color-mist: #b7c2cf;

  --animate-mouse-wheel: mouse-wheel 2.4s ease-in-out infinite;
  --animate-dive-hint: dive-hint 2.4s ease-in-out infinite;
  --animate-veil-scan: veil-scan 1.6s ease-in-out infinite;

  @keyframes mouse-wheel. Status: target absent in tested states.

## Description
Visual treatment for --color-abyss: #020b16;
  --color-glow: #a7e7ff;
  --color-mist: #b7c2cf;

  --animate-mouse-wheel: mouse-wheel 2.4s ease-in-out infinite;
  --animate-dive-hint: dive-hint 2.4s ease-in-out infinite;
  --animate-veil-scan: veil-scan 1.6s ease-in-out infinite;

  @keyframes mouse-wheel. 0% { transform: translateY(0); opacity: 0; } 18% { opacity: 1; } 62% { transform: translateY(9px); opacity: 0; } 100% { transform: translateY(9px); opacity: 0; }

Record type: motion or transition. Category: Visual treatments / Other visual effects.

## Original source and attribution
[HABU--main/app/globals.css:12](../source-references/HABU--main/app/globals.css) (through line 37). Original project metadata and licensing files are retained in source-references/HABU--main. No new license is granted for source, brands, fonts or media.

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
1. transform: translateY(0);
2. opacity: 0;
3. opacity: 1;
4. transform: translateY(9px);
5. opacity: 0;
6. transform: translateY(9px);
7. opacity: 0;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-09fc2dc8e6cb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-09fc2dc8e6cb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css

  --color-abyss: #020b16;
  --color-glow: #a7e7ff;
  --color-mist: #b7c2cf;

  --animate-mouse-wheel: mouse-wheel 2.4s ease-in-out infinite;
  --animate-dive-hint: dive-hint 2.4s ease-in-out infinite;
  --animate-veil-scan: veil-scan 1.6s ease-in-out infinite;

  @keyframes mouse-wheel {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    18% {
      opacity: 1;
    }
    62% {
      transform: translateY(9px);
      opacity: 0;
    }
    100% {
      transform: translateY(9px);
      opacity: 0;
    }
  }
```

## Customization
- `--color-abyss: #020b16`
- `--color-glow: #a7e7ff`
- `--color-mist: #b7c2cf`
- `--animate-mouse-wheel: mouse-wheel 2.4s ease-in-out infinite`
- `--animate-dive-hint: dive-hint 2.4s ease-in-out infinite`
- `--animate-veil-scan: veil-scan 1.6s ease-in-out infinite`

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
[Use the reproduction skill](../skills/fx-09fc2dc8e6cb/SKILL.md).
