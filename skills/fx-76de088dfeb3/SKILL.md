---
name: fx-76de088dfeb3
description: "Recreate .ci-social interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ci-social interaction

Use the [implementation guide](../../documentation/fx-76de088dfeb3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/contact.css) around lines 237–253; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ci-social`.

- .ci-social { display: inline-flex;
  align-items: center;
  gap: 1em;
  margin-top: 0.6vh;
  color: var(--s2-maroon);
  text-decoration: none;
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  font-size: clamp(9px, 1.35vh, 13px);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  opacity: 0.85;
  transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-76de088dfeb3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
