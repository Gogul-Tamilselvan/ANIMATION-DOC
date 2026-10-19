---
name: fx-df1566a43b81
description: "Recreate .rite durga visual treatment from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .rite durga visual treatment

Use the [implementation guide](../../documentation/fx-df1566a43b81.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/devotion.css) around lines 26–26; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.rite-durga`.

- opacity:0
- mask-image:radial-gradient(circle,#000 62%,transparent 71%)
- mask-image:radial-gradient(circle,#000 62%,transparent 71%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-df1566a43b81/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
