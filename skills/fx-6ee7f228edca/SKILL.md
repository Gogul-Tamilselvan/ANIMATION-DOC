---
name: fx-6ee7f228edca
description: "Recreate .bs-desc interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bs-desc interaction

Use the [implementation guide](../../documentation/fx-6ee7f228edca.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section5.css) around lines 213–223; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.bs-desc`.

- .bs-desc { margin: 0;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-weight: 500;
  font-style: italic;
  font-size: clamp(11px, 1.7vh, 16px);
  color: rgba(87, 19, 16, 0.8);
  transition: color 0.5s cubic-bezier(0.22, 1, 0.36, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6ee7f228edca/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
