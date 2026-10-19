---
name: fx-840bed7910ab
description: "Recreate .dp-chip:hover, .dp-chip.selected interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dp-chip:hover, .dp-chip.selected interaction

Use the [implementation guide](../../documentation/fx-840bed7910ab.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 249–250; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.dp-chip:hover, .dp-chip.selected`.

- .dp-chip:hover, .dp-chip.selected { background: var(--soft); border-color: var(--blue); transform: translateY(-1px) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-840bed7910ab/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
