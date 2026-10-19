---
name: fx-d9adca89957a
description: "Recreate .ending flash visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ending flash visual treatment

Use the [implementation guide](../../documentation/fx-d9adca89957a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/ending.css) around lines 37–46; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.ending-flash`.

- radial-gradient(85% 75% at 50% 82%, rgba(255, 178, 74, 0.95), rgba(220, 100, 26, 0.35) 46%, transparent 76%),
- radial-gradient(50% 40% at 50% 100%, rgba(255, 224, 150, 0.6), transparent 70%);
- mix-blend-mode: screen;
- opacity: 0;
- will-change: opacity;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d9adca89957a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
