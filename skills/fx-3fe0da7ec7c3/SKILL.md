---
name: fx-3fe0da7ec7c3
description: "Recreate Expression cards masked upward reveal from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Expression cards masked upward reveal

Use the [implementation guide](../../documentation/fx-3fe0da7ec7c3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Motion.tsx) around lines 80–85; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `.emotion-card`.

- Five emotion cards rise65%, fade and unclip inset100%→0 over1.15s with.12 stagger; reverse when scrolling back.
- gsap.timeline({scrollTrigger:{trigger:'.monochrome-frame',start:'top 70%',end:'top 5%',scrub:1}})
- .fromTo('.caption-left',{x:-90,opacity:0},{x:0,opacity:1,ease:'power2.out'},0)
- .fromTo('.caption-right',{x:90,opacity:0},{x:0,opacity:1,ease:'power2.out'},0)
- .fromTo('.portrait-lotus',{rotation:-120,opacity:0},{rotation:0,opacity:1,ease:'power2.out'},0);
- gsap.fromTo('.emotion-card',{yPercent:65,opacity:0,clipPath:'inset(100% 0% 0% 0%)'},{yPercent:0,opacity:1,clipPath:'inset(0% 0% 0% 0%)',duration:1.15,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.emotion-cards',start:'top 92%',toggleActions:'play none none reverse'}});

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-3fe0da7ec7c3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Original photo/generated-figure asset tree is absent. Controller source and target DOM are complete but image-dependent visual result is incomplete.
