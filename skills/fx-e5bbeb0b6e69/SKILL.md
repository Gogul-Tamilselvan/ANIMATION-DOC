---
name: fx-e5bbeb0b6e69
description: "Recreate .theme-btn svg interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .theme-btn svg interaction

Use the [implementation guide](../../documentation/fx-e5bbeb0b6e69.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 431–433; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.theme-btn svg`.

- .theme-btn svg { width: 19px; height: 19px; transition: transform 0.5s var(--ease-cine); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-e5bbeb0b6e69/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
