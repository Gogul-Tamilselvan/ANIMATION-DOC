---
name: fx-d160fa27a6de
description: "Recreate .mega-grid button:hover, .mega-grid button:focus-visible interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega-grid button:hover, .mega-grid button:focus-visible interaction

Use the [implementation guide](../../documentation/fx-d160fa27a6de.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 147–148; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.mega-grid button:hover, .mega-grid button:focus-visible`.

- .mega-grid button:hover, .mega-grid button:focus-visible { background: #f0f5fc }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-d160fa27a6de/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
