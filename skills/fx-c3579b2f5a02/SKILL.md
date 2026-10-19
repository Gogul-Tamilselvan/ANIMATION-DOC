---
name: fx-c3579b2f5a02
description: "Recreate .ending__links a interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ending__links a interaction

Use the [implementation guide](../../documentation/fx-c3579b2f5a02.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 700–713; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ending__links a`.

- .ending__links a { position: relative;
  font-size: 11px;
  font-weight: 300;
  letter-spacing: .28em;
  text-indent: .28em;
  text-transform: uppercase;
  color: rgba(236, 241, 250, .58);
  text-decoration: none;
  padding-bottom: 6px;
  transition: color 520ms ease, transform 520ms ease; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-c3579b2f5a02/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
