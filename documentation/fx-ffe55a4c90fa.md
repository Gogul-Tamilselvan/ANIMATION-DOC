# Canvas garment sparkle field

ID: fx-ffe55a4c90fa

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Shared motion frame / scene progress. Target: .world-intro. Status: target animation API observed.

## Description
Original sparkle renderer uses frame time and scene visibility for luminous accents.

Record type: motion / transition. Category: Canvas & particles / Canvas effects.

## Original source and attribution
[vara-studio-main/dist/ornaments.js:177](../source-references/vara-studio-main/dist/ornaments.js) (through line 199). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Canvas 2D, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Original sparkle renderer uses frame time and scene visibility for luminous accents.

Source conditions: []
Related files: dist/denim-art.js, dist/motion.js

## Reusable implementation
[Context player](../animations/canvas-particles/fx-ffe55a4c90fa/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-ffe55a4c90fa/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initSparkles(){
 if(!fine)return;
 const layer=document.createElement('div');layer.className='spark-layer';layer.setAttribute('aria-hidden','true');document.body.append(layer);
 let lx=null,ly=null,travelled=0,alive=0;
 addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||document.body.classList.contains('modal-open'))return;
  if(lx===null){lx=e.clientX;ly=e.clientY;return}
  travelled+=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;
  while(travelled>22){
   travelled-=22;if(alive>=28)break;
   const spark=document.createElement('i');spark.className='spark';alive++;
   spark.style.cssText=`translate:${(e.clientX+rand(-8,8)).toFixed(1)}px ${(e.clientY+rand(-8,8)).toFixed(1)}px;--s:${rand(5,11).toFixed(1)}px;--dx:${rand(-18,18).toFixed(1)}px;--dy:${rand(8,34).toFixed(1)}px;--life:${rand(.55,.95).toFixed(2)}s`;
   spark.addEventListener('animationend',()=>{spark.remove();alive--},{once:true});layer.append(spark);
  }
 },{passive:true});
}

export function initOrnaments(){
 if(state.reduced){$('.world-intro')?.classList.add('in');return}
 addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY},{passive:true});
 addEventListener('pointerleave',()=>{pointer.x=pointer.y=-999});
 initDrape();initConfetti();initSparkles();
}
```

## Customization
- `--s:${rand(5,11).toFixed(1)`
- `--dx:${rand(-18,18).toFixed(1)`
- `--dy:${rand(8,34).toFixed(1)`
- `--life:${rand(.55,.95).toFixed(2)`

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
[Use the reproduction skill](../skills/fx-ffe55a4c90fa/SKILL.md).
