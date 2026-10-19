---
name: fx-b9d678e08124
description: "Recreate .hero cursor glow visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero cursor glow visual treatment

Use the [implementation guide](../../documentation/fx-b9d678e08124.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/hero.css) around lines 59–73; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hero-cursor-glow`.

- background: radial-gradient(closest-side, rgba(232, 164, 77, 0.14), transparent 72%);
- mix-blend-mode: screen;
- will-change: transform;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b9d678e08124/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
