---
name: fx-5f71e71ef6cd
description: "Recreate .gj menu close:hover, .gj menu close:focus visible state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gj menu close:hover, .gj menu close:focus visible state interaction

Use the [implementation guide](../../documentation/fx-5f71e71ef6cd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/stage.css) around lines 384–385; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gj-menu__close:hover,
.gj-menu__close:focus-visible`.



Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-5f71e71ef6cd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
