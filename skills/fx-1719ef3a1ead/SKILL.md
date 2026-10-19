---
name: fx-1719ef3a1ead
description: "Recreate .foot__sound:hover,\n.foot__sound:focus-visible interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .foot__sound:hover,
.foot__sound:focus-visible interaction

Use the [implementation guide](../../documentation/fx-1719ef3a1ead.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 1088–1091; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.foot__sound:hover,
.foot__sound:focus-visible`.

- .foot__sound:hover,
.foot__sound:focus-visible { color: var(--gold); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-1719ef3a1ead/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
