---
name: fx-36d60ec1dc11
description: "Recreate .ab-view-copy  * interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-view-copy > * interaction

Use the [implementation guide](../../documentation/fx-36d60ec1dc11.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1634–1641; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ab-view-copy > *`.

- .ab-view-copy > * { opacity: 0;
  transform: translate3d(0, 22px, 0);
  transition: opacity 0.5s var(--ease-soft), transform 0.6s var(--ease-cine); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-36d60ec1dc11/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
