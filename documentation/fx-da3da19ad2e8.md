# Lamp-origin courtyard reveal

ID: fx-da3da19ad2e8

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Component mount or source timeline clock. Target: .intro-celebration. Status: blocked.

## Description
Dancers rise115%; diya scales with back.out(2.2); a circle expands0→150% from measured flame origin while courtyard scale1.3→1; cream base vanishes and text rises.

Record type: motion / transition. Category: Typography / Text & typography.

## Original source and attribution
[durga-main/components/Motion.tsx:33](../source-references/durga-main/components/Motion.tsx) (through line 46). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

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
1. Dancers rise115%; diya scales with back.out(2.2); a circle expands0→150% from measured flame origin while courtyard scale1.3→1; cream base vanishes and text rises.
2. gsap.timeline({scrollTrigger:{trigger:'.intro-celebration',start:'top 75%',end:'bottom bottom',scrub:.8,invalidateOnRefresh:true}})
3. .fromTo('.intro-dancer-left',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},0)
4. .fromTo('.intro-dancer-right',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},.15)
5. .fromTo('.intro-cel-lamp',{scale:0,opacity:0},{scale:1,opacity:1,duration:.55,ease:'back.out(2.2)'},1.15)
6. .fromTo('.intro-cel-reveal',{clipPath:()=>`circle(0% at ${origin()})`},{clipPath:()=>`circle(150% at ${origin()})`,duration:2.1,ease:'power1.in'},1.7)
7. .fromTo('.intro-courtyard',{scale:1.3},{scale:1,duration:2.3,ease:'power1.out'},1.7)
8. .to('.intro-cel-base',{opacity:0,duration:.8},2.4)
9. .fromTo('.intro-dance-heading',{y:45,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.1)
10. .fromTo('.intro-dance-bottom',{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.3)
11. .to({},{duration:.4});

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-da3da19ad2e8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-da3da19ad2e8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // The dancers rise first on cream; then the diya is lit and the night courtyard spreads out from its flame.
   const celStage=document.querySelector<HTMLElement>('.intro-cel-stage');
   const lamp=document.querySelector<HTMLElement>('.intro-cel-lamp');
   const origin=()=>celStage&&lamp?`${((lamp.offsetLeft+lamp.offsetWidth/2)/celStage.offsetWidth*100).toFixed(2)}% ${((lamp.offsetTop+lamp.offsetHeight*.4)/celStage.offsetHeight*100).toFixed(2)}%`:'50% 80%';
   gsap.timeline({scrollTrigger:{trigger:'.intro-celebration',start:'top 75%',end:'bottom bottom',scrub:.8,invalidateOnRefresh:true}})
    .fromTo('.intro-dancer-left',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},0)
    .fromTo('.intro-dancer-right',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},.15)
    .fromTo('.intro-cel-lamp',{scale:0,opacity:0},{scale:1,opacity:1,duration:.55,ease:'back.out(2.2)'},1.15)
    .fromTo('.intro-cel-reveal',{clipPath:()=>`circle(0% at ${origin()})`},{clipPath:()=>`circle(150% at ${origin()})`,duration:2.1,ease:'power1.in'},1.7)
    .fromTo('.intro-courtyard',{scale:1.3},{scale:1,duration:2.3,ease:'power1.out'},1.7)
    .to('.intro-cel-base',{opacity:0,duration:.8},2.4)
    .fromTo('.intro-dance-heading',{y:45,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.1)
    .fromTo('.intro-dance-bottom',{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.3)
    .to({},{duration:.4});
```

## Customization
- `scrub:.8`
- `duration:1.4`
- `ease:'power2.out'`
- `duration:1.4`
- `ease:'power2.out'`
- `duration:.55`
- `ease:'back.out(2.2)'`
- `duration:2.1`
- `ease:'power1.in'`
- `duration:2.3`
- `ease:'power1.out'`
- `duration:.8`
- `duration:.8`
- `ease:'power2.out'`
- `duration:.8`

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
[Use the reproduction skill](../skills/fx-da3da19ad2e8/SKILL.md).
