---
name: fx-7367f01389f8
description: "Recreate .hs nav a visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hs nav a visual treatment

Use the [implementation guide](../../documentation/fx-7367f01389f8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/platform.css) around lines 7–8; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.hs-nav a`.

- background:linear-gradient(var(--ruby-soft),var(--ruby-soft)) 0 100%/0 1.5px no-repeat;
- transition:background-size .45s var(--ease-out),color .3s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-7367f01389f8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
