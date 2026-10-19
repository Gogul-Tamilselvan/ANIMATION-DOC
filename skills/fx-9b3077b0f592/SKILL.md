---
name: fx-9b3077b0f592
description: "Recreate .section[data revealed] .shot transition from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# .section[data revealed] .shot transition

Use the [implementation guide](../../documentation/fx-9b3077b0f592.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Products.module.css) around lines 182–184; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.section[data-revealed] .shot`.

- transition: transform 0.6s var(--ease-cine), opacity 0.4s ease, filter 0.5s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9b3077b0f592/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
