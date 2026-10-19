---
name: fx-cfaf1feb86fe
description: "Recreate .au panel visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .au panel visual treatment

Use the [implementation guide](../../documentation/fx-cfaf1feb86fe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 191–204; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.au-panel`.

- radial-gradient(80% 42% at 50% 0%, var(--au-ivory-hi) 0%, rgba(251, 246, 236, 0) 66%),
- linear-gradient(172deg, #F7F1E6 0%, var(--au-ivory) 48%, var(--au-ivory-lo) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-cfaf1feb86fe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
