---
name: fx-d025ada3654d
description: "Recreate .is-ready .fx-header::before,\n.is-ready .fx-header::after interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is-ready .fx-header::before,
.is-ready .fx-header::after interaction

Use the [implementation guide](../../documentation/fx-d025ada3654d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 627–629; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.is-ready .fx-header::before,
.is-ready .fx-header::after`.

- .is-ready .fx-header::before,
.is-ready .fx-header::after { opacity: 0; animation: fade-in var(--d-surface) var(--ease-soft) var(--t-surface) both; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-d025ada3654d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
