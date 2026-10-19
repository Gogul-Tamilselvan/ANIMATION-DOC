# .marquee track animation

ID: fx-e1b72bd6d1f2

## Visual preview
[Open the original live scene](/p/Project1-main/). Trigger: Continuous / element mounted. Target: .marquee-track. Status: computed state change observed.

## Description
Visual treatment for .marquee-track. display: flex; width: max-content; animation: marquee-drift var(--marquee-duration, 22s) linear infinite;

Record type: motion or transition. Category: Visual treatments / Other visual effects.

## Original source and attribution
[Project1-main/src/app/globals.css:454](../source-references/Project1-main/src/app/globals.css) (through line 487). Original project metadata and licensing files are retained in source-references/Project1-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Project1-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Project1-main, source-references/Project1-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
1. animation: marquee-drift var(--marquee-duration, 22s) linear infinite;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-e1b72bd6d1f2/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-e1b72bd6d1f2/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


  /* =========================================================================
     IDENTITY MARQUEE
     A slow left-to-right drift, and the whole difficulty is that it must never
     restart. Scroll into it, resize the window, re-render React, hover it —
     the phase has to survive all of that or the strip stops reading as one
     continuous physical thing.

     So it is a plain CSS animation on a stable node, and every one of those
     hazards falls away for a structural reason rather than a workaround:

       scroll / in-view   CSS animations do not care where the viewport is,
                          so the marquee is never gated on an observer
       React re-render    the node is not remounted and the animation-name
                          never changes, so the running animation is untouched
       resize             the travel is a PERCENTAGE of the track, so a new
                          viewport changes the distance but not the progress —
                          it re-lays-out mid-stride instead of jumping. And
                          because the type is sized in vw, the track scales
                          with the viewport, so a fixed duration already gives
                          a constant perceived speed. Nothing to recompute,
                          therefore nothing to jump.
       hover              there is no hover handler at all

     Three copies rather than two: the loop shifts by exactly one copy, and
     with three the viewport is still covered at the moment of the reset even
     where the clamp caps the type on a very wide screen.
     ========================================================================= */
  .marquee-track {
    display: flex;
    width: max-content;
    animation: marquee-drift var(--marquee-duration, 22s) linear infinite;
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
[Use the reproduction skill](../skills/fx-e1b72bd6d1f2/SKILL.md).
