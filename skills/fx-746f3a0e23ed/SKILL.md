---
name: fx-746f3a0e23ed
description: "Recreate .commerce .ct-btn svg interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .commerce .ct-btn svg interaction

Use the [implementation guide](../../documentation/fx-746f3a0e23ed.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 109–111; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.commerce .ct-btn svg`.

- .commerce .ct-btn svg { width: 1.7em; flex: none; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-746f3a0e23ed/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
