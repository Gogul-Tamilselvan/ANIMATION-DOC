# .ingredient particle visual treatment

ID: fx-c1b4eeef4173

## Visual preview
[Open the original live scene](/p/Priya-main/). Trigger: Mount, timeline, or component state. Target: .ingredient-particle. Status: target absent in tested states.

## Description
Visual treatment for .ingredient-particle. --sz:var(--size);--spread:calc(.2 + .8 * var(--arrival,0));position:absolute;left:50%;top:50%;width:var(--sz);height:var(--sz);margin:calc(var(--sz) / -2) 0 0 calc(var(--sz) / -2);pointer-events:auto; transform:translate(calc(var(--x) * var(--spread) + var(--px) * var(--depth) * 36px),calc(var(--y) * var(--spread) + var(--py) * var(--depth) * 36px)) rotate(var(--r)); opacity:clamp(0,calc(var(--arrival,0) * 1.8 - .25),1)

Record type: static visual technique. Category: Parallax and depth effects / Parallax and depth effects.

## Original source and attribution
[Priya-main/app/globals.css:292](../source-references/Priya-main/app/globals.css) (through line 295). Original project metadata and licensing files are retained in source-references/Priya-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Priya-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Priya-main, source-references/Priya-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@base-ui/react": "^1.7.0",
  "@hookform/resolvers": "^5.7.1",
  "@shadcn/react": "^0.3.0",
  "class-variance-authority": "0.7.1",
  "clsx": "2.1.1",
  "cmdk": "^1.1.1",
  "date-fns": "^4.4.0",
  "drizzle-orm": "0.45.2",
  "embla-carousel-react": "^8.6.0",
  "input-otp": "^1.4.2",
  "lucide-react": "^1.31.0",
  "next": "16.3.4",
  "next-themes": "^0.4.6",
  "radix-ui": "^1.6.7",
  "react": "19.2.6",
  "react-day-picker": "^10.0.1",
  "react-dom": "19.2.6",
  "react-hook-form": "^7.85.0",
  "react-resizable-panels": "^4.12.2",
  "recharts": "^3.8.0",
  "sonner": "^2.0.8",
  "tailwind-merge": "3.6.0",
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. transform:translate(calc(var(--x) * var(--spread) + var(--px) * var(--depth) * 36px),calc(var(--y) * var(--spread) + var(--py) * var(--depth) * 36px)) rotate(var(--r));
2. opacity:clamp(0,calc(var(--arrival,0) * 1.8 - .25),1)

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/parallax-and-depth-effects/fx-c1b4eeef4173/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/parallax-and-depth-effects/fx-c1b4eeef4173/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css

.ingredient-particle{--sz:var(--size);--spread:calc(.2 + .8 * var(--arrival,0));position:absolute;left:50%;top:50%;width:var(--sz);height:var(--sz);margin:calc(var(--sz) / -2) 0 0 calc(var(--sz) / -2);pointer-events:auto;
 transform:translate(calc(var(--x) * var(--spread) + var(--px) * var(--depth) * 36px),calc(var(--y) * var(--spread) + var(--py) * var(--depth) * 36px)) rotate(var(--r));
 opacity:clamp(0,calc(var(--arrival,0) * 1.8 - .25),1)}
```

## Customization
- `--sz:var(--size)`
- `--spread:calc(.2 + .8 * var(--arrival,0))`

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
[Use the reproduction skill](../skills/fx-c1b4eeef4173/SKILL.md).
