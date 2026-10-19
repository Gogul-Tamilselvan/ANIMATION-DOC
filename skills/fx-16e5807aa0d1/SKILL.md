---
name: fx-16e5807aa0d1
description: "Recreate Keyframes: screen exposure from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: screen exposure

Use the [implementation guide](../../documentation/fx-16e5807aa0d1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 253–253; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `html.intro-active .screen-flash`.

- opacity:0
- opacity:1
- opacity:.78
- opacity:.16
- opacity:0
- Exact keyframe stops: 0%{opacity:0;background-color:transparent}14%{opacity:1;background-color:transparent}28%{opacity:.78;background-color:#fff8ee}47%{opacity:.16;background-color:#fff8ee}100%{opacity:0;background-color:transparent}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-16e5807aa0d1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
