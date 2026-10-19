---
name: fx-0fd7c334a0d4
description: "Recreate .flow-node.is-active .fn-detail, .flow-node.is-done .fn-detail interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flow-node.is-active .fn-detail, .flow-node.is-done .fn-detail interaction

Use the [implementation guide](../../documentation/fx-0fd7c334a0d4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 499–500; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.flow-node.is-active .fn-detail, .flow-node.is-done .fn-detail`.

- .flow-node.is-active .fn-detail, .flow-node.is-done .fn-detail { color: #1e6fc4 }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-0fd7c334a0d4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
