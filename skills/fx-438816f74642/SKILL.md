---
name: fx-438816f74642
description: "Recreate .f box svg visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .f box svg visual treatment

Use the [implementation guide](../../documentation/fx-438816f74642.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/shop.css) around lines 242–243; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.f-box svg`.

- stroke: var(--s-ivory-hi);
- stroke-width: 2.1;
- stroke-linecap: round;
- stroke-linejoin: round;
- opacity: 0;
- transform: scale(0.6);
- transition: opacity 0.22s, transform 0.22s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-438816f74642/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
