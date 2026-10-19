---
name: fx-ecce9bc18cc9
description: "Recreate .vc col transition from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# .vc col transition

Use the [implementation guide](../../documentation/fx-ecce9bc18cc9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 1281–1296; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.vc-col`.

- opacity: 0
- transform-origin: 50% 100%
- transition: border-color 1s var(--ease-cine), box-shadow 1s var(--ease-cine)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-ecce9bc18cc9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
