---
name: fx-18a91f95a430
description: "Recreate .fin atmo::after visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .fin atmo::after visual treatment

Use the [implementation guide](../../documentation/fx-18a91f95a430.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/fin.css) around lines 64–72; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.fin__atmo::after`.

- radial-gradient(72% 64% at 38% 62%, rgba(0,0,0,0) 0%, rgba(0,0,0,.72) 62%, #000 92%),
- linear-gradient(to top, #000 0%, rgba(0,0,0,.25) 26%, rgba(0,0,0,0) 55%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-18a91f95a430/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
