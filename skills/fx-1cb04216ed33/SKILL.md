---
name: fx-1cb04216ed33
description: "Recreate Commerce product-grid staggered entrance from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Commerce product-grid staggered entrance

Use the [implementation guide](../../documentation/fx-1cb04216ed33.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/commerce.js) around lines 243–303; the excerpt alone may depend on its surrounding state.

Trigger: Grid rendering / filter change. Target: `.pc`.

- Cards receive pc-enter then pc-in after double RAF; clean state on transition completion and timeout fallbacks.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-1cb04216ed33/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is alternate-route computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
