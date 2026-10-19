---
name: fx-d259b01397e1
description: "Recreate .chapter transition from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .chapter transition

Use the [implementation guide](../../documentation/fx-d259b01397e1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Journey/LightJourney.module.css) around lines 86–99; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.chapter`.

- opacity: 0
- transform: translate(-50%, -50%) translateY(26px) scale(0.985)
- filter: blur(2px)
- transition:
    opacity 0.5s ease,
    transform 0.75s var(--ease-out-expo),
    filter 0.5s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d259b01397e1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
