---
name: fx-2fed3e99c74c
description: "Recreate #mobile Nav visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# #mobile Nav visual treatment

Use the [implementation guide](../../documentation/fx-2fed3e99c74c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 530–544; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `#mobileNav`.

- radial-gradient(120% 70% at 12% 0%, rgba(32, 58, 40, 0.96) 0%, transparent 62%),
- linear-gradient(168deg, #12261a 0%, #0c1810 62%, #0a140d 100%);
- opacity: 0;
- transition: opacity 0.42s var(--ease), visibility 0.42s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-2fed3e99c74c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
