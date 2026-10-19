# Persistent butterfly journey: stage thresholds

ID: fx-cbab8f78f55d

## Visual preview
[Open the original live scene](/p/mamitha-baiju-main/). Trigger: Scroll progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
One continuous swarm blends from intro S curve to ribbon, wave, clockwise orbit, crossing, paired screen trails, gallery circuit, and finale orbit. Thresholds are measured in viewport scroll units; seeds persist across sections.

Record type: static visual technique. Category: Scroll & storytelling / Interactive storytelling.

## Original source and attribution
[mamitha-baiju-main/src/lib/curve.ts:35](../source-references/mamitha-baiju-main/src/lib/curve.ts) (through line 91). Original project metadata and licensing files are retained in source-references/mamitha-baiju-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Framer Motion, Parametric curves

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/mamitha-baiju-main/ on the library server. To reuse the exact scene in another site, copy public/projects/mamitha-baiju-main, source-references/mamitha-baiju-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.23.12",
  "lucide-react": "^0.469.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

## Animation breakdown
1. One parametric path per butterfly, blended through five shapes as the page
2. Every stage is a blend, never a cut: the same twenty butterflies take each

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-cbab8f78f55d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-cbab8f78f55d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
   THE BUTTERFLY STREAM

   One parametric path per butterfly, blended through five shapes as the page
   scrolls. Blending a sine ribbon toward a circle passes through exactly the
   curving arcs the transition wants, so "curve" needs no shape of its own.

   `t` is the butterfly's place along the ribbon (0→1). `s` is the journey in
   *viewports scrolled*, which is what keeps the stream continuous: the same
   thirty butterflies fly the whole page, and each section simply owns a slice
   of s. Nothing is ever unmounted, reset or re-seeded between sections.

     s < 0      THE INTRO: the page opens one intro-section early, and the
                journey is anchored at the hero — so the intro occupies
                negative s and not one downstream mark moves. The stream
                holds a large S-curve swarm filling the first screen, then
                travels left and gathers into the hero's entering ribbon as
                s rises to 0. Scroll is the transition.
     s ≈ 0      flowing into the hero from the left edge
     0.10–0.42  gathering into a straight ribbon
     0.38–0.70  the ribbon breathes into a travelling wave
     0.68–1.05  the wave closes into an orbit  (section 02 pins at s = 1.0)
     1.05–2.05  the orbit holds, turning clockwise around the ring
     2.05–2.95  the orbit unwinds and crosses into section 03
     2.95–5.30  a wave crossing the middle of the reel, drifting with scroll
     5.30–6.30  the ribbon parts into two trails, above and below the curved
                screens of sections 04 and 05
     10.6–11.4  the trails gather into the gallery circuit — a closed loop
                threaded through section 06's ten cards in reference order,
                advanced by scroll, breathing on its own when scroll rests
     finale     as section 07 arrives (its start depends on the gallery's
                vw-based height, so the marks are computed per-call), the
                circuit hands over to a slow orbit around the card fan

   Every stage is a blend, never a cut: the same twenty butterflies take each
   new destination while their paths stay continuous in s, so nothing resets
   at any section boundary.
   ========================================================================= */

export const STREAM_STAGES = {
  gather: [0.1, 0.42] as const,
  wave: [0.38, 0.7] as const,
  orbit: [0.68, 1.05] as const,
  crossing: [2.05, 2.95] as const,
  screen: [5.3, 6.3] as const,
  gallery: [10.6, 11.4] as const,
}

/** The intro section's height, in viewports. The journey is hero-anchored, so
 *  the intro spans s ∈ [−INTRO_VH, 0) and nothing downstream re-times. */
export const INTRO_VH = 1.3

/** Where section 07 starts, in viewports — after the vw-tall gallery canvas. */
export const finaleTop = (vw: number, vh: number) => GALLERY.top + (GALLERY.aspect * vw) / vh

/* ----------------------------------------------------------------------------
   The gallery circuit. GALLERY_LOOP's anchors (canvas fractions) are threaded
   with a closed Catmull-Rom spline, so the ribbon curves past each card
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



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-cbab8f78f55d/SKILL.md).
