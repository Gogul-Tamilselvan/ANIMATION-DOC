# Foreground reeds layered parallax

ID: fx-ef9142efcb83

## Visual preview
[Open the original live scene](/p/VISITE-main/). Trigger: Load / scroll / pointer. Target: .bird-flock. Status: computed state change observed.

## Description
Foreground y65→-32 over scene passage with scrub1.

Record type: motion / transition. Category: Parallax and depth / Parallax and depth.

## Original source and attribution
[VISITE-main/components/nature/useNatureMotion.ts:26](../source-references/VISITE-main/components/nature/useNatureMotion.ts) (through line 45). Original project metadata and licensing files are retained in source-references/VISITE-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/VISITE-main/ on the library server. To reuse the exact scene in another site, copy public/projects/VISITE-main, source-references/VISITE-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@base-ui/react": "^1.7.0",
  "@hookform/resolvers": "^5.7.1",
  "@shadcn/react": "^0.3.0",
  "class-variance-authority": "0.7.1",
  "clsx": "2.1.1",
  "cmdk": "^1.1.1",
  "date-fns": "^4.4.0",
  "drizzle-orm": "0.45.2",
  "embla-carousel-react": "^8.6.0",
  "gsap": "^3.15.0",
  "input-otp": "^1.4.2",
  "lenis": "^1.3.26",
  "lucide-react": "^1.31.0",
  "next": "16.3.4",
  "next-themes": "^0.4.6",
  "radix-ui": "^1.6.7",
  "react": "19.2.6",
  "react-day-picker": "^10.0.1",
  "react-dom": "19.2.6",
  "react-hook-form": "^7.85.0",
  "react-resizable-panels": "^4.12.2",
  "recharts": "^3.8.0",
  "sonner": "^2.0.8",
  "tailwind-merge": "3.6.0",
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. Foreground y65→-32 over scene passage with scrub1.

Source conditions: []
Related files: app/globals.css, components/nature/Atmosphere.tsx

## Reusable implementation
[Context player](../animations/parallax-and-depth/fx-ef9142efcb83/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/parallax-and-depth/fx-ef9142efcb83/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    if(foreground)gsap.fromTo(foreground,{y:65},{y:-32,ease:'none',scrollTrigger:{trigger:scene,start:'top bottom',end:'bottom top',scrub:1}});
    const flock=scene.querySelector('.bird-flock');
    if(flock)gsap.fromTo(flock,{xPercent:-40,y:40},{xPercent:50,y:-60,ease:'none',scrollTrigger:{trigger:scene,start:'top bottom',end:'bottom top',scrub:1.6}});
   });
   gsap.utils.toArray<HTMLElement>('.reveal').forEach(item=>{gsap.fromTo(item,{opacity:0,y:42},{opacity:1,y:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:item,start:'top 91%',once:true}});});
   gsap.fromTo('.manifesto-line',{opacity:0.22},{opacity:1,stagger:0.2,ease:'none',scrollTrigger:{trigger:'.manifesto',start:'top 68%',end:'bottom 68%',scrub:1}});
   gsap.to('.reading-progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom bottom',scrub:0.3}});
   const fine=window.matchMedia('(pointer: fine)').matches;
   const hero=el.querySelector<HTMLElement>('.hero');
   const light=el.querySelector<HTMLElement>('.hero-glow');
   const move=(e:MouseEvent)=>{if(light&&hero)gsap.to(light,{x:(e.clientX/window.innerWidth-0.5)*35,y:(e.clientY/window.innerHeight-0.5)*25,duration:1.6,overwrite:'auto'});};
   if(fine)hero?.addEventListener('mousemove',move,{passive:true});
   const refresh=()=>ScrollTrigger.refresh();
   el.querySelectorAll('img').forEach(img=>img.addEventListener('load',refresh));
   const initialRefresh=window.setTimeout(refresh,300);
   return ()=>{clearTimeout(initialRefresh);el.querySelectorAll('img').forEach(img=>img.removeEventListener('load',refresh));hero?.removeEventListener('mousemove',move);gsap.ticker.remove(tick);lenis.destroy();};
  },el);
  return ()=>{observers.disconnect();mm.revert();};
 },[root,onChapter]);
}
```

## Customization
- `ease:'none'`
- `scrub:1`
- `ease:'none'`
- `scrub:1.6`
- `duration:1.1`
- `ease:'power3.out'`
- `stagger:0.2`
- `ease:'none'`
- `scrub:1`
- `ease:'none'`
- `scrub:0.3`
- `duration:1.6`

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
[Use the reproduction skill](../skills/fx-ef9142efcb83/SKILL.md).
