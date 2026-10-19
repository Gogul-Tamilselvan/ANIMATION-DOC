---
name: fx-8c660aeb77d0
description: "Recreate .auth page #header.auth hdr visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .auth page #header.auth hdr visual treatment

Use the [implementation guide](../../documentation/fx-8c660aeb77d0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/auth.css) around lines 30–44; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.auth-page #header.auth-hdr`.

- background: linear-gradient(180deg, var(--au-ivory-hi) 0%, var(--au-ivory) 100%);
- box-shadow: 0 1px 0 rgba(184, 154, 98, 0.45), 0 10px 34px rgba(45, 34, 20, 0.07);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8c660aeb77d0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is alternate-route computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
