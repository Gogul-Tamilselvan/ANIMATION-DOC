---
name: fx-a0aa46ada64d
description: "Recreate Keyframes: grain from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: grain

Use the [implementation guide](../../documentation/fx-a0aa46ada64d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/Hero.module.css) around lines 173–182; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.grain`.

- transform: translate3d(0, 0, 0)
- transform: translate3d(-7%, 4%, 0)
- transform: translate3d(5%, -9%, 0)
- transform: translate3d(-11%, 2%, 0)
- transform: translate3d(9%, 7%, 0)
- transform: translate3d(-4%, -6%, 0)
- transform: translate3d(12%, -3%, 0)
- transform: translate3d(-2%, 10%, 0)
- Exact keyframe stops: 0% { transform: translate3d(0, 0, 0); }
  12% { transform: translate3d(-7%, 4%, 0); }
  25% { transform: translate3d(5%, -9%, 0); }
  37% { transform: translate3d(-11%, 2%, 0); }
  50% { transform: translate3d(9%, 7%, 0); }
  62% { transform: translate3d(-4%, -6%, 0); }
  75% { transform: translate3d(12%, -3%, 0); }
  87% { transform: translate3d(-2%, 10%, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-a0aa46ada64d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
