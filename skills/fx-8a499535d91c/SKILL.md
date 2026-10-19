---
name: fx-8a499535d91c
description: "Recreate Keyframes: gj whatsapp attention from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gj whatsapp attention

Use the [implementation guide](../../documentation/fx-8a499535d91c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/app.css) around lines 534–538; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gj-whatsapp::before`.

- opacity: 0.12
- transform: scale(0.82)
- opacity: 1
- transform: scale(1)
- opacity: 0.08
- transform: scale(1.2)
- Exact keyframe stops: 0%, 100% { opacity: 0.12; transform: scale(0.82); }
  35% { opacity: 1; transform: scale(1); }
  70% { opacity: 0.08; transform: scale(1.2); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8a499535d91c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
