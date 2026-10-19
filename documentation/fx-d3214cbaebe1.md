# fadeInUp reusable motion variant

ID: fx-d3214cbaebe1

## Visual preview
[Open the original live scene](/p/R-VERIE-A-Waking-Dream-main/). Trigger: Variant state change. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Shared variant preserves exact initial/visible properties and luxury/expo easing.

Record type: motion / transition. Category: Reusable motion primitives / Reusable motion primitives.

## Original source and attribution
[R-VERIE-A-Waking-Dream-main/src/lib/motion.ts:50](../source-references/R-VERIE-A-Waking-Dream-main/src/lib/motion.ts) (through line 110). Original project metadata and licensing files are retained in source-references/R-VERIE-A-Waking-Dream-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/R-VERIE-A-Waking-Dream-main/ on the library server. To reuse the exact scene in another site, copy public/projects/R-VERIE-A-Waking-Dream-main, source-references/R-VERIE-A-Waking-Dream-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.1",
  "framer-motion": "^11.3.24",
  "lenis": "^1.1.14",
  "next": "^14.2.35",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "tailwind-merge": "^2.5.2"
}
```

## Animation breakdown
1. Shared variant preserves exact initial/visible properties and luxury/expo easing.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/reusable-motion-primitives/fx-d3214cbaebe1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/reusable-motion-primitives/fx-d3214cbaebe1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.luxury },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: ease.luxury },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.base, ease: ease.luxury },
  },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: duration.slow, ease: ease.luxury },
  },
};

/** A word/line that slides up from behind an overflow-hidden mask. */
export const maskUp: Variants = {
  hidden: { y: "120%" },
  visible: {
    y: "0%",
    transition: { duration: duration.slow, ease: ease.expoOut },
  },
};

/* ============================================================
   STAGGER ORCHESTRATION
   ============================================================ */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Directional slide-in factory. */
export const slideIn = (
```

## Customization
- `duration: duration.base`
- `ease: ease.luxury `
- `duration: duration.base`
- `ease: ease.luxury `
- `duration: duration.base`
- `ease: ease.luxury `
- `duration: duration.slow`
- `ease: ease.luxury `
- `duration: duration.slow`
- `ease: ease.expoOut `
- `stagger = 0.08`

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
[Use the reproduction skill](../skills/fx-d3214cbaebe1/SKILL.md).
