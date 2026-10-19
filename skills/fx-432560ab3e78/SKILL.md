---
name: fx-432560ab3e78
description: "Recreate .gjbn bg8 img progress mapping from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjbn bg8 img progress mapping

Use the [implementation guide](../../documentation/fx-432560ab3e78.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/bangles.css) around lines 784–787; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.gjbn__bg8 img`.

- transform: scale(calc(0.985 + 0.015 * min(1, max(0, calc((var(--p, 0) - 0.56) / 0.2)))))
- transform-origin: 50% 60%

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-432560ab3e78/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
