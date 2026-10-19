---
name: fx-20a111e5bce7
description: "Recreate .hs link visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hs link visual treatment

Use the [implementation guide](../../documentation/fx-20a111e5bce7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/story.css) around lines 16–17; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hs-link`.

- text-transform:uppercase;
- transition:color .3s,border-color .3s,gap .4s var(--ease-out)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-20a111e5bce7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
