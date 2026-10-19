---
name: fx-13ef68ab374b
description: "Recreate .bs-color interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bs-color interaction

Use the [implementation guide](../../documentation/fx-13ef68ab374b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section5.css) around lines 202–213; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.bs-color`.

- .bs-color { margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-weight: 600;
  font-size: clamp(12px, 1.95vh, 19px);
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #4A1208;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-13ef68ab374b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
