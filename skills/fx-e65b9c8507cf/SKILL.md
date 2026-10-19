---
name: fx-e65b9c8507cf
description: "Recreate Central hub elastic beat and ripple rings from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Central hub elastic beat and ripple rings

Use the [implementation guide](../../documentation/fx-e65b9c8507cf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/video.js) around lines 222–307; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.v-hub`.

- Hub pops scale0→1 by.75s; message pulses scale1.13 or1.22 closing; ripple rings scale2.2 or3.2 and fade over.7s with.12s ring staggering.

Keep the original JavaScript / SVG / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-e65b9c8507cf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
