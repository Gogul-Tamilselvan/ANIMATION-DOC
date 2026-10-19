---
name: fx-e04e3eeb861d
description: "Recreate .sc-text h3 interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sc-text h3 interaction

Use the [implementation guide](../../documentation/fx-e04e3eeb861d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section4.css) around lines 276–285; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.sc-text h3`.

- .sc-text h3 { margin: 0;
  font-family: 'Cormorant', Georgia, serif;
  font-weight: 500;
  font-size: clamp(16px, 2.75vh, 26px);
  line-height: 1.1;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-e04e3eeb861d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
