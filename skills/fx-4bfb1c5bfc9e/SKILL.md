---
name: fx-4bfb1c5bfc9e
description: "Recreate .fill transition from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .fill transition

Use the [implementation guide](../../documentation/fx-4bfb1c5bfc9e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/ui/Button.module.css) around lines 28–39; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.fill`.

- transform: translate(-50%, 0) scale(0)
- transition: transform 0.55s var(--ease-out-expo)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-4bfb1c5bfc9e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
