---
name: fx-8b310620e5eb
description: "Recreate .story captxt visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .story captxt visual treatment

Use the [implementation guide](../../documentation/fx-8b310620e5eb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.css) around lines 244–252; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.story__captxt`.

- transition:opacity .25s ease;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8b310620e5eb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
