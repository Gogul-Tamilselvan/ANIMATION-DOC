# Shop bottom-up curtain dialog

ID: fx-0d9fe800fc2c

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Load / pointer / scroll / dialog state. Target: .shop-products. Status: target found · motion unverified.

## Description
Shop opens clip inset100% top→0 over950ms and closes toward bottom over750ms with curtain ease; coordinated backdrop.

Record type: motion / transition. Category: Navigation & overlays / Navigation.

## Original source and attribution
[vara-studio-main/dist/interactions.js:343](../source-references/vara-studio-main/dist/interactions.js) (through line 403). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Shop opens clip inset100% top→0 over950ms and closes toward bottom over750ms with curtain ease; coordinated backdrop.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-0d9fe800fc2c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-0d9fe800fc2c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
const MOTION={
 shop:{in:[{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)'}],out:[{clipPath:'inset(0 0 0% 0)'},{clipPath:'inset(0 0 100% 0)'}],time:[950,750],easing:[CURTAIN,CURTAIN]},
 menu:{in:[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],out:[{clipPath:'inset(0 0 0% 0)'},{clipPath:'inset(0 0 100% 0)'}],time:[900,700],easing:[CURTAIN,CURTAIN]},
 bag:{in:[{transform:'translateX(100%)'},{transform:'none'}],out:[{transform:'none'},{transform:'translateX(100%)'}],time:[850,550],easing:[EASE,'cubic-bezier(.6,0,.8,.3)']},
 info:{in:[{opacity:0,transform:'translateY(28px) scale(.97)'},{opacity:1,transform:'none'}],out:[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14px) scale(.98)'}],time:[750,350],easing:[EASE,'ease-in']},
 product:{out:[{opacity:1},{opacity:0}],time:[0,450],easing:[EASE,'ease-out']}
};
const kind=dialog=>dialog.id.replace('-dialog','');
const fadeBackdrop=(dialog,show,duration)=>{try{return dialog.animate({opacity:show?[0,1]:[1,0]},{duration,easing:'ease',fill:show?'none':'forwards',pseudoElement:'::backdrop'})}catch{return null}};
const rise=(els,delay=0,step=55,from='translateY(28px)')=>els.forEach((el,i)=>el.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration:900,delay:delay+i*step,easing:EASE,fill:'backwards'}));
const ENTRANCES={
 shop:dialog=>{rise($$(':scope>.dialog-top,:scope>.shop-title>.eyebrow,:scope>.shop-toolbar,:scope>.category-tabs,:scope>.subcategories,:scope>.shop-status',dialog),420,60);revealText($('#shop-title'),.5);revealCards(dialog.querySelector('.shop-products'),650);requestAnimationFrame(()=>placeIndicator(dialog.querySelector('.category-tabs'),false))},
 menu:dialog=>{rise($$(':scope>.dialog-top,:scope>.eyebrow',dialog),500,80);$$('.menu-links .ml',dialog).forEach((el,i)=>el.animate([{transform:'translateY(115%)'},{transform:'none'}],{duration:1100,delay:330+i*70,easing:EASE,fill:'backwards'}))},
 bag:dialog=>rise($$('#bag-content>*:not(.bag-empty),.bag-empty>*',dialog),300,60,'translateX(50px)'),
 info:dialog=>rise($$('#info-content>*',dialog),180,60)
};
export function dialogIn(dialog){
 const pending=closing.get(dialog);if(pending){closing.delete(dialog);pending.forEach(a=>a?.cancel())}
 if(calm())return;
 const m=MOTION[kind(dialog)];
 if(m?.in){dialog.animate(m.in,{duration:m.time[0],easing:m.easing[0]});fadeBackdrop(dialog,true,m.time[0]*.8)}
 ENTRANCES[kind(dialog)]?.(dialog);
}
export function dialogOut(dialog,done,instant=false){
 const pending=closing.get(dialog),m=MOTION[kind(dialog)];
 if(instant||calm()||!m?.out){if(pending){closing.delete(dialog);pending.forEach(a=>a?.cancel())}done();return}
 if(pending)return;
 const anims=[dialog.animate(m.out,{duration:m.time[1],easing:m.easing[1],fill:'forwards'}),fadeBackdrop(dialog,false,m.time[1])];
 closing.set(dialog,anims);
 anims[0].finished.then(()=>{if(closing.get(dialog)!==anims)return;closing.delete(dialog);done();anims.forEach(a=>a?.cancel())}).catch(()=>{});
}
export function revealCards(container,delay=0){
 if(!container||calm())return;
 [...container.children].forEach((card,i)=>{
  const t=delay+Math.min(i,8)*70,frame=card.querySelector('.product-image');
  card.animate([{opacity:0,transform:'translateY(60px)'},{opacity:1,transform:'none'}],{duration:1000,delay:t,easing:EASE,fill:'backwards'});
  frame?.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)'}],{duration:1200,delay:t+60,easing:CURTAIN,fill:'backwards'});
  frame?.querySelector('img')?.animate([{scale:'1.3'},{scale:'1'}],{duration:1600,delay:t+60,easing:EASE,fill:'backwards'});
 });
}
let lastBar=null;
export function placeIndicator(tabs,animate=true){
 if(!tabs)return;
 const active=tabs.querySelector('.active');let bar=tabs.querySelector('.tab-bar');
 if(!bar){bar=document.createElement('span');bar.className='tab-bar';bar.setAttribute('aria-hidden','true');tabs.append(bar)}
 if(!active||!active.offsetWidth){bar.style.opacity='0';return}
 const next={x:active.offsetLeft,w:active.offsetWidth};
 if(lastBar&&animate&&!calm()){bar.style.transition='none';bar.style.transform=`translateX(${lastBar.x}px) scaleX(${lastBar.w})`;void bar.offsetWidth;bar.style.transition=''}
 bar.style.opacity='1';bar.style.transform=`translateX(${next.x}px) scaleX(${next.w})`;lastBar=next;
}
export function pop(el){if(!el||calm())return;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');el.addEventListener('animationend',()=>el.classList.remove('pop'),{once:true})}
export function bump(el){if(!el||calm())return;el.animate([{transform:'scale(1)'},{transform:'scale(1.22)',offset:.35},{transform:'scale(1)'}],{duration:600,easing:EASE})}

export function initInteractions(){
 runLoader();
 addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;pointer.nx=(e.clientX/innerWidth-.5)*2;pointer.ny=(e.clientY/innerHeight-.5)*2},{passive:true});
 for(const link of $$('.menu-links>*')){const mask=document.createElement('span');mask.className='ml';mask.append(...link.childNodes);link.append(mask)}
 initMarquees();
 if(!calm()){setupReveals();$$('.desktop-nav>*,.pill,.section-line>button,.archive-footer>button,.footer-bottom button').forEach(roll)}
 initSmoothScroll();initFooter();
 cursor=initCursor();initMagnets();initTilt();
```

## Customization
- `delay=0`
- `duration:900`
- `delay:delay+i*step`
- `duration:1100`
- `delay:330+i*70`
- `duration:m.time[0]`
- `duration:m.time[1]`
- `delay=0){`
- `duration:1000`
- `delay:t`
- `duration:1200`
- `delay:t+60`
- `duration:1600`
- `delay:t+60`
- `duration:600`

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
[Use the reproduction skill](../skills/fx-0d9fe800fc2c/SKILL.md).
