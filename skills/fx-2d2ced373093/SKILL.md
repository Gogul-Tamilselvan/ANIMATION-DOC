---
name: fx-2d2ced373093
description: "Recreate [data metal panel=\"silver\"] .gjmr panel.is active .gjmr hang img state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# [data metal panel="silver"] .gjmr panel.is active .gjmr hang img state interaction

Use the [implementation guide](../../documentation/fx-2d2ced373093.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/men-rings.css) around lines 200–202; the excerpt alone may depend on its surrounding state.

Trigger: Press / state change. Target: `[data-metal-panel="silver"] .gjmr__panel.is-active .gjmr__hang img`.

- filter: brightness(1.055) drop-shadow(0 20px 34px rgba(91, 97, 103, 0.3))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-2d2ced373093/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
