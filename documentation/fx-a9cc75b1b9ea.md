# Instanced coconut condensation and physical material

ID: fx-a9cc75b1b9ea

## Visual preview
[Open the original live scene](/p/thenga-main/). Trigger: Load / scroll / pointer / click. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
120 seeded sphere droplets use instanced mesh; water physical material opacity.72 clearcoat; visible before split; room environment/hemisphere/directional lighting preserve reflective can.

Record type: motion / transition. Category: 3D & perspective / 3D rendering.

## Original source and attribution
[thenga-main/app/product-scene.tsx:83](../source-references/thenga-main/app/product-scene.tsx) (through line 126). Original project metadata and licensing files are retained in source-references/thenga-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, Three.js, WebGL

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/thenga-main/ on the library server. To reuse the exact scene in another site, copy public/projects/thenga-main, source-references/thenga-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
  "three": "^0.186.1",
  "vaul": "^1.1.2",
  "zod": "^3.25.76"
}
```

## Animation breakdown
1. 120 seeded sphere droplets use instanced mesh; water physical material opacity.72 clearcoat; visible before split; room environment/hemisphere/directional lighting preserve reflective can.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-a9cc75b1b9ea/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-a9cc75b1b9ea/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
   const dropletGeo=new THREE.SphereGeometry(1,6,4),dropMat=new THREE.MeshPhysicalMaterial({color:'#f9ffe6',metalness:.2,roughness:.04,transparent:true,opacity:.52,clearcoat:1});
   const drops=new THREE.InstancedMesh(dropletGeo,dropMat,120);const matrix=new THREE.Matrix4();for(let i=0;i<120;i++){const a=i*2.39996,b=Math.acos(1-2*(i+.5)/120),s=.007+(i%7)*.002;matrix.compose(new THREE.Vector3(Math.sin(b)*Math.cos(a)*1.012,Math.cos(b)*1.135,Math.sin(b)*Math.sin(a)*.95),new THREE.Quaternion(),new THREE.Vector3(s,s*1.5,s));drops.setMatrixAt(i,matrix)}nut.add(drops);
   const can=createCan(products[0],coconut,palm,kathakali);scene.add(can);can.visible=false;
   let targetX=0,targetY=0,mouseX=0,mouseY=0;
   const onMove=(e:PointerEvent)=>{const r=el.getBoundingClientRect();targetX=(e.clientX-r.left-r.width/2)/r.width;targetY=(e.clientY-r.top-r.height/2)/r.height;};
   const onLeave=()=>{targetX=targetY=0};el.addEventListener('pointermove',onMove);el.addEventListener('pointerleave',onLeave);
   const resize=()=>{const w=el.clientWidth,h=el.clientHeight;renderer!.setSize(w,h);camera.aspect=w/h;camera.position.z=w<700?9.3:8;camera.updateProjectionMatrix()};const ro=new ResizeObserver(resize);ro.observe(el);resize();
   let inView=true;const visibility=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;});visibility.observe(el);
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   let lastRender=0,ambientTime=0;
   const render=()=>{
    if(cancelled)return;frame=requestAnimationFrame(render);if(document.hidden||!inView)return;const now=performance.now();if(software&&now-lastRender<42)return;const dt=Math.min(60,now-lastRender);lastRender=now;if(!document.documentElement.classList.contains('motion-paused')&&!reduced)ambientTime+=dt*.001;
    const p=progress.current??0;const time=ambientTime;mouseX+=(targetX-mouseX)*.055;mouseY+=(targetY-mouseY)*.055;
    const opening=smooth(.17,.27,p)*(1-smooth(.45,.53,p));const reveal=smooth(.56,.69,p);const leave=smooth(.66,.77,p);
    nut.visible=p>.07&&p<.79;
    nut.position.set(0,-.18+Math.sin(time*.9)*.027,0);nut.scale.setScalar(1.08*(1-.13*smooth(.15,.3,p)));
    nut.rotation.set(.18-opening*.42+mouseY*.07, p*4.4+mouseX*.12,-.2+opening*.12);
    upper.position.y=opening*1.3+reveal*2.7;lower.position.y=-opening*.12-reveal*2.7;
    upper.rotation.z=-opening*.2-reveal*.55;upper.rotation.x=-opening*.2;
    lower.rotation.x=opening*.55;drops.visible=opening<.07&&reveal<.07;
    nut.position.x=leave*-.15;
    can.visible=p>.575;const canIn=smooth(.575,.69,p);can.scale.setScalar(.15+.85*canIn);
    can.position.y=-.1+(reduced?0:Math.sin(time)*.035);can.rotation.set(.08+mouseY*.1,(p-.7)*Math.PI*7+mouseX*.2,.13*(1-smooth(.76,.99,p)));
    if(p<.7)can.rotation.y=.3;
    renderer!.render(scene,camera);
   };render();setReady(true);
   cleanup=()=>{visibility.disconnect();ro.disconnect();el.removeEventListener('pointermove',onMove);el.removeEventListener('pointerleave',onLeave);disposeScene(scene);env?.dispose();pmrem?.dispose();renderer!.dispose();renderer!.domElement.remove()};
  })();
  return()=>{cancelled=true;cancelAnimationFrame(frame);cleanup()};
 },[progress]);
 return <div className={`three-stage ${ready?'ready':''}`} ref={mount} aria-label="Scroll-controlled 3D coconut opening and rotating drink can" role="img"/>;
}

export function ProductGalleryImages({onReady}:{onReady:(images:string[])=>void}){
 useEffect(()=>{let cancelled=false;(async()=>{
  await document.fonts.ready;const [nut,palm,kathakali]=await Promise.all([loadImage('/assets/coconut.png'),loadImage('/assets/palm.png'),loadImage('/assets/kathakali-palms.png')]);if(cancelled)return;
  let r:THREE.WebGLRenderer|SoftwareRenderer;try{r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});}catch{r=new SoftwareRenderer();}
  r.setSize(650,850);r.setPixelRatio(1);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.35;
  const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(30,650/850,.1,100);cam.position.set(0,.15,6.7);
  const pm=r instanceof SoftwareRenderer?null:new THREE.PMREMGenerator(r);const env=pm?.fromScene(new RoomEnvironment(),.04);if(env)scene.environment=env.texture;scene.add(new THREE.HemisphereLight(0xffffff,0xb8bd8f,2.2));const light=new THREE.DirectionalLight(0xffffff,4);light.position.set(-4,6,6);scene.add(light);
  const images=products.map(p=>{const can=createCan(p,nut,palm,kathakali);can.rotation.set(.12,.0,-.12);scene.add(can);r.render(scene,cam);const image=r.domElement.toDataURL('image/png');scene.remove(can);can.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();(o.material as THREE.MeshStandardMaterial).map?.dispose();(o.material as THREE.Material).dispose()}});return image;});
  if(!cancelled)onReady(images);r.dispose();env?.dispose();pm?.dispose();
 })();return()=>{cancelled=true}},[onReady]);return null;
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
[Use the reproduction skill](../skills/fx-a9cc75b1b9ea/SKILL.md).
