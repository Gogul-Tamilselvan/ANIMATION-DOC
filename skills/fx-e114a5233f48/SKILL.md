---
name: fx-e114a5233f48
description: "Recreate #shop Header visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# #shop Header visual treatment

Use the [implementation guide](../../documentation/fx-e114a5233f48.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 27–39; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `#shopHeader`.

- background: linear-gradient(180deg, var(--s-ivory-hi) 0%, var(--s-ivory) 100%);
- box-shadow: 0 1px 0 var(--s-line), 0 10px 30px rgba(45, 34, 20, 0.06);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e114a5233f48/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is alternate-route computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
