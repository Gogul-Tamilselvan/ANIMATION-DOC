# Procedural denim cloth drape

ID: fx-5a2cc80ac27c

## Visual preview
[Open the original live scene](/p/vara-studio-main/). Trigger: Shared motion frame / scene progress. Target: .world-intro. Status: target animation API observed.

## Description
Canvas strip/pleat renderer samples generated denim twill, layered folds/light and frayed edges; scroll and clock modulate cloth geometry.

Record type: visual behavior. Category: Canvas & particles / Canvas effects.

## Original source and attribution
[vara-studio-main/dist/ornaments.js:21](../source-references/vara-studio-main/dist/ornaments.js) (through line 81). Original project metadata and licensing files are retained in source-references/vara-studio-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
Canvas 2D, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/vara-studio-main/ on the library server. To reuse the exact scene in another site, copy public/projects/vara-studio-main, source-references/vara-studio-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Canvas strip/pleat renderer samples generated denim twill, layered folds/light and frayed edges; scroll and clock modulate cloth geometry.

Source conditions: []
Related files: dist/denim-art.js, dist/motion.js

## Reusable implementation
[Context player](../animations/canvas-particles/fx-5a2cc80ac27c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-5a2cc80ac27c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initDrape(){
 const world=$('.world-intro'),archive=$('#collections');if(!world||!archive)return;
 const canvas=document.createElement('canvas');canvas.className='drape';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
 const ctx=canvas.getContext('2d'),body=document.body,root=document.documentElement;
 let art=weaveDenim(),twill=ctx.createPattern(art.body.canvas,'repeat');
 // The leather patch is lettered in the display face; redraw once it has loaded.
 document.fonts?.ready.then(()=>{art=weaveDenim();twill=ctx.createPattern(art.body.canvas,'repeat')});
 let W=0,H=0,dpr=1,size=1,span=null,blank=true,clock=0,lean={x:-999,y:-999},threads=[];
 watch(()=>{
  dpr=Math.min(devicePixelRatio||1,1.5);W=root.clientWidth;H=root.clientHeight;canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);blank=false;
  size=W<=700?.66:W<1100?.84:1;
  const y=scrollY,w=world.getBoundingClientRect(),a=archive.getBoundingClientRect();
  span={start:w.top+y-H*.35,enter:w.top+y+H*.15,leave:a.top+y+a.height-H*1.5,end:a.top+y+a.height-H*.8};
  const gap=7*size,count=Math.ceil(W/gap)+2;
  if(threads.length!==count)threads=Array.from({length:count},(_,i)=>({x:i*gap-gap*.5+Math.random()*gap*.6,angle:0,spin:0,kind:Math.floor(Math.random()*4),length:.7+Math.random()*.5}));
 });
 // Text turns ivory only while the denim is actually behind it; the cursor turns copper over it.
 const readers=['#header','.world-intro .section-line','.split-heading','.world-intro-bottom','.archive-heading','.archive-footer','.crosshair'].map(s=>$(s)).filter(Boolean);
 let toned=false;
 function setTone(top,bottom,amp,cover){
  const live=bottom>top&&top<H&&bottom>0;
  if(!live&&!toned)return;
  toned=live;
  for(const el of readers){const r=el.getBoundingClientRect(),y=r.top+r.height/2;el.classList.toggle('on-drape',live&&y>top+amp*.6&&y<bottom-amp*.6)}
  body.classList.toggle('draped',live&&pointer.y>top&&pointer.y<bottom);
  if(cover>.8)world.classList.add('in');else if(cover<.15)world.classList.remove('in');
 }
 const wave=(x,t,seed)=>.62*Math.sin(x*.0062+t*1.15+seed)+.38*Math.sin(x*.0147-t*.83+seed*1.7)+.16*Math.sin(x*.031+t*2.1+seed*.6);
 // The cloth leans toward a nearby cursor, as if drawn by the hand.
 const reach=(x,base)=>{const near=clamp(1-Math.abs(lean.y-base)/240);if(!near)return 0;return clamp((lean.y-base)*.35,-26,26)*near*Math.exp(-((x-lean.x)**2)/(2*120*120))};
 function strip(piece,edge,lift){
  const P=piece.period*size,h=piece.height*size,step=8,scale=RES/size;
  for(let x=-step;x<W+step;x+=step){
   const y0=edge(x),y1=edge(x+step),src=((x%P)+P)%P;
   ctx.setTransform(dpr,dpr*(y1-y0)/step,0,dpr,dpr*x,dpr*(y0-lift*h));
   ctx.drawImage(piece.canvas,src*scale,0,step*scale,piece.height*RES,0,0,step+.6,h);
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 function pleats(t,seed,amp){
  const g=ctx.createLinearGradient(0,0,W,0),N=36;
  for(let i=0;i<=N;i++){
   const x=i/N*W,slope=(wave(x+2,t,seed)-wave(x-2,t,seed))/4*amp,s=clamp(slope*2.6,-1,1);
   g.addColorStop(i/N,s<0?`rgba(4,10,26,${(-s*.32).toFixed(3)})`:`rgba(190,212,250,${(s*.12).toFixed(3)})`);
  }
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 }
 function light(t,scroll){
  ctx.save();ctx.globalCompositeOperation='soft-light';
  const p=((scroll*.0003+t*.025)%1+1)%1,shot=ctx.createLinearGradient(0,H*(p*.5-.3),W,H*(1.3-p*.5));
  shot.addColorStop(0,'rgba(150,190,255,.42)');shot.addColorStop(.48,'rgba(20,40,90,0)');shot.addColorStop(1,'rgba(70,40,150,.4)');
  ctx.fillStyle=shot;ctx.fillRect(0,0,W,H);
  ctx.globalCompositeOperation='screen';
  const diag=Math.hypot(W,H),run=diag*1.25,phase=((scroll*.22+t*16)%run+run)%run;
  ctx.translate(W/2,H/2);ctx.rotate(-.62);
  for(let i=0;i<2;i++){
   const c=((i/2)*run+phase)%run-diag*.62,g=ctx.createLinearGradient(c-diag*.14,0,c+diag*.14,0);
   g.addColorStop(0,'rgba(170,200,250,0)');g.addColorStop(.5,'rgba(185,210,250,.1)');g.addColorStop(1,'rgba(170,200,250,0)');
   ctx.fillStyle=g;ctx.fillRect(c-diag*.14,-diag,diag*.28,diag*2);
  }
  ctx.restore();
```

## Customization
- `count=Math.ceil(W/gap)+2`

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
[Use the reproduction skill](../skills/fx-5a2cc80ac27c/SKILL.md).
