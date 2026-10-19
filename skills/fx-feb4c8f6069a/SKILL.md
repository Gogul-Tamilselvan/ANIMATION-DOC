---
name: fx-feb4c8f6069a
description: "Recreate #stay finder .finder submit:hover interaction from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# #stay finder .finder submit:hover interaction

Use the [implementation guide](../../documentation/fx-feb4c8f6069a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/reference-layout.css) around lines 28–29; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `#stay-finder .finder-submit:hover`.

- transform:translateY(-2px);
- box-shadow:0 7px 0 #2b0510

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-feb4c8f6069a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
