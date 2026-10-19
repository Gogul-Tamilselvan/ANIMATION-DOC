---
name: fx-d6543d026a5b
description: "Recreate .ab-close interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-close interaction

Use the [implementation guide](../../documentation/fx-d6543d026a5b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1533–1549; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ab-close`.

- .ab-close { position: absolute;
  top: 14px;
  right: 14px;
  z-index: 7;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(18, 12, 10, 0.55);
  color: #fff;
  transition: transform 0.35s var(--ease-cine), background-color 0.3s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d6543d026a5b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
