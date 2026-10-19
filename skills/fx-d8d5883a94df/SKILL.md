---
name: fx-d8d5883a94df
description: "Recreate Keyframes: eq from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: eq

Use the [implementation guide](../../documentation/fx-d8d5883a94df.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/app/globals.css) around lines 591–599; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.sound-toggle__btn.is-on > span`.

- Exact keyframe stops: 0%,
  100% {
    height: 4px;
  }
  50% {
    height: 15px;
  }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d8d5883a94df/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
