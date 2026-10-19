---
name: fx-2a19ed08827d
description: "Recreate Keyframes: chroma A from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: chroma A

Use the [implementation guide](../../documentation/fx-2a19ed08827d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/cinematic.module.css) around lines 101–104; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.chroma::before`.

- transform: translate(-3px, 0)
- transform: translate(-6px, 1px)
- Exact keyframe stops: 0%, 100% { transform: translate(-3px, 0); }
  50% { transform: translate(-6px, 1px); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-2a19ed08827d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
