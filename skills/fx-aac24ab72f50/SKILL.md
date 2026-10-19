---
name: fx-aac24ab72f50
description: "Recreate .na-shop interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-shop interaction

Use the [implementation guide](../../documentation/fx-aac24ab72f50.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 299–315; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.na-shop`.

- .na-shop { display: inline-flex;
  align-items: center;
  gap: 0.9em;
  margin-top: 1.8vh;
  color: var(--s2-maroon);
  text-decoration: none;
  font-family: 'Jost', sans-serif;
  font-weight: 400;
  font-size: clamp(9px, 1.32vh, 12px);
  letter-spacing: 0.32em;
  text-transform: uppercase;
  opacity: 0.6;
  transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-aac24ab72f50/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
