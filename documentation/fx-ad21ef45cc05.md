# Canvas celebratory confetti

ID: fx-ad21ef45cc05

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Shared motion frame / scene progress. Target: .campaign-stage. Status: target animation API observed.

## Description
Original canvas confetti system hooks into shared frame clock and scene progress.

Record type: motion / transition. Category: Canvas & particles / Canvas effects.

## Original source and attribution
[vara-studio-main/dist/ornaments.js:132](../source-references/vara-studio-main/dist/ornaments.js) (through line 192). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Canvas 2D, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Original canvas confetti system hooks into shared frame clock and scene progress.

Source conditions: []
Related files: dist/denim-art.js, dist/motion.js

## Reusable implementation
[Context player](../animations/canvas-particles/fx-ad21ef45cc05/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-ad21ef45cc05/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initConfetti(){
 const stage=$('.campaign-stage'),section=$('#bridal');if(!stage||!section)return;
 const canvas=document.createElement('canvas');canvas.className='confetti';canvas.setAttribute('aria-hidden','true');stage.querySelector('.campaign-shade').after(canvas);
 const ctx=canvas.getContext('2d');
 const kinds=[
  [.28,sprite(44,(g,r)=>{heart(g,r*.85);const f=g.createRadialGradient(-r*.3,-r*.35,1,0,0,r);f.addColorStop(0,'#ff8fa6');f.addColorStop(.55,'#e8173f');f.addColorStop(1,'#8c0a25');g.fillStyle=f;g.fill()})],
  [.32,sprite(36,(g,r)=>{g.beginPath();g.arc(0,0,r*.8,0,6.283);g.fillStyle=holo(g,r);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(0,0,r*.16,0,6.283);g.fill();g.globalCompositeOperation='source-over';g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1;g.beginPath();g.arc(0,0,r*.62,3.6,4.9);g.stroke()})],
  [.2,sprite(40,(g,r)=>{g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,d=i%2?r*.3:r;g.lineTo(Math.sin(a)*d,-Math.cos(a)*d)}g.closePath();const f=g.createLinearGradient(-r,-r,r,r);f.addColorStop(0,'#ffffff');f.addColorStop(.45,'#c3cbdb');f.addColorStop(.7,'#f2f5fa');f.addColorStop(1,'#727e98');g.fillStyle=f;g.fill()})],
  [.2,sprite(40,(g,r)=>{g.fillStyle=holo(g,r);g.fillRect(-r*.9,-r*.24,r*1.8,r*.48)})]
 ];
 const pick=()=>{let u=Math.random();for(const [weight,art] of kinds)if((u-=weight)<=0)return art;return kinds[0][1]};
 let W=0,H=0,dpr=1,geo=null,blank=true;
 const spawn=()=>({x:rand(0,W),y:rand(-H*.1,H),z:rand(.45,1.15),art:pick(),size:rand(.32,.55),rot:rand(0,6.28),spin:rand(-1.6,1.6),flip:rand(0,6.28),flipSpeed:rand(1.5,4),sway:rand(18,46),swayF:rand(.6,1.4),phase:rand(0,6.28),fall:rand(38,70),t:0,wind:rand(-8,14)});
 let bits=[];
 watch(()=>{
  dpr=Math.min(devicePixelRatio||1,1.5);W=stage.clientWidth;H=stage.clientHeight;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);blank=false;
  const r=section.getBoundingClientRect();geo={top:r.top+scrollY,h:r.height};
  if(!bits.length)bits=Array.from({length:W<=700?34:70},spawn);
 });
 onFrame((time,dt)=>{
  if(!geo||!W)return;
  const {scroll,height,velocity}=state;
  if(scroll<geo.top-height||scroll>geo.top+geo.h){if(!blank){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);blank=true}return}
  blank=false;
  const s=dt/1000,box=canvas.getBoundingClientRect(),px=pointer.x-box.left,py=pointer.y-box.top;
  const active=Math.round(bits.length*(.45+.55*smooth(clamp((scroll-geo.top)/Math.max(1,geo.h-height)*1.8))));
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
  bits.forEach((p,i)=>{
   if(!state.paused){
    p.t+=s;let vx=Math.cos(p.t*p.swayF+p.phase)*p.sway+p.wind,vy=p.fall*p.z-velocity*240*p.z;
    const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy)||1;if(d<130){const push=(1-d/130)*260;vx+=dx/d*push;vy+=dy/d*push}
    p.x+=vx*s;p.y+=vy*s;p.rot+=p.spin*s;p.flip+=p.flipSpeed*s;
    if(p.y>H+30){p.y=-30;p.x=rand(0,W)}else if(p.y<-60){p.y=H+20;p.x=rand(0,W)}
    if(p.x<-30)p.x=W+30;else if(p.x>W+30)p.x=-30;
   }
   if(i>=active)return;
   const sc=p.size*p.z*dpr,c=Math.cos(p.rot)*sc,sn=Math.sin(p.rot)*sc,fy=Math.cos(p.flip);
   ctx.setTransform(c,sn,-sn*fy,c*fy,p.x*dpr,p.y*dpr);ctx.globalAlpha=.5+.5*Math.min(1,p.z);
   ctx.drawImage(p.art,-p.art.width/2,-p.art.height/2);
  });
  ctx.globalAlpha=1;
 });
}

/* ── Holographic sparkle trail ──────────────────────────────────── */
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
[Use the reproduction skill](../skills/fx-ad21ef45cc05/SKILL.md).
