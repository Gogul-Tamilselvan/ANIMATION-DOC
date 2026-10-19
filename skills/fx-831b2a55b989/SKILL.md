---
name: fx-831b2a55b989
description: "Recreate .rite transition from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .rite transition

Use the [implementation guide](../../documentation/fx-831b2a55b989.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/devotion.css) around lines 22–22; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.rite`.

- mask-image:radial-gradient(circle at var(--hx,50%) var(--hy,50%),transparent var(--hole,-8vmax),#000 calc(var(--hole,-8vmax) + 7vmax))
- mask-image:radial-gradient(circle at var(--hx,50%) var(--hy,50%),transparent var(--hole,-8vmax),#000 calc(var(--hole,-8vmax) + 7vmax))
- animation:rite-failsafe .8s 9s forwards

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-831b2a55b989/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
