# Card tilt and pointer sheen

ID: fx-dbef53767ceb

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Component mount or source timeline clock. Target: [data-tilt]. Status: computed state change observed.

## Description
Cards rotate ±4.5deg over .6s quickTo and update --gx/--gy for highlight position; reset rotation on leave.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[durga-main/components/Interactive.tsx:130](../source-references/durga-main/components/Interactive.tsx) (through line 135). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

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
1. Cards rotate ±4.5deg over .6s quickTo and update --gx/--gy for highlight position; reset rotation on leave.
2. const rx=gsap.quickTo(el,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(el,'rotationY',{duration:.6,ease:'power3'});

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-dbef53767ceb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-dbef53767ceb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // Cards tilt under the pointer with a moving sheen.
   gsap.utils.toArray<HTMLElement>('[data-tilt]').forEach(el=>{
    const rx=gsap.quickTo(el,'rotationX',{duration:.6,ease:'power3'}),ry=gsap.quickTo(el,'rotationY',{duration:.6,ease:'power3'});
    on(el,'pointermove',e=>{const b=el.getBoundingClientRect(),px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height;ry((px-.5)*9);rx(-(py-.5)*9);el.style.setProperty('--gx',`${px*100}%`);el.style.setProperty('--gy',`${py*100}%`);});
    on(el,'pointerleave',()=>{rx(0);ry(0);});
   });
```

## Customization
- `duration:.6`
- `ease:'power3'`
- `duration:.6`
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
[Use the reproduction skill](../skills/fx-dbef53767ceb/SKILL.md).
