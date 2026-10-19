# Campaign split typography and photographic zoom

ID: fx-66df7d78abe1

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Scroll / drag / pointer / load. Target: .motion-control. Status: target found · motion unverified.

## Description
Image scales1.04→1.17 and translates y-3%; oversized words split diagonally and shrink during.15–.72; message reveals.52–.86.

Record type: motion / transition. Category: Scroll & storytelling / Interactive storytelling.

## Original source and attribution
[vara-studio-main/dist/motion.js:114](../source-references/vara-studio-main/dist/motion.js) (through line 155). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, matrix3d

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Image scales1.04→1.17 and translates y-3%; oversized words split diagonally and shrink during.15–.72; message reveals.52–.86.

Source conditions: []
Related files: dist/ribbon-geometry.js, dist/styles.css

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-66df7d78abe1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-66df7d78abe1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  const cp=progress('campaign'),split=segment(cp,.15,.72),message=segment(cp,.52,.86);
  campaignPhoto.style.transform=`scale(${mix(1.04,1.17,cp)}) translateY(${-cp*3}%)`;
  campaignOne.style.transform=`translate(${-width*.27*split}px,${-height*.32*split}px) scale(${mix(1,mobile?.65:.5,split)})`;
  campaignTwo.style.transform=`translate(${width*.28*split}px,${height*.33*split}px) scale(${mix(1,mobile?.85:.7,split)})`;
  campaignMessage.style.opacity=String(message);campaignMessage.style.transform=`translate(-50%,${mix(-38,-50,message)}%)`;
  campaignMessage.style.pointerEvents=message>.8?'auto':'none';campaignMessage.classList.toggle('in',message>.3);
  campaignMessage.inert=message<=.8;
  const ap=progress('archive');
  archiveCards.forEach((el,i)=>{
   const p=archivePositions[i],x=mobile?Math.min(p.x,72):p.x;
   el.style.left=`${x}%`;el.style.top=`${p.y}%`;
   el.style.transform=`translateY(${-ap*height*(mobile?1.03:1.1)*(i%2?.9:1.08)}px) scale(${mobile?1:p.s}) rotate(${(i%2?1:-1)*(2+ap*2)}deg) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))`;
  });
  crosshair.style.transform=`translate(-50%,-50%) rotate(${reduced?0:ap*270}deg)`;
  archiveHeading.style.opacity=String(1-segment(ap,.06,.3));archiveHeading.style.transform=`translateY(${-ap*100}px)`;
  parallax.forEach(({el,top,h,speed})=>{
   const d=scroll+height/2-top-h/2;
   if(Math.abs(d)<height+h)el.style.transform=`translate3d(0,${reduced?0:clamp(d*speed,-110,110)}px,0)`;
  });
  craftPhoto.style.transform=`translateY(${reduced?0:clamp((scroll-craftTop)/(craftHeight+height),-1,1)*100}px)`;
  let tone=tones[tones.length-1].colour;
  for(let i=0;i<tones.length-1;i++){if(scroll<=tones[i+1].top+height*.25){const t=segment(scroll,tones[i+1].top-height*.5,tones[i+1].top+height*.25);tone=tones[i].colour.map((v,j)=>mix(v,tones[i+1].colour[j],t));break;}}
  document.body.style.setProperty('--page',`rgb(${tone.map(Math.round).join(',')})`);
  header.classList.toggle('scrolled',scroll>height*.12);progressBar.style.transform=`scaleX(${clamp(scroll/pageHeight)})`;
  Object.assign(state,{scroll,velocity,width,height,heroProgress:hp,dragging,paused,reduced,modal:isModal});
  for(const fn of frameHooks){try{fn(time,dt)}catch(error){frameHooks.delete(fn);console.error(error)}}
  requestAnimationFrame(frame);
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.reveal,.split-heading').forEach(el=>observer.observe(el));
 ribbon.addEventListener('pointerdown',e=>{if(progress('hero')>.12)return;dragging=true;dragStart=e.clientX;previousDrag=e.clientX;dragDistance=0;phaseStart=phase;ribbon.classList.add('dragging');});
 addEventListener('pointermove',e=>{pointerBend=(e.clientY/height-.5)*2;pointerX=(e.clientX/width-.5)*2;if(!dragging)return;dragVelocity=e.clientX-previousDrag;previousDrag=e.clientX;dragDistance=Math.abs(e.clientX-dragStart);phase=phaseStart+(e.clientX-dragStart)/(width/(width<=700?4.25:7.4));},{passive:true});
 addEventListener('pointerup',()=>{dragging=false;ribbon.classList.remove('dragging')});
 addEventListener('pointercancel',()=>{dragging=false;dragDistance=0;ribbon.classList.remove('dragging')});
 ribbon.addEventListener('click',e=>{if(dragDistance>7){e.stopPropagation();e.preventDefault();dragDistance=0;}},true);
 ribbon.addEventListener('pointerenter',()=>hovering=true);ribbon.addEventListener('pointerleave',()=>hovering=false);
 ribbon.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){phase+=e.key==='ArrowLeft'?1:-1;e.preventDefault()}});
 const pause=$('.motion-control');
 function pauseUI(){document.body.classList.toggle('motion-paused',paused);pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play ambient motion':'Pause ambient motion');pause.title=paused?'Play ambient motion':'Pause ambient motion';}
 pause.addEventListener('click',()=>{paused=!paused;pauseUI()});
 motionPreference.addEventListener('change',e=>{reduced=e.matches;paused=reduced;pauseUI()});pauseUI();requestAnimationFrame(frame);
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
[Use the reproduction skill](../skills/fx-66df7d78abe1/SKILL.md).
