---
name: fx-6e0cea9b67f6
description: "Recreate #gallery.choosing .gw card:not(.is chosen) state interaction from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# #gallery.choosing .gw card:not(.is chosen) state interaction

Use the [implementation guide](../../documentation/fx-6e0cea9b67f6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 987–990; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `#gallery.choosing .gw-card:not(.is-chosen)`.

- opacity: 0.28
- filter: saturate(0.55) brightness(0.75)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-6e0cea9b67f6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
