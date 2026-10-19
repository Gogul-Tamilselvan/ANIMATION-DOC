---
name: fx-1bd2b3b6c9c7
description: "Recreate .look.g crimson .look wash visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .look.g crimson .look wash visual treatment

Use the [implementation guide](../../documentation/fx-1bd2b3b6c9c7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.css) around lines 334–338; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.look.g-crimson .look__wash`.

- background:linear-gradient(155deg, rgba(190,8,18,.8) 0%, rgba(90,3,9,.55) 55%, rgba(20,1,3,.6) 100%);
- mix-blend-mode:screen;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1bd2b3b6c9c7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
