---
name: fx-da41424bde7e
description: "Recreate .gjn neck move transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjn neck move transition

Use the [implementation guide](../../documentation/fx-da41424bde7e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/necklace.css) around lines 87–96; the excerpt alone may depend on its surrounding state.

Trigger: JavaScript-updated progress variables. Target: `.gjn__neck-move`.

- transform: translate3d(-50%, calc((1 - var(--pn, 0)) * -9%), 0)
             scale(calc(0.5 + 0.5 * var(--pn, 0)))
- transform-origin: 50% 14%
- opacity: 1
- transition: transform 0.18s cubic-bezier(0.25, 0.6, 0.3, 1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-da41424bde7e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
