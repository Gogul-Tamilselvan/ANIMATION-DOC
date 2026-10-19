# Petal offering and ripple

ID: fx-8c1ad80f2b3e

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: User click, tap, or press. Target: [data-petals]. Status: target animation API observed.

## Description
Stage tap creates expanding ring .2→2.6 over1.3s and 11 petals launched50–170px then falling220–380px over2.4–3.6s with random rotation and .9s fade.

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[durga-main/components/Interactive.tsx:40](../source-references/durga-main/components/Interactive.tsx) (through line 58). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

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
1. Stage tap creates expanding ring .2→2.6 over1.3s and 11 petals launched50–170px then falling220–380px over2.4–3.6s with random rotation and .9s fade.
2. gsap.fromTo(ring,{x,y,scale:.2,opacity:.9},{scale:2.6,opacity:0,duration:1.3,ease:'power2.out',onComplete:()=>ring.remove()});
3. .to(p,{x:x+Math.cos(angle)*dist,y:y+Math.sin(angle)*dist*.75,duration:.75,ease:'power3.out'})
4. .to(p,{y:`+=${gsap.utils.random(220,380)}`,x:`+=${gsap.utils.random(-70,70)}`,rotation:`+=${gsap.utils.random(-300,300)}`,duration:gsap.utils.random(2.4,3.6),ease:'sine.in'},'>-.15')
5. .to(p,{opacity:0,duration:.9},'-=.9');

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-8c1ad80f2b3e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-8c1ad80f2b3e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // Petals offered with a tap or click anywhere in the opening scene.
   document.querySelectorAll<HTMLElement>('[data-petals]').forEach(stage=>{
    on(stage,'click',e=>{
     if((e.target as HTMLElement).closest('a,button'))return;
     if(stage.querySelectorAll('.petal').length>70)return;
     const box=stage.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
     const ring=document.createElement('span');ring.className='petal-ripple';stage.appendChild(ring);
     gsap.fromTo(ring,{x,y,scale:.2,opacity:.9},{scale:2.6,opacity:0,duration:1.3,ease:'power2.out',onComplete:()=>ring.remove()});
     for(let i=0;i<11;i++){
      const p=document.createElement('span');p.className='petal';p.style.background=gsap.utils.random(petalColours);stage.appendChild(p);
      const angle=gsap.utils.random(-Math.PI,0),dist=gsap.utils.random(50,170);
      gsap.set(p,{x,y,rotation:gsap.utils.random(0,360),scale:gsap.utils.random(.55,1.15)});
      gsap.timeline({onComplete:()=>p.remove()})
       .to(p,{x:x+Math.cos(angle)*dist,y:y+Math.sin(angle)*dist*.75,duration:.75,ease:'power3.out'})
       .to(p,{y:`+=${gsap.utils.random(220,380)}`,x:`+=${gsap.utils.random(-70,70)}`,rotation:`+=${gsap.utils.random(-300,300)}`,duration:gsap.utils.random(2.4,3.6),ease:'sine.in'},'>-.15')
       .to(p,{opacity:0,duration:.9},'-=.9');
     }
    });
   });
```

## Customization
- `duration:1.3`
- `ease:'power2.out'`
- `duration:.75`
- `ease:'power3.out'`
- `duration:gsap.utils.random(2.4`
- `ease:'sine.in'`
- `duration:.9`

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
[Use the reproduction skill](../skills/fx-8c1ad80f2b3e/SKILL.md).
