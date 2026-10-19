---
name: fx-b55302051cbb
description: "Recreate Opening Rite — original sequence from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Opening Rite — original sequence

Use the [implementation guide](../../documentation/fx-b55302051cbb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/OpeningRite.tsx) around lines 1–68; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.rite-stage, .rite-diya`.

- Original authored Opening Rite motion and interactions. Inspect the attached complete source, local imports and styles together.
- const FLAMES=24;
- const RING=2*Math.PI*180;
- tl=gsap.timeline({defaults:{ease:'power2.out'},onComplete:()=>{gsap.set(el,{autoAlpha:0});html.classList.remove('rite-active');}});
- tl.to(diya,{opacity:1,y:0,duration:.8*(1-shown)+.01},.15)
- .fromTo('.rite-diya .diya-flame',{scale:0},{scale:1,duration:.75,ease:'back.out(2.6)'},.9)
- .fromTo('.rite-diya .diya-glow',{scale:0,opacity:0},{scale:1,opacity:1,duration:1},.9)
- .fromTo('.rite-light',{opacity:0,scale:.5},{opacity:1,scale:1,duration:1.4},1.05)
- .fromTo('.rite-orbit',{rotation:0},{rotation:360,svgOrigin:'200 200',duration:1.5,ease:'power1.inOut'},1.45)
- .fromTo('.rite-trail',{strokeDashoffset:RING},{strokeDashoffset:0,duration:1.5,ease:'power1.inOut'},1.45)
- .fromTo('.rite-flames i',{scale:0,opacity:0},{scale:1,opacity:1,duration:.35,ease:'back.out(3)',stagger:1.4/FLAMES},1.52)
- .to('.rite-spark',{opacity:0,duration:.3},2.9)
- .to('.rite-diya',{y:()=>stage.offsetHeight*.43,scale:.74,duration:1.1,ease:'power3.inOut'},2.85)
- .fromTo('.rite-durga',{opacity:0,scale:.8,filter:'brightness(2.6) blur(10px)'},{opacity:1,scale:1,filter:'brightness(1) blur(0px)',duration:1.4},3.0)
- .fromTo('.rite-words>*',{opacity:0,y:14},{opacity:1,y:0,duration:.8,stagger:.15},3.55)
- .to(el,{'--hole':'150vmax',duration:1.7,ease:'power2.in'},'open')
- .to('.rite-stage',{scale:1.3,duration:1.7,ease:'power2.in'},'open')
- .to('.rite-words,.rite-skip',{opacity:0,duration:.5},'open');

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b55302051cbb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Missing generated Durga portrait: /assets/generated/durga-face.webp; Four original font files and /assets/generated/durga-face.webp are missing; absent portrait prevents the original Durga portrait materialization from being reproduced. Pure ring/diya/aperture parts still have their original implementation.
