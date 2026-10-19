---
name: fx-28a2a7891555
description: "Recreate .hs header.is scrolled[data theme=dark] visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hs header.is scrolled[data theme=dark] visual treatment

Use the [implementation guide](../../documentation/fx-28a2a7891555.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/story.css) around lines 271–272; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hs-header.is-scrolled[data-theme=dark]`.

- -webkit-backdrop-filter:blur(12px);
- backdrop-filter:blur(12px);
- box-shadow:0 1px 0 rgba(75,11,27,.12)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-28a2a7891555/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
