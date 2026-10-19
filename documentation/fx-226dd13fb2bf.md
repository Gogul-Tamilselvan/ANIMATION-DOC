# .ingredient panel visual treatment

ID: fx-226dd13fb2bf

## Visual preview
[Open the original live scene](/p/Priya-main/). Trigger: Mount, timeline, or component state. Target: .ingredient-panel. Status: target absent in tested states.

## Description
Visual treatment for .ingredient-panel. position:absolute;top:50%;width:min(310px,25vw);z-index:5;padding:24px 22px;background:#f9f4efd6;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid #c9b3a066;border-radius:22px;box-shadow:0 30px 60px -40px #3c292366;opacity:0;visibility:hidden;transition:opacity .6s,transform .8s cubic-bezier(.2,.8,.2,1),visibility 0s linear .6s

Record type: motion or transition. Category: Visual treatments / Other visual effects.

## Original source and attribution
[Priya-main/app/globals.css:309](../source-references/Priya-main/app/globals.css) (through line 312). Original project metadata and licensing files are retained in source-references/Priya-main. No new license is granted for source, brands, fonts or media.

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
1. backdrop-filter:blur(10px);
2. -webkit-backdrop-filter:blur(10px);
3. box-shadow:0 30px 60px -40px #3c292366;
4. opacity:0;
5. transition:opacity .6s,transform .8s cubic-bezier(.2,.8,.2,1),visibility 0s linear .6s

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-226dd13fb2bf/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-226dd13fb2bf/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* ---------- Ingredient panels ---------- */
.ingredient-panel{position:absolute;top:50%;width:min(310px,25vw);z-index:5;padding:24px 22px;background:#f9f4efd6;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid #c9b3a066;border-radius:22px;box-shadow:0 30px 60px -40px #3c292366;opacity:0;visibility:hidden;transition:opacity .6s,transform .8s cubic-bezier(.2,.8,.2,1),visibility 0s linear .6s}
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
[Use the reproduction skill](../skills/fx-226dd13fb2bf/SKILL.md).
