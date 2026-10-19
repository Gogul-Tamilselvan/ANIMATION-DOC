---
name: fx-982d0befbaa3
description: "Recreate .nav side a visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav side a visual treatment

Use the [implementation guide](../../documentation/fx-982d0befbaa3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 250–265; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.nav-side a`.

- text-transform: uppercase;
- opacity: 0;
- transform: translateY(-10px);
- transition: color 0.3s var(--ease), opacity 0.7s var(--ease), transform 0.7s var(--ease);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-982d0befbaa3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
