---
name: fx-d1bf41b3403f
description: "Recreate .tower transition from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# .tower transition

Use the [implementation guide](../../documentation/fx-d1bf41b3403f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/site/Billboard.module.css) around lines 33–42; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.tower`.

- transform-origin: 50% 60% calc(var(--u) * -0.26)
- transform: rotateX(var(--tilt)) rotateY(var(--ry))
- transition: transform var(--rot) var(--ease)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d1bf41b3403f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
