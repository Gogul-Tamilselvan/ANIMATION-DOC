---
name: fx-4eb6b3ee233c
description: "Recreate .burn visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .burn visual treatment

Use the [implementation guide](../../documentation/fx-4eb6b3ee233c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 192–206; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.burn`.

- opacity: 0;
- mix-blend-mode: screen;
- radial-gradient(30% 36% at 28% 56%, rgba(255, 64, 18, .95), rgba(255, 64, 18, 0) 72%),
- radial-gradient(26% 32% at 50% 44%, rgba(255, 168, 64, .9), rgba(255, 168, 64, 0) 72%),
- radial-gradient(18% 22% at 64% 58%, rgba(255, 246, 224, .95), rgba(255, 246, 224, 0) 72%),
- radial-gradient(40% 50% at 80% 40%, rgba(177, 0, 31, .8), rgba(177, 0, 31, 0) 70%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-4eb6b3ee233c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
