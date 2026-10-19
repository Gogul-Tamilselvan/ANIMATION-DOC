---
name: fx-c5bbff6e255e
description: "Recreate .mood-picker button:hover,\n.mood-picker button.is-active interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mood-picker button:hover,
.mood-picker button.is-active interaction

Use the [implementation guide](../../documentation/fx-c5bbff6e255e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 429–433; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.mood-picker button:hover,
.mood-picker button.is-active`.

- .mood-picker button:hover,
.mood-picker button.is-active { opacity: 1; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-c5bbff6e255e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
