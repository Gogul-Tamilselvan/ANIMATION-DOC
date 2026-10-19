---
name: fx-a5e210d6a254
description: "Recreate #bk flash visual treatment from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# #bk flash visual treatment

Use the [implementation guide](../../documentation/fx-a5e210d6a254.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 508–517; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `#bk-flash`.

- opacity: 0
- mix-blend-mode: screen

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a5e210d6a254/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
