# Pointer-depth layers and section lamplight

ID: fx-b3bdcac35cc3

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Pointer interaction; see the original event handlers. Target: [data-depth], [data-light]. Status: computed state change observed.

## Description
data-depth layers quickTo1.1s move normalized pointer x*depth and y*depth*.6; section light tracks locally with .7s quickTo and class-driven entry/exit.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[durga-main/components/Interactive.tsx:108](../source-references/durga-main/components/Interactive.tsx) (through line 119). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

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
1. data-depth layers quickTo1.1s move normalized pointer x*depth and y*depth*.6; section light tracks locally with .7s quickTo and class-driven entry/exit.
2. const layers=gsap.utils.toArray<HTMLElement>('[data-depth]').map(el=>({d:parseFloat(el.dataset.depth||'0'),x:gsap.quickTo(el,'x',{duration:1.1,ease:'power3'}),y:gsap.quickTo(el,'y',{duration:1.1,ease:'power3'})}));
3. const lx=gsap.quickTo(light,'x',{duration:.7,ease:'power3'}),ly=gsap.quickTo(light,'y',{duration:.7,ease:'power3'});

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-b3bdcac35cc3/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-b3bdcac35cc3/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // Layers drift against the pointer for depth.
   const layers=gsap.utils.toArray<HTMLElement>('[data-depth]').map(el=>({d:parseFloat(el.dataset.depth||'0'),x:gsap.quickTo(el,'x',{duration:1.1,ease:'power3'}),y:gsap.quickTo(el,'y',{duration:1.1,ease:'power3'})}));
   on(window,'pointermove',e=>{const nx=e.clientX/innerWidth*2-1,ny=e.clientY/innerHeight*2-1;layers.forEach(l=>{l.x(nx*l.d);l.y(ny*l.d*.6);});},{passive:true});

   // Soft lamplight that follows the pointer inside its section.
   document.querySelectorAll<HTMLElement>('[data-light]').forEach(light=>{
    const host=light.parentElement!;
    const lx=gsap.quickTo(light,'x',{duration:.7,ease:'power3'}),ly=gsap.quickTo(light,'y',{duration:.7,ease:'power3'});
    on(host,'pointermove',e=>{const b=host.getBoundingClientRect();lx(e.clientX-b.left);ly(e.clientY-b.top);});
    on(host,'pointerenter',e=>{const b=host.getBoundingClientRect();gsap.set(light,{x:e.clientX-b.left,y:e.clientY-b.top});light.classList.add('is-lit');});
    on(host,'pointerleave',()=>light.classList.remove('is-lit'));
   });
```

## Customization
- `duration:1.1`
- `ease:'power3'`
- `duration:1.1`
- `ease:'power3'`
- `duration:.7`
- `ease:'power3'`
- `duration:.7`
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
[Use the reproduction skill](../skills/fx-b3bdcac35cc3/SKILL.md).
