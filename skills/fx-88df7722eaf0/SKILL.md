---
name: fx-88df7722eaf0
description: "Recreate #logo.is-landed interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# #logo.is-landed interaction

Use the [implementation guide](../../documentation/fx-88df7722eaf0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/intro.css) around lines 41–45; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `#logo.is-landed`.

- #logo.is-landed { filter: drop-shadow(0 6px 18px rgba(20, 4, 2, 0.45)); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-88df7722eaf0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
