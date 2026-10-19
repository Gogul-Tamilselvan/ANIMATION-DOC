---
name: fx-2335caccdaa3
description: "Recreate Collection and gallery alternating slide-unveil from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Collection and gallery alternating slide-unveil

Use the [implementation guide](../../documentation/fx-2335caccdaa3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Motion.tsx) around lines 101–109; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.collection, .gallery-item`.

- Alternating columns slide ±80px and rise70px over1.25s; image clips reveal bottom-to-top1.35s power3.inOut delayed.05s. Separate collection/gallery media targets.
- .fromTo(card,{x:side*80,y:70,opacity:0},{x:0,y:0,opacity:1,duration:1.25,ease:'power3.out'},0)
- .fromTo(card.querySelector(media),{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.35,ease:'power3.inOut'},.05);

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-2335caccdaa3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Original photo/generated-figure asset tree is absent. Controller source and target DOM are complete but image-dependent visual result is incomplete.
