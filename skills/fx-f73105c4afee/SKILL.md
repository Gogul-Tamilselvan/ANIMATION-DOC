---
name: fx-f73105c4afee
description: "Recreate .js .gjrs.is in .gjrs tier[data rv]:hover, .js .gjrs.is in .gjrs tier[data rv]:focus within, .gjrs tier:hover, .gjrs tier:focus within transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjrs.is in .gjrs tier[data rv]:hover, .js .gjrs.is in .gjrs tier[data rv]:focus within, .gjrs tier:hover, .gjrs tier:focus within transition

Use the [implementation guide](../../documentation/fx-f73105c4afee.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/scheme.css) around lines 147–159; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.js .gjrs.is-in .gjrs__tier[data-rv]:hover,
.js .gjrs.is-in .gjrs__tier[data-rv]:focus-within,
.gjrs__tier:hover, .gjrs__tier:focus-within`.

- animation-name: gjrsCardIn, gjrsCardDance
- animation-duration: 1s, 1.1s
- animation-timing-function: cubic-bezier(0.22, 1.4, 0.36, 1), ease-in-out
- animation-iteration-count: 1, infinite
- animation-delay: var(--d, 0s), 0s
- animation-fill-mode: both, none

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-f73105c4afee/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
