---
name: fx-a9cc75b1b9ea
description: "Recreate Instanced coconut condensation and physical material from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Instanced coconut condensation and physical material

Use the [implementation guide](../../documentation/fx-a9cc75b1b9ea.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/product-scene.tsx) around lines 83–126; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click. 

- 120 seeded sphere droplets use instanced mesh; water physical material opacity.72 clearcoat; visible before split; room environment/hemisphere/directional lighting preserve reflective can.

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-a9cc75b1b9ea/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
