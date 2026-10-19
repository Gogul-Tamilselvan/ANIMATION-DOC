---
name: fx-70ba9b116379
description: "Recreate .hero desc visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero desc visual treatment

Use the [implementation guide](../../documentation/fx-70ba9b116379.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 919–932; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hero-desc`.

- text-transform: uppercase;
- opacity: 0;
- transition: opacity 1s var(--ease) 0.45s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-70ba9b116379/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
