---
name: fx-0ce114bcd84f
description: "Recreate .pf plan visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pf plan visual treatment

Use the [implementation guide](../../documentation/fx-0ce114bcd84f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/platform.css) around lines 393–394; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.pf-plan`.

- box-shadow:var(--shadow);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-0ce114bcd84f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
