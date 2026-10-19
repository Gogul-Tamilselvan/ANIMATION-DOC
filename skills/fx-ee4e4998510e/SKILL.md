---
name: fx-ee4e4998510e
description: "Recreate .na-color interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-color interaction

Use the [implementation guide](../../documentation/fx-ee4e4998510e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 261–275; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.na-color`.

- .na-color { margin: 0;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(11px, 1.7vh, 16px);
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--s2-maroon);
  display: inline-block;
  position: relative;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
              color 0.55s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-ee4e4998510e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
