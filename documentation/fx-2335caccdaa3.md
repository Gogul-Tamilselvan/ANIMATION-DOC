# Collection and gallery alternating slide-unveil

ID: fx-2335caccdaa3

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Component mount or source timeline clock. Target: .collection, .gallery-item. Status: blocked.

## Description
Alternating columns slide ±80px and rise70px over1.25s; image clips reveal bottom-to-top1.35s power3.inOut delayed.05s. Separate collection/gallery media targets.

Record type: motion / transition. Category: Images & media / Image & video.

## Original source and attribution
[durga-main/components/Motion.tsx:101](../source-references/durga-main/components/Motion.tsx) (through line 109). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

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
1. Alternating columns slide ±80px and rise70px over1.25s; image clips reveal bottom-to-top1.35s power3.inOut delayed.05s. Separate collection/gallery media targets.
2. .fromTo(card,{x:side*80,y:70,opacity:0},{x:0,y:0,opacity:1,duration:1.25,ease:'power3.out'},0)
3. .fromTo(card.querySelector(media),{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.35,ease:'power3.inOut'},.05);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-2335caccdaa3/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-2335caccdaa3/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // Cards in the left column arrive from the left, the right column from the right; each image unveils upward.
   const slideCards=(selector:string,media:string)=>gsap.utils.toArray<HTMLElement>(selector).forEach((card,i)=>{
    const side=i%2===0?-1:1;
    gsap.timeline({scrollTrigger:{trigger:card,start:'top 90%',toggleActions:'play none none reverse'}})
     .fromTo(card,{x:side*80,y:70,opacity:0},{x:0,y:0,opacity:1,duration:1.25,ease:'power3.out'},0)
     .fromTo(card.querySelector(media),{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.35,ease:'power3.inOut'},.05);
   });
   slideCards('.collection','.collection-photo');
   slideCards('.gallery-item','button');
```

## Customization
- `duration:1.25`
- `ease:'power3.out'`
- `duration:1.35`
- `ease:'power3.inOut'`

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
[Use the reproduction skill](../skills/fx-2335caccdaa3/SKILL.md).
