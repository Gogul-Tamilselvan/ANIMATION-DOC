---
name: fx-e2a7ff27a0ff
description: "Recreate .js .gjws.is in .gjws card[data rv] transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjws.is in .gjws card[data rv] transition

Use the [implementation guide](../../documentation/fx-e2a7ff27a0ff.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/weight-scheme.css) around lines 148–156; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.js .gjws.is-in .gjws__card[data-rv]`.

- opacity: 1
- animation-name: gjrsCardIn, gjrsCardFloat
- animation-duration: 1s, 6.5s
- animation-timing-function: cubic-bezier(0.22, 1.4, 0.36, 1), ease-in-out
- animation-delay: var(--d, 0s), calc(var(--d, 0s) + 1s)
- animation-iteration-count: 1, infinite
- animation-fill-mode: both, none

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-e2a7ff27a0ff/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
