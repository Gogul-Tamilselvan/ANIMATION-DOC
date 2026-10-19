---
name: fx-46c62de2db1d
description: "Recreate .sc-arrow interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sc-arrow interaction

Use the [implementation guide](../../documentation/fx-46c62de2db1d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section4.css) around lines 296–308; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.sc-arrow`.

- .sc-arrow { display: grid;
  place-items: center;
  width: clamp(28px, 4.2vh, 38px);
  height: clamp(28px, 4.2vh, 38px);
  margin: 1.6vh auto 0;
  border-radius: 50%;
  border: 1px solid rgba(246, 236, 218, 0.75);
  transition: background 0.5s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-46c62de2db1d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
