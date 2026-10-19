---
name: fx-d79fcdd7f50e
description: "Recreate .gallery image img visual treatment from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gallery image img visual treatment

Use the [implementation guide](../../documentation/fx-d79fcdd7f50e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/globals.css) around lines 79–80; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.gallery-image img`.

- transition:transform 1.8s;
- transform:scale(1.01)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d79fcdd7f50e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
