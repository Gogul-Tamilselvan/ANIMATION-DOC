---
name: fx-1be6f98f8ecd
description: "Recreate .panel Inner transition from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .panel Inner transition

Use the [implementation guide](../../documentation/fx-1be6f98f8ecd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Connect/Connect.module.css) around lines 73–89; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.panelInner`.

- transition: transform 0.4s var(--ease-out-expo), box-shadow 0.4s ease,
    border-color 0.4s ease, filter 0.4s ease
- filter: saturate(0.94)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1be6f98f8ecd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
