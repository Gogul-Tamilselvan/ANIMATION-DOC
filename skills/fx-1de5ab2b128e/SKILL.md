---
name: fx-1de5ab2b128e
description: "Recreate .reveals on [data reveal] visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .reveals on [data reveal] visual treatment

Use the [implementation guide](../../documentation/fx-1de5ab2b128e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.css) around lines 55–58; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.reveals-on [data-reveal]`.

- opacity:0;
- transition:opacity .9s var(--ease-out),translate 1.15s var(--ease-out),scale 1.15s var(--ease-out),filter .9s var(--ease-out),clip-path 1.3s var(--ease-out),transform .6s var(--ease-out);
- transition-delay:calc(var(--i,0) * 95ms)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-1de5ab2b128e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
