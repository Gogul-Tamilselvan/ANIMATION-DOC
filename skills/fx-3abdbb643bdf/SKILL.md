---
name: fx-3abdbb643bdf
description: "Recreate Keyframes: diagonal exposure from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: diagonal exposure

Use the [implementation guide](../../documentation/fx-3abdbb643bdf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 254–254; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `html.intro-active .screen-flash:before`.

- Exact keyframe stops: 0%{background-position:100% 50%}100%{background-position:0% 50%}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3abdbb643bdf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
