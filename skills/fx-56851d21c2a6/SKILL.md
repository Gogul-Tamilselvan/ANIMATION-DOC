---
name: fx-56851d21c2a6
description: "Recreate .grow over visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .grow over visual treatment

Use the [implementation guide](../../documentation/fx-56851d21c2a6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/story.css) around lines 208–209; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.grow-over`.

- background:linear-gradient(0deg,#1a0907c0 0%,#1a090733 70%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-56851d21c2a6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
