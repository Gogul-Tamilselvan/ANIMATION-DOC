---
name: fx-ef4f0cfa8f77
description: "Recreate .demo-options button:hover,.demo-options button.selected interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .demo-options button:hover,.demo-options button.selected interaction

Use the [implementation guide](../../documentation/fx-ef4f0cfa8f77.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.demo-options button:hover,.demo-options button.selected`.

- .demo-options button:hover,.demo-options button.selected { background:var(--soft) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-ef4f0cfa8f77/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
