---
name: fx-54fdfbb81c91
description: "Recreate .auth nav a::after visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .auth nav a::after visual treatment

Use the [implementation guide](../../documentation/fx-54fdfbb81c91.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 65–70; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.auth-nav a::after`.

- transform: scaleX(0);
- transform-origin: left center;
- transition: transform 0.34s var(--ease-io);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-54fdfbb81c91/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is alternate-route computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
