---
name: fx-cb6afd780abb
description: "Recreate .gjbn bg7 img progress mapping from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjbn bg7 img progress mapping

Use the [implementation guide](../../documentation/fx-cb6afd780abb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/bangles.css) around lines 108–111; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.gjbn__bg7 img`.

- transform: scale(calc(0.975 + 0.025 * min(1, max(0, calc((var(--p, 0) - 0.103) / 0.137)))))
- transform-origin: 50% 62%

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-cb6afd780abb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
