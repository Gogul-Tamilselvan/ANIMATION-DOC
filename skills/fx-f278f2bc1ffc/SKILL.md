---
name: fx-f278f2bc1ffc
description: "Recreate .intro active .hero copy h2 transition from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# .intro active .hero copy h2 transition

Use the [implementation guide](../../documentation/fx-f278f2bc1ffc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 51–51; the excerpt alone may depend on its surrounding state.

Trigger: Press / state change. Target: `.intro-active .hero-copy h2`.

- animation:entrance .95s var(--ease-out) .43s both

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f278f2bc1ffc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
