---
name: fx-ab44f24fd219
description: "Recreate .au story visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au story visual treatment

Use the [implementation guide](../../documentation/fx-ab44f24fd219.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 144–155; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-story`.

- radial-gradient(120% 62% at 8% 0%, rgba(38, 62, 42, 0.9) 0%, transparent 62%),
- linear-gradient(168deg, #1B2E20 0%, var(--au-forest) 58%, #0F1C13 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-ab44f24fd219/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is alternate-route computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
