---
name: fx-6ed91f5c8870
description: "Recreate Login keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Login keyframe effect

Use the [implementation guide](../../documentation/fx-6ed91f5c8870.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 20–20; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes logIn { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: none } }
- .flow-log li { display: flex; align-items: center; gap: 10px; color: #4b5e7a; animation: logIn .45s var(--ease) both }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6ed91f5c8870/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
