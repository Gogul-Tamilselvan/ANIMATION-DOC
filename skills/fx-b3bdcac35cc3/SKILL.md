---
name: fx-b3bdcac35cc3
description: "Recreate Pointer-depth layers and section lamplight from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pointer-depth layers and section lamplight

Use the [implementation guide](../../documentation/fx-b3bdcac35cc3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 108–119; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-depth], [data-light]`.

- data-depth layers quickTo1.1s move normalized pointer x*depth and y*depth*.6; section light tracks locally with .7s quickTo and class-driven entry/exit.
- const layers=gsap.utils.toArray<HTMLElement>('[data-depth]').map(el=>({d:parseFloat(el.dataset.depth||'0'),x:gsap.quickTo(el,'x',{duration:1.1,ease:'power3'}),y:gsap.quickTo(el,'y',{duration:1.1,ease:'power3'})}));
- const lx=gsap.quickTo(light,'x',{duration:.7,ease:'power3'}),ly=gsap.quickTo(light,'y',{duration:.7,ease:'power3'});

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-b3bdcac35cc3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
