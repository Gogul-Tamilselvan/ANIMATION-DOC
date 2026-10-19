# Twisted zari and crimson pointer thread

ID: fx-a6a0def2b7d7

## Visual preview
[Open the original live scene](/p/durga-main/). Trigger: Pointer interaction; see the original event handlers. Target: [data-thread]. Status: target found · motion unverified.

## Description
Canvas stores pointer samples for1100ms; gold and crimson strokes fade by age, crimson wobbles sin(time/90)*3, and2.4px bright point leads the trail.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[durga-main/components/Interactive.tsx:83](../source-references/durga-main/components/Interactive.tsx) (through line 106). Original project metadata and licensing files are retained in source-references/durga-main. No new license is granted for source, brands, fonts or media.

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
1. Canvas stores pointer samples for1100ms; gold and crimson strokes fade by age, crimson wobbles sin(time/90)*3, and2.4px bright point leads the trail.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-a6a0def2b7d7/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-a6a0def2b7d7/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   // A gold zari thread, twisted with a crimson one, trails the pointer through the craft chapter.
   const loom=document.querySelector<HTMLCanvasElement>('[data-thread]');
   const pen=loom?.getContext('2d');
   if(loom&&pen){
    const host=loom.parentElement!,dpr=Math.min(devicePixelRatio,2),life=1100;
    let w=0,h=0,dirty=false;
    const size=()=>{w=host.offsetWidth;h=host.offsetHeight;loom.width=w*dpr;loom.height=h*dpr;pen.setTransform(dpr,0,0,dpr,0,0);};
    size();const ro=new ResizeObserver(size);ro.observe(host);off.push(()=>ro.disconnect());
    const pts:{x:number,y:number,t:number}[]=[];
    on(host,'pointermove',e=>{const b=host.getBoundingClientRect();pts.push({x:e.clientX-b.left,y:e.clientY-b.top,t:performance.now()});});
    const weave=()=>{
     const now=performance.now();
     while(pts.length&&now-pts[0].t>life)pts.shift();
     if(pts.length<2){if(dirty){pen.clearRect(0,0,w,h);dirty=false;}return;}
     pen.clearRect(0,0,w,h);dirty=true;pen.lineCap='round';
     for(let i=1;i<pts.length;i++){
      const a=pts[i-1],c=pts[i],k=1-(now-c.t)/life,wob=Math.sin(c.t/90)*3;
      pen.strokeStyle=`rgba(122,24,34,${k*.5})`;pen.lineWidth=.5+k;pen.beginPath();pen.moveTo(a.x+wob,a.y-wob);pen.lineTo(c.x+wob,c.y-wob);pen.stroke();
      pen.strokeStyle=`rgba(190,146,66,${k*.9})`;pen.lineWidth=.6+k*1.6;pen.beginPath();pen.moveTo(a.x,a.y);pen.lineTo(c.x,c.y);pen.stroke();
     }
     const head=pts[pts.length-1];pen.fillStyle='rgba(255,226,150,.95)';pen.beginPath();pen.arc(head.x,head.y,2.4,0,Math.PI*2);pen.fill();
    };
    gsap.ticker.add(weave);off.push(()=>gsap.ticker.remove(weave));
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

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-a6a0def2b7d7/SKILL.md).
