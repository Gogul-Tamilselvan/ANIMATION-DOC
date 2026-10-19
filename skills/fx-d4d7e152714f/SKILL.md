---
name: fx-d4d7e152714f
description: "Recreate Megain keyframe effect from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Megain keyframe effect

Use the [implementation guide](../../documentation/fx-d4d7e152714f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 25–25; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes megaIn { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
- .mega-menu.open .mega-col>*, .mega-menu.open .mega-grid>* { animation: megaIn .5s var(--ease) both }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d4d7e152714f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
