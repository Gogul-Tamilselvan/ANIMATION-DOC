---
name: fx-a191fc46a7f0
description: "Recreate Pill-to-fullscreen finale curtain from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pill-to-fullscreen finale curtain

Use the [implementation guide](../../documentation/fx-a191fc46a7f0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/finale.js) around lines 13–51; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. 

- Yellow pill clip expands from39%/33% inset to full screen, radius220 to30px and tilt-4 to0. Teaser scales1 to1.6 and fades; copy rises60px/scales.92 to1; icons stagger from120+i10px with distinct rotations.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-a191fc46a7f0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
