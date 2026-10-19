---
name: fx-856e70f37ca1
description: "Recreate Loader Rise keyframe effect from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Loader Rise keyframe effect

Use the [implementation guide](../../documentation/fx-856e70f37ca1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 31–31; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation declaration / state class. 

- @keyframes loader-rise{from{transform:translateY(105%)}}
- .ll>span{display:inline-block;animation:loader-rise 1.1s var(--ease) backwards;animation-delay:calc(var(--i)*90ms + .1s)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-856e70f37ca1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
