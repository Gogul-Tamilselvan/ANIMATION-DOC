---
name: fx-65c8854934e3
description: "Recreate .bounty line li::before visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .bounty line li::before visual treatment

Use the [implementation guide](../../documentation/fx-65c8854934e3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 456–465; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.bounty-line li::before`.

- transition: background .3s, border-color .3s, transform .3s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-65c8854934e3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
