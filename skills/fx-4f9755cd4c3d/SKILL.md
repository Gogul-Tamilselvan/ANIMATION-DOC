---
name: fx-4f9755cd4c3d
description: "Recreate .patmo glow transition from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# .patmo glow transition

Use the [implementation guide](../../documentation/fx-4f9755cd4c3d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/app/globals.css) around lines 943–954; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.patmo-glow`.

- transform: translate(-50%, -50%)
- filter: blur(40px)
- mix-blend-mode: screen
- animation: glowPulse 15s ease-in-out infinite

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-4f9755cd4c3d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
