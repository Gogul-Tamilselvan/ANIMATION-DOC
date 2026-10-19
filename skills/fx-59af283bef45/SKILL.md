---
name: fx-59af283bef45
description: "Recreate .storm progress mapping from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# .storm progress mapping

Use the [implementation guide](../../documentation/fx-59af283bef45.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.module.css) around lines 73–81; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.storm`.

- opacity: var(--storm)
- filter: brightness(calc(0.82 + var(--ambient) * 0.6 + var(--impact) * 0.35)) saturate(1.05)
- transform: translate3d(calc(var(--shx) + var(--mx) * -2.4vw), var(--shy), 0) scale(calc(1.1 - var(--storm) * 0.06))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-59af283bef45/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
