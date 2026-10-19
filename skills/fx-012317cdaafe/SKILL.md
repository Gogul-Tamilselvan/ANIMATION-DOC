---
name: fx-012317cdaafe
description: "Recreate .fire transition from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# .fire transition

Use the [implementation guide](../../documentation/fx-012317cdaafe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.module.css) around lines 91–107; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.fire`.

- opacity: calc(var(--storm) * (1 + var(--impact) * 1.2))
- transform: translate3d(var(--shx), var(--shy), 0) scaleY(calc(1 + var(--impact) * 0.35))
- transform-origin: bottom
- animation: burn 3.2s ease-in-out infinite alternate

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-012317cdaafe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
