---
name: fx-6ae7e638d59b
description: "Recreate Keyframes: gjv Store Float from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjv Store Float

Use the [implementation guide](../../documentation/fx-6ae7e638d59b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 229–233; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjv__card--photo img`.

- transform: rotateX(25deg) rotateY(-7deg) rotateZ(-1.1deg) translateY(0)
- transform: rotateX(19deg) rotateY(-4deg) rotateZ(1.1deg) translateY(-16px)
- transform: rotateX(25deg) rotateY(-7deg) rotateZ(-1.1deg) translateY(0)
- Exact keyframe stops: 0%   { transform: rotateX(25deg) rotateY(-7deg) rotateZ(-1.1deg) translateY(0); }
  50%  { transform: rotateX(19deg) rotateY(-4deg) rotateZ(1.1deg) translateY(-16px); }
  100% { transform: rotateX(25deg) rotateY(-7deg) rotateZ(-1.1deg) translateY(0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-6ae7e638d59b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
