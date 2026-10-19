---
name: fx-a645d5d6592e
description: "Recreate Photographic plate pan, zoom and pointer lean from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Photographic plate pan, zoom and pointer lean

Use the [implementation guide](../../documentation/fx-a645d5d6592e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 661–732; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `.plate`.

- Plate states animate photographic focus, anchor, zoom and shifts. tickPlate applies damped pointer movement and overscan so the moving image never reveals its edge.
- const IMG = {
- const OVER = 1.08, ZB = 1.04;
- const PA = new Plate($('#sAsk .plate'), { f: .3, a: .5 });
- const PE = new Plate($('#after .plate'), { f: .555, a: .42, over: 1.25 });
- const FRAMES = [

Keep the original GSAP / ScrollTrigger / WebGL / Canvas 2D / GLSL / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-a645d5d6592e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
