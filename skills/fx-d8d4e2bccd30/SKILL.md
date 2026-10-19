---
name: fx-d8d4e2bccd30
description: "Recreate .hdr__nav a interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hdr__nav a interaction

Use the [implementation guide](../../documentation/fx-d8d4e2bccd30.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 875–887; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.hdr__nav a`.

- .hdr__nav a { font-size: clamp(10px, .5vw + 6px, 13px);
  font-weight: 300;
  letter-spacing: .24em;
  text-indent: .24em;
  text-transform: uppercase;
  color: var(--ui);
  text-decoration: none;
  white-space: nowrap;
  transition: color 450ms ease; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d8d4e2bccd30/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
