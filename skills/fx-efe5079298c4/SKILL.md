---
name: fx-efe5079298c4
description: "Recreate .hero layer img visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero layer img visual treatment

Use the [implementation guide](../../documentation/fx-efe5079298c4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/hero.css) around lines 25–33; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hero-layer img`.

- opacity: 0.5;
- -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%);
- mask-image: linear-gradient(to bottom, transparent, #000 30%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-efe5079298c4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
