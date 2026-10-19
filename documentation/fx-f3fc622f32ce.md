# .folio wall visual treatment

ID: fx-f3fc622f32ce

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Mount, timeline, or component state. Target: .folio__wall. Status: computed state change observed.

## Description
Visual treatment for .folio__wall. position:absolute; left:-10%; top:-10%; width:120%; height:120%; background: radial-gradient(46% 44% at 39% 46%, #0d0b0c 0%, #070607 45%, #000 76%), radial-gradient(30% 34% at 30% 52%, rgba(120,6,14,.16) 0%, rgba(0,0,0,0) 70%); transform:translate3d(var(--wall-x,0px),var(--wall-y,0px),0); z-index:0; opacity:var(--enter,0);

Record type: static visual technique. Category: Visual treatments / Other visual effects.

## Original source and attribution
[GIRL-main/folio.css:49](../source-references/GIRL-main/folio.css) (through line 63). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. radial-gradient(46% 44% at 39% 46%, #0d0b0c 0%, #070607 45%, #000 76%),
2. radial-gradient(30% 34% at 30% 52%, rgba(120,6,14,.16) 0%, rgba(0,0,0,0) 70%);
3. transform:translate3d(var(--wall-x,0px),var(--wall-y,0px),0);
4. opacity:var(--enter,0);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-f3fc622f32ce/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-f3fc622f32ce/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* ---------------------------------------------------------------------------
   THE ROOM — no walls, only tonal separation, exactly as Sections 01/02
   --------------------------------------------------------------------------*/
.folio__wall{
  position:absolute;
  left:-10%; top:-10%; width:120%; height:120%;
  background:
    radial-gradient(46% 44% at 39% 46%, #0d0b0c 0%, #070607 45%, #000 76%),
    radial-gradient(30% 34% at 30% 52%, rgba(120,6,14,.16) 0%, rgba(0,0,0,0) 70%);
  transform:translate3d(var(--wall-x,0px),var(--wall-y,0px),0);
  z-index:0;
  opacity:var(--enter,0);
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



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-f3fc622f32ce/SKILL.md).
