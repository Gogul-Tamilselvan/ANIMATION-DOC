---
name: fx-406ca79e5ce2
description: "Recreate page · Home from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# page · Home

Use the [implementation guide](../../documentation/fx-406ca79e5ce2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/page.tsx) around lines 25–165; the excerpt alone may depend on its surrounding state.

Trigger: Pointer hover. Target: `img`.

- const [transitioning, setTransitioning] = useState(false);
- const dragging = useRef<{start: number; offset: number; moved: boolean} | null>(null);
- if(transitioning) return;
- },[transitioning,selected,reduced]);
- if(automatic&&!dragging.current&&!transitioning&&elapsed>2400&&now>idleUntil.current)target.current+=dt*.000085*(hover.current?.25:1);
- const x=offset*width*(mobile?.62:.29),y=Math.min(distance,2.8)*(mobile?35:47)+Math.sin(offset*1.2)*22,scale=Math.max(.54,1-distance*.17);
- el.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,0) rotate(${offset*13}deg) scale(${scale})`;
- el.style.zIndex=String(10-Math.round(distance));el.style.opacity=String(Math.max(0,Math.min(1,3-distance)));
- backdrop.current?.setAttribute("transform",`translate(${Math.sin(phase)*14} ${(Math.cos(phase)-1)*8}) rotate(${Math.sin(phase*.9)*7} 500 500)`);
- },[selected,automatic,reduced,transitioning]);
- const onWheel=(e:WheelEvent) => {e.preventDefault();if(transitioning)return;idleUntil.current=performance.now()+4000;target.current+=Math.max(-100,Math.min(100,e.deltaY+e.deltaX))*.0035;};
- },[selected,transitioning]);
- // After a silent jump back to the middle copy, re-enable the slide transition.
- <svg className="clip-definitions" width="0" height="0" aria-hidden="true"><defs>
- <clipPath id="cut-mango-avakaya" clipPathUnits="objectBoundingBox"><path d="M.304 .061 Q.48 .030 .68 .050 Q.687 .054 .687 .068 L.687 .174 Q.68 .183 .672 .190 L.667 .204 L.667 .23 Q.691 .240 .699 .251 Q.708 .263 .707 .30 L.714 .83 Q.713 .898 .689 .930 Q.676 .950 .590 .952 Q.48 .960 .368 .952 Q.323 .947 .308 .930 Q.289 .903 .288 .830 L.282 .300 Q.280 .269 .295 .250 L.321 .230 L.323 .208 Q.322 .195 .308 .186 L.299 .178 
- <clipPath id="cut-tomato" clipPathUnits="objectBoundingBox"><path d="M.306 .060 Q.49 .028 .683 .050 Q.69 .054 .69 .068 L.69 .174 Q.687 .184 .678 .190 L.671 .205 L.673 .230 Q.696 .240 .706 .250 Q.714 .264 .713 .300 L.719 .830 Q.719 .896 .697 .930 Q.683 .948 .634 .952 Q.50 .965 .390 .958 Q.332 .950 .309 .930 Q.292 .904 .290 .830 L.284 .300 Q.282 .269 .297 .250 L.324 .230 L.326 .206 Q.325 .193 .312 .187 L.302 .179 L.304
- <clipPath id="cut-red-chilli" clipPathUnits="objectBoundingBox"><path d="M.311 .060 Q.50 .028 .691 .050 Q.699 .054 .7 .068 L.698 .174 Q.692 .184 .685 .190 L.678 .205 L.682 .230 Q.704 .240 .715 .250 Q.721 .264 .720 .300 L.727 .830 Q.727 .897 .706 .930 Q.690 .948 .648 .952 Q.50 .965 .386 .958 Q.34 .950 .315 .930 Q.296 .904 .296 .830 L.290 .300 Q.287 .268 .298 .250 L.328 .230 L.330 .206 Q.33 .193 .32 .187 L.309 .179 L.3
- <clipPath id="cut-gongura" clipPathUnits="objectBoundingBox"><path d="M.288 .054 Q.49 .018 .674 .040 Q.681 .044 .682 .060 L.680 .165 L.662 .181 L.654 .208 Q.660 .230 .687 .239 Q.702 .253 .700 .300 L.708 .842 Q.710 .905 .690 .933 Q.668 .953 .497 .958 Q.309 .953 .295 .932 Q.278 .910 .273 .852 L.268 .290 Q.266 .250 .280 .238 L.308 .219 L.310 .191 L.296 .179 L.286 .168Z"/></clipPath>
- {!selected&&<section ref={stage} className={`carousel-stage ${transitioning?"is-leaving":""}`} aria-label="Explore Priya flavours" tabIndex={0}
- onPointerDown={e => {if(transitioning)return;dragging.current={start:e.clientX,offset:target.current,moved:false};idleUntil.current=performance.now()+4000;}}
- <section className="editorial-gallery" aria-label="Priya food and ingredients"><div className="gallery-track" onTransitionEnd={e => {if(e.target!==e.currentTarget)return;if(gallery>=2*slides||gallery<slides){setGalleryJump(true);setGallery(slides+galleryIndex);}}} style={{transition:galleryJump?"none":undefined,transform:`translateX(calc(-${gallery} * (var(--gallery-width) + var(--gallery-gap)) + (100vw - var(--galle

Keep the original WebGL / Three.js / requestAnimationFrame / SVG / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-406ca79e5ce2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
