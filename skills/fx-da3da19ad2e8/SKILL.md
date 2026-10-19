---
name: fx-da3da19ad2e8
description: "Recreate Lamp-origin courtyard reveal from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Lamp-origin courtyard reveal

Use the [implementation guide](../../documentation/fx-da3da19ad2e8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Motion.tsx) around lines 33–46; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.intro-celebration`.

- Dancers rise115%; diya scales with back.out(2.2); a circle expands0→150% from measured flame origin while courtyard scale1.3→1; cream base vanishes and text rises.
- gsap.timeline({scrollTrigger:{trigger:'.intro-celebration',start:'top 75%',end:'bottom bottom',scrub:.8,invalidateOnRefresh:true}})
- .fromTo('.intro-dancer-left',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},0)
- .fromTo('.intro-dancer-right',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},.15)
- .fromTo('.intro-cel-lamp',{scale:0,opacity:0},{scale:1,opacity:1,duration:.55,ease:'back.out(2.2)'},1.15)
- .fromTo('.intro-cel-reveal',{clipPath:()=>`circle(0% at ${origin()})`},{clipPath:()=>`circle(150% at ${origin()})`,duration:2.1,ease:'power1.in'},1.7)
- .fromTo('.intro-courtyard',{scale:1.3},{scale:1,duration:2.3,ease:'power1.out'},1.7)
- .to('.intro-cel-base',{opacity:0,duration:.8},2.4)
- .fromTo('.intro-dance-heading',{y:45,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.1)
- .fromTo('.intro-dance-bottom',{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.3)
- .to({},{duration:.4});

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-da3da19ad2e8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Original photo/generated-figure asset tree is absent. Controller source and target DOM are complete but image-dependent visual result is incomplete.
