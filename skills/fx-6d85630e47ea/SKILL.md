---
name: fx-6d85630e47ea
description: "Recreate Ring keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Ring keyframe effect

Use the [implementation guide](../../documentation/fx-6d85630e47ea.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 17–17; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes ring { from { opacity: .9; transform: scale(.96) } to { opacity: 0; transform: scale(1.12) } }
- .flow-node.is-active::after { content: ''; position: absolute; inset: -7px; border-radius: 20px; border: 2px solid rgb(44 156 250 / .55); animation: ring 1s ease-out infinite; pointer-events: none }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6d85630e47ea/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
