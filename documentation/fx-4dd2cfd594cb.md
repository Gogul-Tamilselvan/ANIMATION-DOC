# Damped magnetic controls

ID: fx-4dd2cfd594cb

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Load / pointer / scroll / dialog state. Target: .footer-brand. Status: target found · motion unverified.

## Description
Delegated pointer listeners pull interactive controls within clamped reach and exponentially return to zero.

Record type: motion / transition. Category: Pointer & physics / Cursor and pointer.

## Original source and attribution
[vara-studio-main/dist/interactions.js:223](../source-references/vara-studio-main/dist/interactions.js) (through line 283). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Delegated pointer listeners pull interactive controls within clamped reach and exponentially return to zero.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-4dd2cfd594cb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-4dd2cfd594cb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initMagnets(){
 if(!fine||calm())return;
 const live=new Map();
 document.addEventListener('pointerover',e=>{
  const el=e.target.closest?.(MAGNET);if(!el||live.get(el)?.on)return;
  const r=el.getBoundingClientRect(),m=live.get(el)||{x:0,y:0,tx:0,ty:0};
  Object.assign(m,{on:true,cx:r.left+r.width/2-m.x,cy:r.top+r.height/2-m.y,reach:Math.min(18,Math.max(6,Math.min(r.width,r.height)*.45)),pull:el.matches('.text-link,.light-link,.footer-explore,.desktop-nav>*')?.2:.35});
  live.set(el,m);
 });
 document.addEventListener('pointerout',e=>{const el=e.target.closest?.(MAGNET);if(!el||el.contains(e.relatedTarget))return;const m=live.get(el);if(m){m.on=false;m.tx=m.ty=0}});
 addEventListener('pointermove',e=>{for(const m of live.values())if(m.on){m.tx=clamp((e.clientX-m.cx)*m.pull,-m.reach,m.reach);m.ty=clamp((e.clientY-m.cy)*m.pull,-m.reach,m.reach)}},{passive:true});
 onFrame((time,dt)=>{for(const [el,m] of live){
  m.x=mix(m.x,m.tx,damp(dt,m.on?100:220));m.y=mix(m.y,m.ty,damp(dt,m.on?100:220));
  if(!m.on&&Math.abs(m.x)<.05&&Math.abs(m.y)<.05){el.style.translate='';live.delete(el);continue}
  el.style.translate=`${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`;
 }});
}
function initTilt(){
 if(!fine||calm())return;
 let current=null;
 const reset=el=>{if(el){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')}};
 addEventListener('pointermove',e=>{
  const el=e.target.closest?.('.archive-card,.product-card .product-image');
  if(el!==current){reset(current);current=el}
  if(!el)return;
  const r=el.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
  el.style.setProperty('--ry',`${(nx*14).toFixed(2)}deg`);el.style.setProperty('--rx',`${(-ny*12).toFixed(2)}deg`);
  el.style.setProperty('--gx',`${((nx+.5)*100).toFixed(1)}%`);el.style.setProperty('--gy',`${((ny+.5)*100).toFixed(1)}%`);
 },{passive:true});
}

/* ── Footer wordmark: letters rise with scroll and lean toward the pointer ── */
function initFooter(){
 const brand=$('.footer-brand');if(!brand||calm())return;
 const node=[...brand.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());if(!node)return;
 brand.setAttribute('aria-label','Vāra Studio. Back to top');
 const word=document.createElement('span');word.className='fb-word';word.setAttribute('aria-hidden','true');
 const letters=[...node.textContent.trim()].map(c=>{const el=document.createElement('span');el.className='fl';el.textContent=c;word.append(el);return {el,lift:0,target:0,lean:0,side:0}});
 node.replaceWith(word);
 if(fine){
  brand.addEventListener('pointermove',e=>{const size=parseFloat(getComputedStyle(word).fontSize);for(const l of letters){const r=l.el.getBoundingClientRect(),cx=r.left+r.width/2,k=clamp(1-Math.abs(e.clientX-cx)/(r.width*1.6));l.target=-k*k*size*.16;l.side=Math.sign(e.clientX-cx)*k}});
  brand.addEventListener('pointerleave',()=>letters.forEach(l=>{l.target=0;l.side=0}));
 }
 onFrame((time,dt)=>{
  if(!geo.footer)return;
  const p=clamp((state.scroll+state.height-geo.footer.top)/geo.footer.h);
  letters.forEach((l,i)=>{
   const rise=segment(p,.05+i*.06,.55+i*.06);l.lift=mix(l.lift,l.target,damp(dt,150));l.lean=mix(l.lean,l.side,damp(dt,150));
   l.el.style.transform=`translateY(${((1-rise)*105).toFixed(2)}%) translateY(${l.lift.toFixed(1)}px) rotate(${(l.lean*-4).toFixed(2)}deg)`;
  });
 });
}

/* ── Marquee ────────────────────────────────────────────────────── */
function initMarquees(){
 geo.marquees=$$('.marquee').map(el=>{
  const m={el,track:el.querySelector('.marquee-track'),unit:0,dir:Number(el.dataset.dir)||1,base:el.classList.contains('marquee-small')?.06:.045,offset:0,slow:1,hover:false,top:0,h:0};
  el.addEventListener('pointerenter',()=>m.hover=true);el.addEventListener('pointerleave',()=>m.hover=false);
  return m;
 });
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
[Use the reproduction skill](../skills/fx-4dd2cfd594cb/SKILL.md).
