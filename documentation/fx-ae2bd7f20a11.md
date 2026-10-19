# shimmer configured keyframes

ID: fx-ae2bd7f20a11

## Visual preview
[Open the original live scene](/p/R-VERIE-A-Waking-Dream-main/). Trigger: Animation utility class. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
TranslateX200% over2.5s; configured reusable Tailwind animation primitive.

Record type: motion / transition. Category: Transitions / Ambient and keyframe effects.

## Original source and attribution
[R-VERIE-A-Waking-Dream-main/tailwind.config.ts:166](../source-references/R-VERIE-A-Waking-Dream-main/tailwind.config.ts) (through line 213). Original project metadata and licensing files are retained in source-references/R-VERIE-A-Waking-Dream-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Tailwind CSS, CSS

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
1. TranslateX200% over2.5s; configured reusable Tailwind animation primitive.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-ae2bd7f20a11/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-ae2bd7f20a11/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
        shimmer: {
          "100%": { transform: "translateX(200%)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        "gold-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(-6%, 0, 0) rotate(0deg)", opacity: "0.55" },
          "50%": { transform: "translate3d(6%, -4%, 0) rotate(8deg)", opacity: "0.85" },
        },
        "scroll-hint": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "60%": { opacity: "1" },
          "100%": { transform: "translateY(12px)", opacity: "0" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up": "fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 14s ease-in-out infinite",
        shimmer: "shimmer 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        "gold-pulse": "gold-pulse 4s ease-in-out infinite",
        aurora: "aurora 18s ease-in-out infinite",
        "scroll-hint": "scroll-hint 2s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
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
[Use the reproduction skill](../skills/fx-ae2bd7f20a11/SKILL.md).
