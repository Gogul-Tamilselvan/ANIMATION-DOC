# Viewport section reveal observer

ID: fx-cdc6ccd27461

## Visual preview
[Open the original live scene](/p/varasaree-main/). Trigger: Scroll / drag / pointer / load. Target: .motion-control. Status: target found · motion unverified.

## Description
One-time visible state at threshold.15 drives authored reveal transitions.

Record type: motion / transition. Category: Scroll & storytelling / Scroll reveals.

## Original source and attribution
[varasaree-main/dist/motion.js:124](../source-references/varasaree-main/dist/motion.js) (through line 137). Original project metadata and licensing files are retained in source-references/varasaree-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, CSS, matrix3d

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/varasaree-main/ on the library server. To reuse the exact scene in another site, copy public/projects/varasaree-main, source-references/varasaree-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. One-time visible state at threshold.15 drives authored reveal transitions.

Source conditions: []
Related files: dist/ribbon-geometry.js, dist/styles.css

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-cdc6ccd27461/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-cdc6ccd27461/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.reveal,.split-heading').forEach(el=>observer.observe(el));
 ribbon.addEventListener('pointerdown',e=>{if(progress('hero')>.12)return;dragging=true;dragStart=e.clientX;previousDrag=e.clientX;dragDistance=0;phaseStart=phase;ribbon.classList.add('dragging');});
 addEventListener('pointermove',e=>{pointerBend=(e.clientY/height-.5)*2;if(!dragging)return;dragVelocity=e.clientX-previousDrag;previousDrag=e.clientX;dragDistance=Math.abs(e.clientX-dragStart);phase=phaseStart+(e.clientX-dragStart)/(width/(width<=700?4.25:7.4));},{passive:true});
 addEventListener('pointerup',()=>{dragging=false;ribbon.classList.remove('dragging')});
 addEventListener('pointercancel',()=>{dragging=false;dragDistance=0;ribbon.classList.remove('dragging')});
 ribbon.addEventListener('click',e=>{if(dragDistance>7){e.stopPropagation();e.preventDefault();dragDistance=0;}},true);
 ribbon.addEventListener('pointerenter',()=>hovering=true);ribbon.addEventListener('pointerleave',()=>hovering=false);
 ribbon.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){phase+=e.key==='ArrowLeft'?1:-1;e.preventDefault()}});
 const pause=$('.motion-control');
 function pauseUI(){pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play ambient motion':'Pause ambient motion');pause.title=paused?'Play ambient motion':'Pause ambient motion';}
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
[Use the reproduction skill](../skills/fx-cdc6ccd27461/SKILL.md).
