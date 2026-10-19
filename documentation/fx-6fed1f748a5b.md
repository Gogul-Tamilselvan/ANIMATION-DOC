# Bride portrait gaze tilt

ID: fx-6fed1f748a5b

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Component mount or source timeline clock. Target: .editorial-portrait .rising-figure img. Status: target found · motion unverified.

## Description
Bride rotates around Y ±5deg and X ±2deg with1.2s power3 chase, returning to zero on leave.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[durga-main/components/Interactive.tsx:121](../source-references/durga-main/components/Interactive.tsx) (through line 128). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, Canvas 2D, JavaScript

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
1. Bride rotates around Y ±5deg and X ±2deg with1.2s power3 chase, returning to zero on leave.
2. const ry=gsap.quickTo(bride,'rotationY',{duration:1.2,ease:'power3'}),rx=gsap.quickTo(bride,'rotationX',{duration:1.2,ease:'power3'});

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-6fed1f748a5b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-6fed1f748a5b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // The bride turns gently toward the visitor.
   const bride=document.querySelector<HTMLElement>('.editorial-portrait .rising-figure img');
   const story=document.querySelector<HTMLElement>('.editorial');
   if(bride&&story){
    const ry=gsap.quickTo(bride,'rotationY',{duration:1.2,ease:'power3'}),rx=gsap.quickTo(bride,'rotationX',{duration:1.2,ease:'power3'});
    on(story,'pointermove',e=>{const b=story.getBoundingClientRect();ry(((e.clientX-b.left)/b.width-.5)*10);rx(-((e.clientY-b.top)/b.height-.5)*4);});
    on(story,'pointerleave',()=>{ry(0);rx(0);});
   }
```

## Customization
- `duration:1.2`
- `ease:'power3'`
- `duration:1.2`
- `ease:'power3'`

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
[Use the reproduction skill](../skills/fx-6fed1f748a5b/SKILL.md).
