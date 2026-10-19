---
name: fx-8cbd6819b620
description: "Recreate Df Sway keyframe effect from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Df Sway keyframe effect

Use the [implementation guide](../../documentation/fx-8cbd6819b620.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 96–96; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes df-sway{from{rotate:-3deg}to{rotate:4deg}}
- .df{position:absolute;display:block;filter:drop-shadow(0 14px 14px #1a381226);animation:df-in 1.1s cubic-bezier(.2,.8,.3,1) both,df-sway 6s ease-in-out infinite alternate;transform-origin:50% 100%}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-8cbd6819b620/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
