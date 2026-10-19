---
name: fx-40f0d1d16a8a
description: "Recreate .cr-qty button:active interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cr-qty button:active interaction

Use the [implementation guide](../../documentation/fx-40f0d1d16a8a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 527–529; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.cr-qty button:active`.

- .cr-qty button:active { background: rgba(90, 23, 18, 0.08); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-40f0d1d16a8a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
