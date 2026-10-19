---
name: fx-4c6867549e7f
description: "Recreate Rising chapter figures with side words and depth wipes from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Rising chapter figures with side words and depth wipes

Use the [implementation guide](../../documentation/fx-4c6867549e7f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Motion.tsx) around lines 48–65; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `[data-rise-chapter]`.

- Chapter figures rise125% stagger.13; panels rise95%; left/right words enter65% and echo95%; slide wipe enters from right while depth variant scales.18→1 and circle radius50%→0.
- const tl=gsap.timeline({scrollTrigger:{trigger:chapter,start:chapter.dataset.riseStart||'top 82%',end:chapter.dataset.riseEnd||'top 8%',scrub:.75,invalidateOnRefresh:true}});
- if(wipe?.dataset.wipe==='depth')tl.fromTo(wipe,{x:0,xPercent:0,scale:.18,opacity:0,borderRadius:'50%'},{scale:1,opacity:1,borderRadius:'0%',duration:1.25,ease:'power2.out'},0);
- else if(wipe)tl.fromTo(wipe,{xPercent:100},{xPercent:0,duration:.9,ease:'power2.inOut'},0);
- if(figures.length)tl.fromTo(figures,{yPercent:125},{yPercent:0,duration:1.5,stagger:.13,ease:'power2.out'},side?.2:0);
- if(panels.length)tl.fromTo(panels,{yPercent:95},{yPercent:0,duration:1.5,ease:'power2.out'},0);
- if(words.length&&side)tl.fromTo(words,{xPercent:side*65,opacity:0},{xPercent:0,opacity:1,duration:1.35,ease:'power2.out'},0);
- else if(words.length)tl.fromTo(words,{yPercent:50,opacity:.35},{yPercent:0,opacity:1,duration:1.1,ease:'power2.out'},.2);
- if(echo&&side)tl.fromTo(echo,{xPercent:side*95},{xPercent:-side*4,duration:1.75,ease:'power1.out'},0);

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-4c6867549e7f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Original photo/generated-figure asset tree is absent. Controller source and target DOM are complete but image-dependent visual result is incomplete.
