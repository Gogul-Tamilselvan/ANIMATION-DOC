# Expression cards masked upward reveal

ID: fx-3fe0da7ec7c3

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Scroll position; reversible where the source maps progress. Target: .emotion-card. Status: blocked.

## Description
Five emotion cards rise65%, fade and unclip inset100%→0 over1.15s with.12 stagger; reverse when scrolling back.

Record type: motion / transition. Category: Scroll & storytelling / Scroll & storytelling.

## Original source and attribution
[durga-main/components/Motion.tsx:80](../source-references/durga-main/components/Motion.tsx) (through line 85). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, JavaScript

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
1. Five emotion cards rise65%, fade and unclip inset100%→0 over1.15s with.12 stagger; reverse when scrolling back.
2. gsap.timeline({scrollTrigger:{trigger:'.monochrome-frame',start:'top 70%',end:'top 5%',scrub:1}})
3. .fromTo('.caption-left',{x:-90,opacity:0},{x:0,opacity:1,ease:'power2.out'},0)
4. .fromTo('.caption-right',{x:90,opacity:0},{x:0,opacity:1,ease:'power2.out'},0)
5. .fromTo('.portrait-lotus',{rotation:-120,opacity:0},{rotation:0,opacity:1,ease:'power2.out'},0);
6. gsap.fromTo('.emotion-card',{yPercent:65,opacity:0,clipPath:'inset(100% 0% 0% 0%)'},{yPercent:0,opacity:1,clipPath:'inset(0% 0% 0% 0%)',duration:1.15,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.emotion-cards',start:'top 92%',toggleActions:'play none none reverse'}});

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-3fe0da7ec7c3/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-3fe0da7ec7c3/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // Her story: captions arrive from either edge; the five expressions rise one after another.
   gsap.timeline({scrollTrigger:{trigger:'.monochrome-frame',start:'top 70%',end:'top 5%',scrub:1}})
    .fromTo('.caption-left',{x:-90,opacity:0},{x:0,opacity:1,ease:'power2.out'},0)
    .fromTo('.caption-right',{x:90,opacity:0},{x:0,opacity:1,ease:'power2.out'},0)
    .fromTo('.portrait-lotus',{rotation:-120,opacity:0},{rotation:0,opacity:1,ease:'power2.out'},0);
   gsap.fromTo('.emotion-card',{yPercent:65,opacity:0,clipPath:'inset(100% 0% 0% 0%)'},{yPercent:0,opacity:1,clipPath:'inset(0% 0% 0% 0%)',duration:1.15,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.emotion-cards',start:'top 92%',toggleActions:'play none none reverse'}});
```

## Customization
- `scrub:1`
- `ease:'power2.out'`
- `ease:'power2.out'`
- `ease:'power2.out'`
- `duration:1.15`
- `stagger:.12`
- `ease:'power3.out'`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

Blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Original photo/generated-figure asset tree is absent. Controller source and target DOM are complete but image-dependent visual result is incomplete.

## AI reproduction
[Use the reproduction skill](../skills/fx-3fe0da7ec7c3/SKILL.md).
