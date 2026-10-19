---
name: fx-f7273caaffb4
description: "Recreate .looks wall visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .looks wall visual treatment

Use the [implementation guide](../../documentation/fx-f7273caaffb4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.css) around lines 44–58; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.looks__wall`.

- radial-gradient(44% 46% at 45% 44%, #0c0a0b 0%, #060506 46%, #000 78%),
- radial-gradient(26% 30% at 40% 58%, rgba(120,6,14,.13) 0%, rgba(0,0,0,0) 70%);
- opacity:0;
- transition:opacity .6s ease;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f7273caaffb4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
