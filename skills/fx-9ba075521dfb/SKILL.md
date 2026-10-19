---
name: fx-9ba075521dfb
description: "Recreate Elastic magnetic control pull from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Elastic magnetic control pull

Use the [implementation guide](../../documentation/fx-9ba075521dfb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Interactive.tsx) around lines 137–142; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-magnetic]`.

- Fine-pointer controls follow35% of center displacement through .8s elastic.out(1,.45), returning on leave.
- const mx=gsap.quickTo(el,'x',{duration:.8,ease:'elastic.out(1,.45)'}),my=gsap.quickTo(el,'y',{duration:.8,ease:'elastic.out(1,.45)'});

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-9ba075521dfb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
